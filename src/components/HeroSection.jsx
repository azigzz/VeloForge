import { motion, useScroll, useTransform } from "framer-motion";
import { PillButton } from "./PillButton.jsx";
import { RotatingWheelBackground } from "./RotatingWheelBackground.jsx";

export function HeroSection() {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 0.22], [0, -80]);
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0.66]);

  return (
    <section id="home" className="section-shell carbon-surface min-h-screen overflow-hidden">
      <video
        className="absolute inset-0 h-full w-full object-cover opacity-28"
        src="/videos/2.mp4"
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
      />
      <div className="speed-lines absolute inset-0 opacity-80" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_42%,rgba(225,6,0,0.2),transparent_26rem),linear-gradient(90deg,rgba(5,5,5,0.72),rgba(5,5,5,0.94)_72%)]" />
      <RotatingWheelBackground className="mobile-soft-hide -right-56 top-20 h-[760px] w-[760px]" opacity={0.46} />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-[1500px] flex-col justify-end px-5 pb-12 pt-32 md:px-8 md:pb-16">
        <motion.div style={{ y, opacity }} className="max-w-6xl will-change-transform">
          <p className="mb-5 font-display text-base font-semibold uppercase tracking-[0.18em] text-[#4fb7ff]">
            VeloForge Performance / racing engineering
          </p>
          <h1 className="metal-text break-words font-display text-[3.25rem] font-extrabold uppercase leading-[0.84] sm:text-[5rem] md:text-[6.8rem] lg:text-[8rem] xl:text-[8.8rem]">
            Engenharia de performance para quem vive velocidade.
          </h1>
          <div className="mt-8 grid gap-6 md:grid-cols-[0.72fr_1fr] md:items-end">
            <p className="max-w-2xl text-lg leading-8 text-[#c5c7c9]">
              Motores, peças e presença digital com precisão visual de alto impacto.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row md:justify-end">
              <PillButton href="#engine">Ver motor por dentro</PillButton>
              <PillButton href="#services" variant="dark">
                Conhecer serviços
              </PillButton>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
