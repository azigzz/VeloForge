import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Gauge, Shield, SlidersHorizontal, Zap } from "lucide-react";

const indicators = [
  {
    label: "Resposta",
    Icon: Zap,
    accent: "#4fb7ff",
    text: "Resposta imediata entre comando e movimento. Menos atraso, mais controle na aceleração.",
  },
  {
    label: "Resistência",
    Icon: Shield,
    accent: "#ff7a1a",
    text: "Componentes pensados para aguentar calor, pressão e uso intenso sem perder consistência.",
  },
  {
    label: "Controle",
    Icon: SlidersHorizontal,
    accent: "#e10600",
    text: "Controle firme em alta velocidade, mantendo leitura, tração e estabilidade no mesmo ritmo.",
  },
  {
    label: "Precisão",
    Icon: Gauge,
    accent: "#f2eee7",
    text: "Cada ajuste importa: encaixe, tempo, força e equilíbrio trabalhando no mesmo ritmo.",
  },
];

export function CarQualitySection() {
  return (
    <section id="quality" className="section-shell min-h-screen overflow-hidden">
      <video
        className="absolute inset-0 h-full w-full object-cover opacity-45"
        src="/videos/2.mp4"
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(5,5,5,0.86),rgba(5,5,5,0.42),rgba(5,5,5,0.9)),radial-gradient(circle_at_75%_40%,rgba(225,6,0,0.2),transparent_28rem)]" />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-[1500px] flex-col justify-center px-5 py-24 md:px-8">
        <p className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-[#e10600]">track response</p>
        <h2 className="mt-5 max-w-5xl break-words font-display text-5xl font-extrabold uppercase leading-[0.9] md:text-8xl lg:text-[7.5rem] xl:text-[8.5rem]">
          Qualidade não é barulho. É resposta.
        </h2>
        <p className="mt-8 max-w-2xl text-xl leading-9 text-[#c5c7c9]">
          Um motor bem pensado entrega força, controle e confiança quando cada milésimo importa.
        </p>
        <div className="mt-14 grid gap-4 [perspective:1200px] sm:grid-cols-2 lg:grid-cols-4">
          {indicators.map((indicator, index) => (
            <QualityCard key={indicator.label} index={index} {...indicator} />
          ))}
        </div>
      </div>
    </section>
  );
}

function QualityCard({ label, Icon, text, accent, index }) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 260, damping: 22, mass: 0.55 });
  const springY = useSpring(mouseY, { stiffness: 260, damping: 22, mass: 0.55 });
  const rotateY = useTransform(springX, [-0.5, 0.5], [-12, 12]);
  const rotateX = useTransform(springY, [-0.5, 0.5], [12, -12]);
  const glowX = useTransform(springX, [-0.5, 0.5], ["18%", "82%"]);
  const glowY = useTransform(springY, [-0.5, 0.5], ["18%", "82%"]);

  const handlePointerMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    mouseX.set((event.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((event.clientY - rect.top) / rect.height - 0.5);
  };

  const resetTilt = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.div
      tabIndex={0}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-12%" }}
      transition={{ duration: 0.55, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{
        y: -12,
        scale: 1.032,
        transition: { type: "spring", stiffness: 250, damping: 20, mass: 0.72 },
      }}
      whileTap={{ scale: 1.015 }}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
      onBlur={resetTilt}
      className="group relative min-h-[244px] cursor-default overflow-hidden border border-[#c5c7c9]/16 bg-[#080a0d]/78 p-6 outline-none transition-colors duration-300 [transform-style:preserve-3d] hover:border-[#f2eee7]/30 focus:border-[#f2eee7]/30"
      style={{
        rotateX,
        rotateY,
        transformPerspective: 1000,
      }}
    >
      <div
        className="absolute inset-x-0 top-0 h-px opacity-70 transition-opacity duration-300 group-hover:opacity-100 group-focus:opacity-100"
        style={{ background: `linear-gradient(90deg, transparent, ${accent}, transparent)` }}
      />
      <motion.div
        className="absolute h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-20 blur-2xl transition duration-300 group-hover:opacity-40 group-focus:opacity-40"
        style={{ left: glowX, top: glowY, backgroundColor: accent }}
      />
      <div className="relative z-10 flex h-full flex-col justify-between [transform:translateZ(34px)]">
        <div>
          <div className="flex items-start justify-between gap-4">
            <Icon
              className="transition duration-300 group-hover:scale-110 group-focus:scale-110"
              size={26}
              style={{ color: accent }}
            />
            <span className="font-display text-sm font-bold uppercase tracking-[0.18em] text-[#7e858c]">
              0{index + 1}
            </span>
          </div>
          <h3 className="mt-8 font-display text-4xl font-bold uppercase leading-none md:text-5xl">{label}</h3>
        </div>
        <p className="mt-8 max-h-0 overflow-hidden text-base leading-7 text-[#c5c7c9] opacity-0 transition-all duration-300 group-hover:max-h-40 group-hover:opacity-100 group-focus:max-h-40 group-focus:opacity-100">
          {text}
        </p>
      </div>
    </motion.div>
  );
}
