import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const FIELDS = [
  { k: "Identity", v: "Ragavan S · Final-year B.E. Computer Science (Cyber Security), Nandha Engineering College." },
  { k: "Mission", v: "Ship security primitives, cryptographic tools, and AI systems that hold up in the real world." },
  { k: "Vision", v: "A web where trust is provable — not promised. Encrypted by default, transparent by design." },
  { k: "Values", v: "Craft. Curiosity. Rigor. Kindness. Ship it, then break it, then ship it again." },
  { k: "Mindset", v: "Adversarial. If it can be broken, assume it will be. Build like the attacker is already inside." },
  { k: "Future", v: "Contribute to open-source security tooling. Publish. Build a company at the intersection of AI × Cybersecurity." },
];

export function About() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="relative py-32 px-6 md:px-12" ref={ref}>
      <div className="max-w-[1400px] mx-auto">
        <div className="flex items-end justify-between flex-wrap gap-6 mb-12">
          <div>
            <div className="tag">PROFILE SCANNER / 002</div>
            <h2 className="mt-3 text-[clamp(2.5rem,7vw,6rem)] font-display leading-[0.9] tracking-tighter">
              Decrypting <em className="not-italic text-[var(--copper)]">the operator</em>.
            </h2>
          </div>
          <div className="font-mono text-xs text-white/50 flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-[var(--emerald-x)] node-pulse" />
            SCAN COMPLETE · 6 FIELDS UNLOCKED
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          {FIELDS.map((f, i) => (
            <motion.div
              key={f.k}
              initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
              animate={inView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
              transition={{ delay: 0.08 * i, duration: 0.7, ease: [0.2, 0.7, 0.2, 1] }}
              className="group relative glass rounded-2xl p-8 overflow-hidden"
            >
              <div className="absolute top-0 left-0 h-px w-0 bg-gradient-to-r from-transparent via-[var(--emerald-x)] to-transparent group-hover:w-full transition-all duration-700" />
              <div className="flex items-baseline justify-between">
                <span className="tag">FIELD · 00{i + 1}</span>
                <span className="font-mono text-[10px] text-[var(--emerald-x)]">UNLOCKED</span>
              </div>
              <h3 className="mt-4 text-3xl font-display tracking-tight">{f.k}</h3>
              <p className="mt-4 text-white/70 leading-relaxed">{f.v}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
