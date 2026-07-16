import { motion } from "framer-motion";
import { useMemo, useState } from "react";

type Skill = { id: string; label: string; group: string; angle: number; r: number };

const GROUPS: Record<string, { color: string; items: string[] }> = {
  Languages: { color: "var(--gold)", items: ["Java", "Python", "TypeScript", "SQL"] },
  Web: { color: "var(--emerald-x)", items: ["React", "Next.js", "Node.js", "Express"] },
  Security: { color: "var(--coral)", items: ["Cryptography", "Digital Forensics", "Ethical Hacking", "Pen Testing", "Network Sec"] },
  Tools: { color: "var(--mint)", items: ["Wireshark", "Burp Suite", "Metasploit", "Nmap"] },
  Systems: { color: "var(--copper)", items: ["Linux", "Docker", "AWS", "Azure", "Git", "MongoDB"] },
  Protocols: { color: "var(--plasma)", items: ["TCP/IP", "DNS", "HTTP", "Blockchain"] },
};

export function Skills() {
  const [hover, setHover] = useState<string | null>(null);

  const nodes = useMemo<Skill[]>(() => {
    const list: Skill[] = [];
    const groupKeys = Object.keys(GROUPS);
    groupKeys.forEach((g, gi) => {
      const items = GROUPS[g].items;
      const baseAngle = (gi / groupKeys.length) * Math.PI * 2;
      items.forEach((it, i) => {
        const spread = 0.55;
        const a = baseAngle + (i - (items.length - 1) / 2) * (spread / items.length);
        const r = 34 + (i % 2) * 6;
        list.push({ id: `${g}-${it}`, label: it, group: g, angle: a, r });
      });
    });
    return list;
  }, []);

  return (
    <section id="skills" className="relative py-32 px-6 md:px-12">
      <div className="max-w-[1400px] mx-auto">
        <div className="mb-12">
          <div className="tag">NEURAL NETWORK / 003</div>
          <h2 className="mt-3 text-[clamp(2.5rem,7vw,6rem)] font-display leading-[0.9] tracking-tighter">
            A living <span className="text-[var(--emerald-x)]">mesh</span> of capability.
          </h2>
        </div>

        <div className="relative aspect-square md:aspect-[16/10] w-full glass rounded-3xl overflow-hidden">
          <svg viewBox="-50 -50 100 100" className="absolute inset-0 w-full h-full" preserveAspectRatio="xMidYMid meet">
            {/* connections */}
            {nodes.map((n, i) => (
              <line
                key={`c-${i}`}
                x1={0} y1={0}
                x2={Math.cos(n.angle) * n.r}
                y2={Math.sin(n.angle) * n.r}
                stroke={GROUPS[n.group].color}
                strokeOpacity={hover === n.id ? 0.9 : 0.15}
                strokeWidth={hover === n.id ? 0.35 : 0.15}
              />
            ))}
            {/* nodes */}
            {nodes.map((n) => {
              const x = Math.cos(n.angle) * n.r;
              const y = Math.sin(n.angle) * n.r;
              const active = hover === n.id;
              return (
                <g key={n.id}
                  onMouseEnter={() => setHover(n.id)}
                  onMouseLeave={() => setHover(null)}
                  style={{ cursor: "pointer" }}
                  data-cursor="hover"
                >
                  <circle cx={x} cy={y} r={active ? 2.2 : 1.3} fill={GROUPS[n.group].color}>
                    <animate attributeName="r" values={`${active?2.2:1.1};${active?2.6:1.5};${active?2.2:1.1}`} dur="2.4s" repeatCount="indefinite" />
                  </circle>
                  <circle cx={x} cy={y} r={active ? 4 : 2.5} fill="none" stroke={GROUPS[n.group].color} strokeOpacity={active ? 0.8 : 0.25} />
                  <text x={x} y={y - 3.5} textAnchor="middle" fontSize="1.7" fill="white" fillOpacity={active ? 1 : 0.55} style={{ fontFamily: "var(--font-mono)", letterSpacing: 0.05 }}>{n.label}</text>
                </g>
              );
            })}
            {/* center */}
            <g>
              <circle r="6" fill="none" stroke="white" strokeOpacity="0.2" />
              <circle r="3.2" fill="var(--pearl)" />
              <text y="1" textAnchor="middle" fontSize="1.8" fill="var(--obsidian)" style={{ fontFamily: "var(--font-display)", fontWeight: 600 }}>RGVN</text>
            </g>
          </svg>

          {/* group legend */}
          <div className="absolute bottom-4 left-4 right-4 flex flex-wrap gap-2 md:gap-4">
            {Object.entries(GROUPS).map(([k, v]) => (
              <div key={k} className="hairline rounded-full px-3 py-1 text-[10px] font-mono uppercase tracking-widest flex items-center gap-2 bg-black/30">
                <span className="w-2 h-2 rounded-full" style={{ background: v.color, boxShadow: `0 0 10px ${v.color}` }} />
                {k}
              </div>
            ))}
          </div>
        </div>

        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="mt-6 tag">
          HOVER A NODE TO STRENGTHEN THE SIGNAL
        </motion.div>
      </div>
    </section>
  );
}
