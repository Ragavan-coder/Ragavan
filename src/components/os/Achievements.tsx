import { motion } from "framer-motion";

const ITEMS = [
  { glyph: "◆", title: "HSM Prototype", detail: "Tamper-mesh MVP running on custom firmware." , color: "var(--coral)"},
  { glyph: "❋", title: "Vaccineri Ledger", detail: "1,204+ synthetic blocks · sub-second verify." , color: "var(--emerald-x)"},
  { glyph: "✦", title: "DriveLegal RAG", detail: "Citation-only contract · 92% grounded answers." , color: "var(--gold)"},
  { glyph: "◈", title: "Google Cyber Cert", detail: "8 courses · foundations to incident response." , color: "var(--mint)"},
  { glyph: "▲", title: "Open-Source Contribs", detail: "Small PRs across security tooling." , color: "var(--plasma)"},
  { glyph: "◉", title: "24h Capture Streak", detail: "Wireshark labs · six-week discipline." , color: "var(--copper)"},
];

export function Achievements() {
  return (
    <section id="achievements" className="relative py-32 px-6 md:px-12">
      <div className="max-w-[1400px] mx-auto">
        <div className="mb-12">
          <div className="tag">HOLOGRAPHIC TROPHY ROOM / 007</div>
          <h2 className="mt-3 text-[clamp(2.5rem,7vw,6rem)] font-display leading-[0.9] tracking-tighter">
            Floating <em className="not-italic text-[var(--plasma)]">artifacts</em>.
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6" style={{ perspective: "1200px" }}>
          {ITEMS.map((it, i) => (
            <motion.div
              key={it.title}
              initial={{ opacity: 0, y: 30, rotateX: -20 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              whileHover={{ y: -8, rotateX: 6, rotateY: -6 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06, duration: 0.7 }}
              className="relative glass rounded-2xl p-6 min-h-[200px] flex flex-col justify-between overflow-hidden"
              style={{ transformStyle: "preserve-3d" }}
              data-cursor="hover"
            >
              <div className="absolute inset-0 opacity-30 pointer-events-none" style={{
                background: `radial-gradient(circle at 70% 20%, ${it.color}, transparent 55%)`
              }} />
              <div className="relative text-5xl font-display" style={{ color: it.color, textShadow: `0 0 30px ${it.color}` }}>{it.glyph}</div>
              <div className="relative">
                <h3 className="font-display text-lg tracking-tight">{it.title}</h3>
                <p className="mt-1 text-xs text-white/60 leading-relaxed">{it.detail}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
