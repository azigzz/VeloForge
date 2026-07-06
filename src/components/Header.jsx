import { useState } from "react";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";

const nav = [
  ["Motor", "#engine"],
  ["Qualidade", "#quality"],
  ["Serviços", "#services"],
  ["Filosofia", "#philosophy"],
  ["Contato", "#contact"],
];

const logoLetters = "VeloForge".split("");

const navLinkClass =
  "relative inline-flex transition-all duration-300 ease-out hover:-translate-y-0.5 hover:text-[#f2eee7] after:absolute after:-bottom-2 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-gradient-to-r after:from-[#4fb7ff] after:via-[#ff7a1a] after:to-[#e10600] after:transition-transform after:duration-300 hover:after:scale-x-100";

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed left-0 right-0 top-0 z-40 px-4 py-4 md:px-7">
      <div className="mx-auto flex max-w-[1500px] items-center justify-between border-b border-[#c5c7c9]/14 bg-[#050505]/74 px-1 py-3 text-[#f2eee7] backdrop-blur-md">
        <motion.a
          href="#home"
          className="group/logo inline-flex pr-2 font-display text-xl font-extrabold uppercase tracking-wide"
          aria-label="VeloForge"
        >
          {logoLetters.map((letter, index) => (
            <motion.span
              key={`${letter}-${index}`}
              animate={{
                opacity: [0, 1, 1, 1, 0],
                x: [-24 - index * 1.5, 6, -2, 0, 18],
                y: [
                  index % 2 === 0 ? 7 : -5,
                  index % 2 === 0 ? -3 : 3,
                  index % 2 === 0 ? 1 : -1,
                  0,
                  index % 2 === 0 ? -4 : 4,
                ],
                rotate: [
                  index % 2 === 0 ? -8 : 7,
                  index % 2 === 0 ? 4 : -4,
                  index % 2 === 0 ? -1 : 1,
                  0,
                  index % 2 === 0 ? 5 : -5,
                ],
              }}
              transition={{
                delay: index * 0.055,
                duration: 5.8,
                ease: [0.16, 1, 0.3, 1],
                repeat: Infinity,
                repeatDelay: 1.8,
                times: [0, 0.12, 0.2, 0.9, 1],
              }}
              className="inline-block transition-colors duration-300 group-hover/logo:text-[#ff7a1a]"
            >
              {letter}
            </motion.span>
          ))}
        </motion.a>

        <nav className="hidden items-center gap-8 font-display text-sm font-semibold uppercase tracking-[0.18em] text-[#c5c7c9]/62 lg:flex">
          {nav.map(([label, href]) => (
            <a key={href} href={href} className={navLinkClass}>
              {label}
            </a>
          ))}
        </nav>

        <a
          href="mailto:saviopvd@gmail.com"
          className="hidden font-display text-sm font-semibold uppercase tracking-[0.18em] text-[#4fb7ff] transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-105 hover:text-[#f2eee7] hover:drop-shadow-[0_0_18px_rgba(79,183,255,0.42)] md:inline-flex"
        >
          iniciar projeto
        </a>

        <button
          type="button"
          className="grid h-10 w-10 place-items-center border border-[#c5c7c9]/14 text-[#f2eee7] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#4fb7ff]/50 hover:bg-white/[0.08] lg:hidden"
          onClick={() => setOpen((current) => !current)}
          aria-label={open ? "Fechar menu" : "Abrir menu"}
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {open && (
        <motion.nav
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-2 grid max-w-[1500px] gap-1 border border-[#c5c7c9]/14 bg-[#050505]/96 p-3 font-display text-base font-semibold uppercase tracking-[0.12em] text-[#f2eee7] shadow-2xl backdrop-blur-md lg:hidden"
        >
          {nav.map(([label, href]) => (
            <a
              key={href}
              href={href}
              className="relative px-3 py-3 transition-all duration-300 hover:translate-x-1 hover:bg-white/[0.08] hover:text-[#4fb7ff]"
              onClick={() => setOpen(false)}
            >
              {label}
            </a>
          ))}
        </motion.nav>
      )}
    </header>
  );
}
