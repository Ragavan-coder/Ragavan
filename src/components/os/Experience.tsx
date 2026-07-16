import { motion } from "framer-motion";

const EXPERIENCES = [
  {
    role: "Cybersecurity Intern",
    company: "CUSITE Lab",
    duration: "1 Month",
    description: "Performed vulnerability assessments and worked with security tools in a lab-based threat simulation environment.",
    tags: ["Vulnerability Assessment", "Threat Simulation", "Security Tools"]
  },
  {
    role: "Technical Intern",
    company: "Studai Company",
    duration: "3 Months",
    description: "Contributed to real-world software development projects; gained industry exposure in deployment workflows.",
    tags: ["Software Development", "Deployment Workflows", "Industry Exposure"]
  },
  {
    role: "Data Science Intern",
    company: "Sabudh Foundation",
    duration: "6 Months (Part-time)",
    description: "Applied ML and data analysis using Python (pandas, scikit-learn) on real-world datasets.",
    tags: ["Machine Learning", "Python", "Data Analysis", "Pandas"]
  }
];

export function Experience() {
  return (
    <section id="experience" className="relative py-32 px-6 md:px-12">
      <div className="max-w-[1400px] mx-auto">
        <div className="mb-12">
          <div className="tag">FIELD OPERATIONS / 003</div>
          <h2 className="mt-3 text-[clamp(2.5rem,7vw,6rem)] font-display leading-[0.9] tracking-tighter">
            Real-world <em className="not-italic text-[var(--gold)]">deployments</em>.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          {EXPERIENCES.map((exp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ delay: 0.1 * i, duration: 0.6 }}
              className="glass rounded-3xl p-8 relative overflow-hidden group min-h-[300px] flex flex-col justify-between"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[var(--gold)]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              
              <div>
                <div className="flex justify-between items-start mb-6">
                  <div className="tag text-[var(--gold)]">{exp.duration}</div>
                </div>
                
                <h3 className="text-3xl font-display leading-tight tracking-tight">{exp.role}</h3>
                <h4 className="mt-2 text-sm font-mono text-white/50 uppercase tracking-widest">{exp.company}</h4>
                <p className="mt-6 text-white/70 leading-relaxed text-sm">
                  {exp.description}
                </p>
              </div>

              <div className="mt-8 flex flex-wrap gap-2">
                {exp.tags.map(t => (
                  <span key={t} className="hairline rounded-md px-2 py-1 font-mono text-[10px] text-white/60">{t}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
