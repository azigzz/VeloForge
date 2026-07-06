import { useEffect, useRef, useState } from "react";

export function RotatingWheelBackground({ className = "", opacity = 0.36 }) {
  const mountRef = useRef(null);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount || typeof window === "undefined") return undefined;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mobile = window.matchMedia("(max-width: 767px)").matches;
    if (mobile) {
      setFallback(true);
      return undefined;
    }

    let rafId = 0;
    let wheel = null;
    let disposed = false;
    let renderer = null;
    let scene = null;
    let isActive = false;
    let observer = null;

    const setup = async () => {
      const [THREE, loaderModule] = await Promise.all([
        import("three"),
        import("three/examples/jsm/loaders/GLTFLoader.js"),
      ]);

      if (disposed) return;

      scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(32, mount.clientWidth / mount.clientHeight, 0.1, 100);
      camera.position.set(0, 0.15, 5);

      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "low-power" });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
      renderer.setSize(mount.clientWidth, mount.clientHeight);
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.48;
      renderer.domElement.style.filter =
        "drop-shadow(0 0 48px rgba(79, 183, 255, 0.34)) drop-shadow(0 0 64px rgba(255, 122, 26, 0.18))";
      renderer.domElement.dataset.veloforgeWheel = "three";
      renderer.domElement.setAttribute("aria-hidden", "true");
      mount.appendChild(renderer.domElement);

      const key = new THREE.DirectionalLight(0xffffff, 2.45);
      key.position.set(3, 3, 4);
      scene.add(key);
      scene.add(new THREE.HemisphereLight(0xcfe9ff, 0xe10600, 1.5));
      const blue = new THREE.PointLight(0x4fb7ff, 2.05, 9);
      blue.position.set(-3, 1.5, 3);
      scene.add(blue);
      const red = new THREE.PointLight(0xff7a1a, 1.55, 8);
      red.position.set(2, -2, 2);
      scene.add(red);
      scene.add(new THREE.AmbientLight(0xffffff, 0.78));

      const loader = new loaderModule.GLTFLoader();
      loader.load(
        "/models/wheel.glb",
        (gltf) => {
          if (disposed) return;
          const model = gltf.scene;
          model.traverse((child) => {
            if (child.isMesh) {
              child.castShadow = false;
              child.receiveShadow = false;
              if (child.material) {
                const materials = Array.isArray(child.material) ? child.material : [child.material];
                materials.forEach((material) => {
                  if (material.color) {
                    const luma = material.color.r * 0.2126 + material.color.g * 0.7152 + material.color.b * 0.0722;
                    material.color.lerp(new THREE.Color(luma < 0.24 ? 0x6f767d : 0xc5c7c9), luma < 0.24 ? 0.62 : 0.22);
                  }
                  if (material.emissive) {
                    material.emissive = new THREE.Color(0x101820);
                    material.emissiveIntensity = Math.max(material.emissiveIntensity ?? 0, 0.12);
                  }
                  material.metalness = Math.max(material.metalness ?? 0, 0.65);
                  material.roughness = Math.min(material.roughness ?? 0.5, 0.38);
                  material.needsUpdate = true;
                });
              }
            }
          });

          const box = new THREE.Box3().setFromObject(model);
          const center = box.getCenter(new THREE.Vector3());
          const size = box.getSize(new THREE.Vector3());
          const maxAxis = Math.max(size.x, size.y, size.z) || 1;
          const pivot = new THREE.Group();
          model.position.sub(center);
          pivot.add(model);
          pivot.scale.setScalar(2.9 / maxAxis);
          pivot.rotation.set(0.2, -0.7, 0.1);

          wheel = pivot;
          scene.add(wheel);
          renderer.domElement.dataset.modelScale = String(Number(pivot.scale.x.toFixed(4)));
          renderer.domElement.dataset.modelLoaded = "true";
          if (isActive && !rafId) startLoop();
        },
        undefined,
        () => setFallback(true),
      );

      const onResize = () => {
        if (!mount.clientWidth || !mount.clientHeight || !renderer) return;
        camera.aspect = mount.clientWidth / mount.clientHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(mount.clientWidth, mount.clientHeight);
      };

      const tick = () => {
        if (!isActive || disposed) {
          rafId = 0;
          return;
        }
        if (wheel && !reduceMotion) {
          wheel.rotation.z += 0.0011;
          wheel.rotation.y += 0.00028;
        }
        renderer.render(scene, camera);
        rafId = window.requestAnimationFrame(tick);
      };

      const startLoop = () => {
        if (!rafId && renderer) {
          rafId = window.requestAnimationFrame(tick);
        }
      };

      const stopLoop = () => {
        if (rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
      };

      window.addEventListener("resize", onResize);
      if ("IntersectionObserver" in window) {
        observer = new IntersectionObserver(
          ([entry]) => {
            isActive = entry.isIntersecting;
            if (isActive) {
              startLoop();
            } else {
              stopLoop();
            }
          },
          { rootMargin: "640px" },
        );
        observer.observe(mount);
      } else {
        isActive = true;
        startLoop();
      }

      return () => window.removeEventListener("resize", onResize);
    };

    let removeResize = undefined;
    setup().then((cleanup) => {
      removeResize = cleanup;
    });

    return () => {
      disposed = true;
      window.cancelAnimationFrame(rafId);
      observer?.disconnect();
      removeResize?.();
      scene?.traverse((object) => {
        if (object.geometry) object.geometry.dispose();
        if (object.material) {
          const materials = Array.isArray(object.material) ? object.material : [object.material];
          materials.forEach((material) => material.dispose?.());
        }
      });
      renderer?.dispose();
      renderer?.domElement.remove();
    };
  }, []);

  return (
    <div className={`pointer-events-none absolute ${className}`} style={{ opacity }}>
      <div ref={mountRef} className="wheel-orbit relative h-full w-full">
        <div
          className={`wheel-fallback absolute inset-0 animate-[spin_86s_linear_infinite] mix-blend-screen ${
            fallback ? "opacity-55" : "opacity-[0.16]"
          }`}
        />
        {fallback && <div className="wheel-fallback absolute inset-0 animate-[spin_64s_linear_infinite] opacity-65" />}
      </div>
    </div>
  );
}
