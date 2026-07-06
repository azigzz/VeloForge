import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { useFrameCanvasScrub } from "../hooks/useFrameCanvasScrub.js";

const ENGINE_FRAME_COUNT = 121;

const chapters = [
  {
    start: 0,
    end: 0.2,
    title: "Performance começa por dentro.",
    text: "Cada peça existe para transformar precisão em movimento.",
  },
  {
    start: 0.2,
    end: 0.45,
    title: "Camada por camada.",
    text: "Do bloco aos pistões, tudo precisa trabalhar no tempo certo.",
  },
  {
    start: 0.45,
    end: 0.7,
    title: "Peças críticas. Resultado real.",
    text: "Bielas, virabrequim e componentes internos definem força, resposta e durabilidade.",
  },
  {
    start: 0.7,
    end: 1,
    title: "Engenharia que aparece na pista.",
    text: "O que você sente na aceleração nasce do detalhe invisível.",
  },
];

export function EngineRevealSection() {
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const progress = useSectionProgress(sectionRef);
  const framesReady = useFrameCanvasScrub(canvasRef, progress, {
    frameCount: ENGINE_FRAME_COUNT,
    framePath: "/engine-frames",
  });

  return (
    <section id="engine" ref={sectionRef} className="section-shell relative h-[380vh]">
      <div className="sticky top-0 h-screen overflow-hidden">
        <div className="absolute inset-0 bg-[#050505]" />
        <img
          className={`engine-video absolute inset-0 h-full w-full object-contain transition-opacity duration-500 ${
            framesReady ? "opacity-0" : "opacity-[0.42]"
          }`}
          src="/images/engine-poster.jpg"
          alt=""
          aria-hidden="true"
        />
        <canvas
          ref={canvasRef}
          className="engine-video absolute inset-0 h-full w-full opacity-95"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_48%,transparent,rgba(5,5,5,0.52)_68%,rgba(5,5,5,0.92)),linear-gradient(90deg,rgba(5,5,5,0.78),transparent_42%,rgba(5,5,5,0.78))]" />

        <div className="relative z-10 mx-auto flex h-screen max-w-[1500px] flex-col justify-between px-5 pb-10 pt-28 md:px-8 md:pb-14">
          <div className="flex items-center justify-between font-display text-sm font-semibold uppercase tracking-[0.16em] text-[#7e858c]">
            <span>engine reveal</span>
            <span>scroll / exploded view</span>
          </div>

          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
            <div className="min-h-[300px]">
              {chapters.map((chapter) => (
                <RevealCopy key={chapter.title} chapter={chapter} progress={progress} />
              ))}
            </div>
            <div className="hidden justify-end lg:flex">
              <div className="border-l border-[#c5c7c9]/14 pl-6 font-display text-sm font-semibold uppercase tracking-[0.16em] text-[#c5c7c9]/58">
                <p>block / piston / crank / flywheel</p>
                <p className="mt-3 text-[#ff7a1a]">detail becomes acceleration</p>
              </div>
            </div>
          </div>

          <div className="h-px bg-[#c5c7c9]/16">
            <motion.div
              className="h-px bg-gradient-to-r from-[#e10600] via-[#ff7a1a] to-[#4fb7ff]"
              animate={{ width: `${Math.round(progress * 1000) / 10}%` }}
              transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function useSectionProgress(sectionRef) {
  const [progress, setProgress] = useState(0);
  const previousProgress = useRef(-1);

  useEffect(() => {
    let rafId = 0;

    const measure = () => {
      rafId = 0;
      const section = sectionRef.current;
      if (!section) return;

      const total = Math.max(1, section.offsetHeight - window.innerHeight);
      const next = Math.min(1, Math.max(0, (window.scrollY - section.offsetTop) / total));
      if (Math.abs(next - previousProgress.current) > 0.003) {
        previousProgress.current = next;
        setProgress(next);
      }
    };

    const requestMeasure = () => {
      if (!rafId) rafId = window.requestAnimationFrame(measure);
    };

    requestMeasure();
    window.addEventListener("scroll", requestMeasure, { passive: true });
    window.addEventListener("resize", requestMeasure);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", requestMeasure);
      window.removeEventListener("resize", requestMeasure);
    };
  }, [sectionRef]);

  return progress;
}

function getChapterMotion(progress, chapter) {
  const fadeInStart = Math.max(0, chapter.start - 0.035);
  const fadeInEnd = chapter.start + 0.025;
  const fadeOutStart = chapter.end - 0.018;
  const fadeOutEnd = Math.min(1, chapter.end + 0.035);

  if (progress <= fadeInStart || progress >= fadeOutEnd) {
    return { opacity: 0, y: progress < chapter.start ? 34 : -34 };
  }

  if (progress < fadeInEnd) {
    const amount = (progress - fadeInStart) / Math.max(0.001, fadeInEnd - fadeInStart);
    return { opacity: amount, y: 34 - amount * 34 };
  }

  if (progress > fadeOutStart) {
    const amount = (progress - fadeOutStart) / Math.max(0.001, fadeOutEnd - fadeOutStart);
    return { opacity: 1 - amount, y: -amount * 34 };
  }

  return { opacity: 1, y: 0 };
}

function RevealCopy({ chapter, progress }) {
  const motionState = getChapterMotion(progress, chapter);

  return (
    <motion.div
      animate={motionState}
      transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
      className="absolute max-w-3xl will-change-transform"
    >
      <h2 className="font-display text-5xl font-extrabold uppercase leading-[0.9] md:text-7xl lg:text-8xl">
        {chapter.title}
      </h2>
      <p className="mt-6 max-w-2xl text-lg leading-8 text-[#c5c7c9] md:text-xl">{chapter.text}</p>
    </motion.div>
  );
}
