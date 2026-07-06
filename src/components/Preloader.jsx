import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export function Preloader({ onDone }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setProgress((current) => {
        const next = Math.min(current + 5, 100);
        if (next === 100) {
          window.clearInterval(timer);
          window.setTimeout(onDone, 420);
        }
        return next;
      });
    }, 42);

    return () => window.clearInterval(timer);
  }, [onDone]);

  return (
    <motion.div
      className="fixed inset-0 z-50 flex flex-col justify-between bg-[#050505] px-5 py-6 text-[#f2eee7] md:px-10 md:py-9"
      exit={{ opacity: 0, y: -16, transition: { duration: 0.56, ease: [0.22, 1, 0.36, 1] } }}
    >
      <div className="font-display text-sm font-semibold uppercase tracking-[0.22em] text-[#7e858c]">engineering motion...</div>
      <div>
        <h1 className="font-display text-5xl font-extrabold uppercase leading-none md:text-8xl">
          VeloForge Performance
        </h1>
        <div className="mt-8 h-px overflow-hidden bg-[#c5c7c9]/18">
          <motion.div
            className="h-px bg-gradient-to-r from-[#e10600] via-[#ff7a1a] to-[#4fb7ff]"
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.12 }}
          />
        </div>
        <div className="mt-4 flex items-center justify-between font-display text-base font-semibold uppercase tracking-[0.16em] text-[#c5c7c9]">
          <span>{progress}%</span>
          <span>rpm / load</span>
        </div>
      </div>
      <div className="relative h-1 overflow-hidden bg-[#17191c]">
        <div className="rpm-sweep absolute top-0 h-full w-1/3 bg-[#e10600]" />
      </div>
    </motion.div>
  );
}
