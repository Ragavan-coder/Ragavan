import { motion } from "framer-motion";
import { ShieldCheck, Key } from "lucide-react";

const CERTS = [
  { name: "Google Cybersecurity Professional", org: "Google · Coursera", status: "VERIFIED", key: "GCC-8F42-A19C-77E1", color: "var(--gold)" },
  { name: "ISC2 Certified in Cybersecurity", org: "ISC2", status: "PREPARING", key: "ISC2-CC-••••-••••", color: "var(--emerald-x)" },
];

export function Certs() {
  return (
    <section id="certs" className="relative py-32 px-6 md:px-12">
      <div className="max-w-[1400px] mx-auto">
        <div className="mb-12">
          <div className="tag">ENCRYPTED BADGES / 006</div>
          <h2 className="mt-3 text-[clamp(2.5rem,7vw,6rem)] font-display leading-[0.9] tracking-tighter">
            Signed <span className="text-[var(--gold)]">artifacts</span>.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {CERTS.map((c, i) => (
            <motion.div
              key={c.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.7 }}
              className="group relative glass rounded-3xl p-8 overflow-hidden"
              style={{ perspective: "1000px" }}
              data-cursor="hover"
            >
              <div className="absolute inset-0 opacity-30 pointer-events-none group-hover:opacity-60 transition" style={{
                background: `radial-gradient(circle at 20% 20%, ${c.color}, transparent 55%)`
              }} />
              <div className="relative flex items-start justify-between">
                <div className="w-20 h-20 rounded-2xl hairline flex items-center justify-center relative overflow-hidden" style={{ background: `linear-gradient(135deg, ${c.color}22, transparent)` }}>
                  <ShieldCheck className="w-10 h-10" style={{ color: c.color }} strokeWidth={1.2} />
                  <div className="absolute inset-0 conic-border rounded-2xl" />
                </div>
                <span className="tag" style={{ color: c.color }}>{c.status}</span>
              </div>
              <h3 className="mt-6 text-2xl md:text-3xl font-display tracking-tight">{c.name}</h3>
              <p className="mt-1 text-white/60 font-mono text-xs uppercase tracking-widest">{c.org}</p>

              <div className="relative mt-8 hairline rounded-xl p-4 font-mono text-xs flex items-center gap-3">
                <Key className="w-4 h-4" style={{ color: c.color }} />
                <span className="text-white/40">KEY</span>
                <span className="ml-auto tracking-widest group-hover:text-white text-white/60 transition">{c.key}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
