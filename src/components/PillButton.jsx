import { ArrowUpRight } from "lucide-react";

export function PillButton({ href, children, variant = "primary", external = false, className = "" }) {
  const variants = {
    primary:
      "border-[#e10600] bg-[#e10600] text-[#f2eee7] shadow-[0_0_0_rgba(225,6,0,0)] hover:border-[#ff7a1a] hover:bg-[#ff7a1a] hover:shadow-[0_18px_52px_rgba(225,6,0,0.28)]",
    dark:
      "border-[#c5c7c9]/18 bg-[#f2eee7]/6 text-[#f2eee7] shadow-[0_0_0_rgba(79,183,255,0)] hover:border-[#4fb7ff]/55 hover:bg-[#f2eee7]/12 hover:shadow-[0_18px_52px_rgba(79,183,255,0.16)]",
    light:
      "border-[#050505] bg-[#050505] text-[#f2eee7] shadow-[0_0_0_rgba(5,5,5,0)] hover:bg-[#17191c] hover:shadow-[0_18px_52px_rgba(5,5,5,0.24)]",
    ghost:
      "border-[#050505]/16 bg-transparent text-[#050505] shadow-[0_0_0_rgba(5,5,5,0)] hover:border-[#050505]/36 hover:bg-[#050505]/6 hover:shadow-[0_18px_42px_rgba(5,5,5,0.12)]",
  };

  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
      className={`group inline-flex cursor-pointer items-center justify-center gap-2 border px-5 py-3 font-display text-sm font-bold uppercase tracking-[0.12em] transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-[1.035] ${variants[variant]} ${className}`}
    >
      {children}
      <ArrowUpRight className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" size={16} />
    </a>
  );
}
