import { motion } from "framer-motion";

const SEMS = [
  { s: "S1", title: "Foundations", tags: ["C", "Math", "Digital Logic"] },
  { s: "S2", title: "Structures", tags: ["DS&A", "OOP", "Discrete"] },
  { s: "S3", title: "Systems", tags: ["OS", "DBMS", "Networks"] },
  { s: "S4", title: "Security I", tags: ["Cryptography", "Java", "Web"] },
  { s: "S5", title: "Security II", tags: ["Forensics", "Ethical Hacking"] },
  { s: "S6", title: "Now", tags: ["AI", "Blockchain", "Pen Test"] },
  { s: "S7", title: "Projects", tags: ["HSM", "Vaccineri"] },
  { s: "S8", title: "Capstone", tags: ["Research", "Thesis"] },
];

export function Education() {
  return (
    <section id="education" className="relative py-32 px-6 md:px-12">
      <div className="max-w-[1400px] mx-auto">
        <div className="mb-12">
          <div className="tag">KNOWLEDGE TREE / 005</div>
          <h2 className="mt-3 text-[clamp(2.5rem,7vw,6rem)] font-display leading-[0.9] tracking-tighter">
            Semesters as <span className="text-[var(--mint)]">branches</span>.
          </h2>
          <p className="mt-6 max-w-xl text-white/70">Bachelor of Engineering · Computer Science & Engineering (Cyber Security) · Nandha Engineering College · <span className="text-white">Class of 2027</span>.</p>
        </div>

        <div className="relative">
          {/* trunk */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[var(--mint)]/40 to-transparent -translate-x-1/2" />
          <div className="space-y-10">
            {SEMS.map((s, i) => {
              const left = i % 2 === 0;
              return (
                <motion.div
                  key={s.s}
                  initial={{ opacity: 0, x: left ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.6 }}
                  className={`relative flex ${left ? "md:justify-start" : "md:justify-end"} pl-8 md:pl-0`}
                >
                  {/* connector */}
                  <div className="absolute left-1/2 top-6 w-10 h-px bg-[var(--mint)]/40 -translate-x-1/2 hidden md:block" />
                  <div className="absolute left-1/2 top-5 w-3 h-3 rounded-full bg-[var(--mint)] -translate-x-1/2 node-pulse" style={{ boxShadow: "0 0 20px var(--mint)" }} />
                  <div className={`md:w-[42%] glass rounded-2xl p-6 ${left ? "md:mr-auto" : "md:ml-auto"}`}>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs text-[var(--mint)] tracking-widest">{s.s}</span>
                      <span className="tag">{i < 5 ? "COMPLETE" : i === 5 ? "IN PROGRESS" : "UPCOMING"}</span>
                    </div>
                    <h3 className="mt-2 text-2xl font-display">{s.title}</h3>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {s.tags.map(t => (
                        <span key={t} className="hairline rounded-md px-2 py-0.5 font-mono text-[10px] text-white/70">{t}</span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
