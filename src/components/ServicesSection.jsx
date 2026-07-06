import { ArrowUpRight } from "lucide-react";
import { RotatingWheelBackground } from "./RotatingWheelBackground.jsx";

const services = [
  ["01", "Preparação de motores", "Projeto visual e técnico para performance, resposta e durabilidade."],
  ["02", "Peças e componentes", "Blocos, pistões, bielas, virabrequim e sistemas que sustentam potência."],
  ["03", "Diagnóstico e leitura", "Entender o problema antes de acelerar a solução."],
  ["04", "Performance visual", "Sites e experiências digitais para marcas automotivas parecerem maiores."],
  ["05", "Projeto sob medida", "Cada negócio tem uma peça central. A interface precisa mostrar isso."],
];

export function ServicesSection() {
  return (
    <section id="services" className="section-shell min-h-screen overflow-hidden py-24 md:py-32">
      <RotatingWheelBackground className="mobile-soft-hide -left-80 top-16 h-[760px] w-[760px]" opacity={0.18} />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_50%,rgba(79,183,255,0.12),transparent_26rem)]" />
      <div className="relative z-10 mx-auto max-w-[1500px] px-5 md:px-8">
        <div className="grid gap-8 md:grid-cols-[0.42fr_1fr] md:items-end">
          <p className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-[#ff7a1a]">serviços</p>
          <h2 className="font-display text-5xl font-extrabold uppercase leading-[0.9] md:text-7xl lg:text-8xl">
            Engenharia, peça e presença visual no mesmo ritmo.
          </h2>
        </div>

        <div className="mt-16 border-t border-[#c5c7c9]/14">
          {services.map(([number, title, text]) => (
            <a
              key={number}
              href="mailto:saviopvd@gmail.com"
              className="group relative grid gap-5 border-b border-[#c5c7c9]/14 px-3 py-8 transition-all duration-300 ease-out hover:-translate-y-1.5 hover:scale-[1.018] hover:border-[#f2eee7]/24 hover:bg-white/[0.045] hover:shadow-[0_28px_80px_rgba(79,183,255,0.09)] md:-mx-3 md:grid-cols-[120px_1fr_0.8fr_80px] md:items-center md:py-11"
            >
              <span className="font-display text-base font-semibold tracking-[0.16em] text-[#7e858c] transition-transform duration-300 group-hover:translate-x-1">
                {number}
              </span>
              <span className="font-display text-4xl font-bold uppercase leading-none transition-transform duration-300 group-hover:translate-x-2 md:text-6xl">
                {title}
              </span>
              <span className="max-w-xl text-lg leading-8 text-[#c5c7c9] transition-transform duration-300 group-hover:translate-x-1">
                {text}
              </span>
              <ArrowUpRight className="text-[#e10600] transition duration-300 group-hover:translate-x-2 group-hover:-translate-y-2 group-hover:scale-110" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
