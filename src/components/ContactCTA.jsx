import { Github, Instagram, Mail } from "lucide-react";
import { PillButton } from "./PillButton.jsx";
import { RotatingWheelBackground } from "./RotatingWheelBackground.jsx";

export function ContactCTA() {
  return (
    <section id="contact" className="section-shell min-h-screen overflow-hidden">
      <RotatingWheelBackground className="mobile-soft-hide -right-72 bottom-[-260px] h-[880px] w-[880px]" opacity={0.2} />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_76%_64%,rgba(79,183,255,0.16),transparent_30rem),linear-gradient(90deg,rgba(5,5,5,0.9),rgba(5,5,5,0.72))]" />
      <div className="relative z-10 mx-auto flex min-h-screen max-w-[1500px] flex-col justify-center px-5 py-24 md:px-8">
        <p className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-[#e10600]">contato</p>
        <h2 className="mt-5 max-w-6xl break-words font-display text-5xl font-extrabold uppercase leading-[0.9] md:text-8xl lg:text-[7.5rem] xl:text-[8.5rem]">
          Quer uma presença digital com força de motor?
        </h2>
        <div className="mt-10 grid gap-10 border-t border-[#c5c7c9]/14 pt-8 lg:grid-cols-[0.72fr_1fr] lg:items-end">
          <p className="max-w-2xl text-xl leading-9 text-[#c5c7c9]">
            Me chama e eu monto uma ideia visual para sua empresa, loja, oficina ou projeto.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:justify-end">
            <PillButton href="mailto:saviopvd@gmail.com">Enviar email</PillButton>
            <PillButton href="https://instagram.com/zsavio_" variant="dark" external>
              Instagram
            </PillButton>
            <PillButton href="https://github.com/azigzz" variant="dark" external>
              GitHub
            </PillButton>
          </div>
        </div>
        <div className="mt-14 grid gap-4 font-display text-sm font-semibold uppercase tracking-[0.14em] text-[#7e858c] md:grid-cols-3">
          <ContactLine icon={Mail} value="saviopvd@gmail.com" />
          <ContactLine icon={Instagram} value="@zsavio_" />
          <ContactLine icon={Github} value="github.com/azigzz" />
        </div>
      </div>
    </section>
  );
}

function ContactLine({ icon: Icon, value }) {
  return (
    <div className="flex items-center gap-3 border-t border-[#c5c7c9]/14 pt-4">
      <Icon size={17} className="text-[#4fb7ff]" />
      <span>{value}</span>
    </div>
  );
}
