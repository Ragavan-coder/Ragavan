import { useEffect, useState } from "react";
import { Home, User, Cpu, Briefcase, ShieldCheck, GraduationCap, BadgeCheck, Trophy, Radio } from "lucide-react";

const ITEMS = [
  { id: "home", label: "Home", icon: Home },
  { id: "about", label: "About", icon: User },
  { id: "skills", label: "Skills", icon: Cpu },
  { id: "experience", label: "Exp", icon: Briefcase },
  { id: "projects", label: "Vaults", icon: ShieldCheck },
  { id: "education", label: "Learning", icon: GraduationCap },
  { id: "certs", label: "Certs", icon: BadgeCheck },
  { id: "achievements", label: "Trophies", icon: Trophy },
  { id: "contact", label: "Signal", icon: Radio },
];

export function Nav() {
  const [active, setActive] = useState("home");
  useEffect(() => {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id); });
    }, { rootMargin: "-40% 0px -55% 0px" });
    ITEMS.forEach(i => { const el = document.getElementById(i.id); if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, []);

  return (
    <>
      {/* Desktop capsule */}
      <nav className="hidden md:flex fixed top-6 left-1/2 -translate-x-1/2 z-50 glass rounded-full px-2 py-2 items-center gap-1">
        {ITEMS.map(({ id, label, icon: Icon }) => (
          <a key={id} href={`#${id}`} className={`group relative px-3 py-1.5 rounded-full text-xs font-mono uppercase tracking-widest transition-colors ${active === id ? "text-[var(--obsidian)]" : "text-white/70 hover:text-white"}`}>
            {active === id && (
              <span className="absolute inset-0 rounded-full bg-[var(--pearl)]" style={{ boxShadow: "0 0 24px color-mix(in oklab, var(--emerald-x) 40%, transparent)" }} />
            )}
            <span className="relative flex items-center gap-1.5">
              <Icon className="w-3 h-3" strokeWidth={1.5} />
              {label}
            </span>
          </a>
        ))}
      </nav>

      {/* Mobile bottom dock */}
      <nav className="md:hidden fixed bottom-4 left-1/2 -translate-x-1/2 z-50 glass rounded-full px-2 py-1.5 flex items-center gap-1 w-[96vw] overflow-x-auto no-scrollbar snap-x snap-mandatory">
        {ITEMS.map(({ id, icon: Icon, label }) => (
          <a key={id} href={`#${id}`} className={`shrink-0 min-w-[50px] px-2 py-1.5 rounded-full flex flex-col items-center gap-0.5 snap-center transition-all ${active === id ? "bg-[var(--pearl)] text-[var(--obsidian)] scale-105 shadow-lg" : "text-white/60 hover:text-white"}`}>
            <Icon className="w-4 h-4" strokeWidth={active === id ? 2 : 1.5} />
            <span className="text-[8px] font-mono uppercase tracking-widest">{label}</span>
          </a>
        ))}
      </nav>

      {/* Top status bar */}
      <div className="fixed top-6 left-6 z-40 hidden md:flex items-center gap-2 tag">
        <span className="w-1.5 h-1.5 rounded-full bg-[var(--emerald-x)] node-pulse" />
        RGVN-OS · ONLINE
      </div>
      <div className="fixed top-6 right-6 z-40 hidden md:flex items-center gap-4 tag">
        <span>SEC · LVL 4</span>
        <span>NODE · 27.09N 77.68E</span>
      </div>
    </>
  );
}
