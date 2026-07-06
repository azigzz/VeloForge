import { RotatingWheelBackground } from "./RotatingWheelBackground.jsx";

export function ExplodedPhilosophySection() {
  return (
    <section id="philosophy" className="section-shell min-h-screen overflow-hidden">
      <RotatingWheelBackground className="mobile-soft-hide -right-64 top-1/2 h-[820px] w-[820px] -translate-y-1/2" opacity={0.28} />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_50%,rgba(225,6,0,0.18),transparent_28rem),linear-gradient(90deg,rgba(5,5,5,0.92),rgba(5,5,5,0.7))]" />
      <div className="relative z-10 mx-auto flex min-h-screen max-w-[1500px] flex-col justify-center px-5 py-24 md:px-8">
        <p className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-[#4fb7ff]">exploded philosophy</p>
        <h2 className="mt-5 max-w-6xl break-words font-display text-5xl font-extrabold uppercase leading-[0.9] md:text-8xl lg:text-[7.5rem] xl:text-[8.5rem]">
          Tudo que parece simples por fora é complexo por dentro.
        </h2>
        <p className="mt-8 max-w-3xl text-xl leading-9 text-[#c5c7c9]">
          O site segue a mesma lógica de um motor: estrutura, ritmo, encaixe e entrega.
          O cliente vê fluidez. Por trás, existe engenharia.
        </p>
      </div>
    </section>
  );
}
