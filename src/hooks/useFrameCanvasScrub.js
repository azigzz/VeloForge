import { useEffect, useRef, useState } from "react";

const SMOOTHING = 0.11;
const MOMENTUM_MULTIPLIER = 1.35;
const MAX_VIRTUAL_LEAD = 0.095;

export function useFrameCanvasScrub(canvasRef, progress, { frameCount, framePath, enabled = true }) {
  const [ready, setReady] = useState(false);
  const progressRef = useRef(0);
  const lastProgressRef = useRef(0);
  const velocityRef = useRef(0);
  const smoothedProgressRef = useRef(0);
  const imagesRef = useRef([]);
  const loadedRef = useRef(new Set());

  useEffect(() => {
    const delta = progress - lastProgressRef.current;
    velocityRef.current = velocityRef.current * 0.42 + delta * 0.58;
    progressRef.current = progress;
    lastProgressRef.current = progress;
  }, [progress]);

  useEffect(() => {
    if (!enabled || !canvasRef.current || typeof window === "undefined") return undefined;

    const canvas = canvasRef.current;
    const context = canvas.getContext("2d", { alpha: false });
    if (!context) return undefined;

    let rafId = 0;
    let disposed = false;
    let canvasWidth = 0;
    let canvasHeight = 0;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const srcForFrame = (index) => `${framePath}/frame_${String(index + 1).padStart(4, "0")}.jpg`;

    const requestFrame = (index) => {
      const safeIndex = Math.min(frameCount - 1, Math.max(0, index));
      if (imagesRef.current[safeIndex]) return imagesRef.current[safeIndex];

      const image = new Image();
      image.decoding = "async";
      image.loading = "eager";
      image.src = srcForFrame(safeIndex);
      imagesRef.current[safeIndex] = image;

      image.onload = () => {
        loadedRef.current.add(safeIndex);
        if (!disposed && safeIndex === 0) setReady(true);
      };

      return image;
    };

    const preloadFrames = () => {
      const preload = (startIndex = 0) => {
        if (disposed || startIndex >= frameCount) return;
        const endIndex = Math.min(frameCount, startIndex + 10);
        for (let index = startIndex; index < endIndex; index += 1) {
          requestFrame(index);
        }

        if ("requestIdleCallback" in window) {
          window.requestIdleCallback(() => preload(endIndex), { timeout: 600 });
        } else {
          window.setTimeout(() => preload(endIndex), 45);
        }
      };

      requestFrame(0);
      requestFrame(frameCount - 1);
      preload(1);
    };

    const resizeCanvas = () => {
      const rect = canvas.getBoundingClientRect();
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
      const nextWidth = Math.max(1, Math.round(rect.width * pixelRatio));
      const nextHeight = Math.max(1, Math.round(rect.height * pixelRatio));

      if (nextWidth !== canvasWidth || nextHeight !== canvasHeight) {
        canvasWidth = nextWidth;
        canvasHeight = nextHeight;
        canvas.width = nextWidth;
        canvas.height = nextHeight;
      }
    };

    const drawFrame = (image, alpha = 1) => {
      if (!image || !image.complete || !image.naturalWidth) return false;

      const scale = Math.min(canvas.width / image.naturalWidth, canvas.height / image.naturalHeight);
      const width = image.naturalWidth * scale;
      const height = image.naturalHeight * scale;
      const x = (canvas.width - width) / 2;
      const y = (canvas.height - height) / 2;

      context.globalAlpha = alpha;
      context.drawImage(image, x, y, width, height);
      context.globalAlpha = 1;
      return true;
    };

    const getLoadedFrame = (preferredIndex) => {
      const preferred = requestFrame(preferredIndex);
      if (preferred?.complete && preferred.naturalWidth) return preferred;

      for (let offset = 1; offset < 12; offset += 1) {
        const before = imagesRef.current[preferredIndex - offset];
        if (before?.complete && before.naturalWidth) return before;
        const after = imagesRef.current[preferredIndex + offset];
        if (after?.complete && after.naturalWidth) return after;
      }

      return requestFrame(0);
    };

    const tick = () => {
      resizeCanvas();

      const velocityLead = reduceMotion ? 0 : Math.max(-MAX_VIRTUAL_LEAD, Math.min(MAX_VIRTUAL_LEAD, velocityRef.current * MOMENTUM_MULTIPLIER));
      const virtualTarget = Math.max(0, Math.min(1, progressRef.current + velocityLead));
      const smoothing = reduceMotion ? 1 : SMOOTHING;
      smoothedProgressRef.current += (virtualTarget - smoothedProgressRef.current) * smoothing;
      velocityRef.current *= 0.9;

      const frameFloat = smoothedProgressRef.current * (frameCount - 1);
      const currentIndex = Math.min(frameCount - 1, Math.max(0, Math.floor(frameFloat)));
      const nextIndex = Math.min(frameCount - 1, currentIndex + 1);
      const blend = frameFloat - currentIndex;
      const currentFrame = getLoadedFrame(currentIndex);
      const nextFrame = requestFrame(nextIndex);

      context.fillStyle = "#050505";
      context.fillRect(0, 0, canvas.width, canvas.height);
      const drewCurrent = drawFrame(currentFrame, 1);
      if (drewCurrent && nextFrame?.complete && nextFrame.naturalWidth && blend > 0.01) {
        drawFrame(nextFrame, blend);
      }

      rafId = window.requestAnimationFrame(tick);
    };

    preloadFrames();
    resizeCanvas();
    rafId = window.requestAnimationFrame(tick);

    const resizeObserver = new ResizeObserver(resizeCanvas);
    resizeObserver.observe(canvas);

    return () => {
      disposed = true;
      window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
    };
  }, [canvasRef, enabled, frameCount, framePath]);

  return ready;
}
