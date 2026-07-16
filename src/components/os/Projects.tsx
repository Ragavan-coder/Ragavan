import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Lock, Unlock, X, ExternalLink, Github } from "lucide-react";

type Project = {
  id: string;
  code: string;
  name: string;
  tagline: string;
  color: string;
  glyph: string;
  mission: string;
  problem: string;
  solution: string;
  architecture: string[];
  stack: string[];
};

const PROJECTS: Project[] = [
  {
    id: "hsm",
    code: "SEC-01",
    name: "HSM Implementation",
    tagline: "Software-based cryptographic key management",
    color: "var(--coral)",
    glyph: "◈",
    mission: "Design and build a software-based HSM to securely generate, store, and manage cryptographic keys.",
    problem: "Cryptographic keys are vulnerable to theft and tampering if stored insecurely in standard memory or storage.",
    solution: "Implemented AES-256 encryption, RSA key pair generation, and HMAC-based authentication for tamper-resistant storage.",
    architecture: ["Key Generation Engine", "AES/RSA Encryption Core", "HMAC Authentication", "Secure Storage Enclave"],
    stack: ["Software HSM", "AES-256", "RSA", "HMAC"],
  },
  {
    id: "vaccineri",
    code: "SEC-02",
    name: "Vaccine Traceability",
    tagline: "Blockchain-Based Supply Chain",
    color: "var(--emerald-x)",
    glyph: "❖",
    mission: "Track vaccine batches from manufacture to patient on Ethereum, ensuring supply chain integrity.",
    problem: "Counterfeit vaccines and tampered records threaten public health and trust in the supply chain.",
    solution: "Smart contracts enforce immutable audit trails. Integrated IPFS for off-chain document storage with on-chain hash verification.",
    architecture: ["Ethereum Smart Contracts", "State Transition Logic", "IPFS Storage Layer", "Hash Verification"],
    stack: ["Ethereum", "Solidity", "IPFS", "Blockchain"],
  },
  {
    id: "pentest",
    code: "SEC-03",
    name: "Pen-Testing Tool",
    tagline: "Automated vulnerability exploitation",
    color: "var(--gold)",
    glyph: "◇",
    mission: "Automate vulnerability identification and exploitation for controlled security assessments.",
    problem: "Manual penetration testing is time-consuming and prone to missing critical, hidden vulnerabilities.",
    solution: "Developed an automated framework leveraging Metasploit and Python to streamline the identification and exploitation process.",
    architecture: ["Vulnerability Scanner", "Exploit Orchestrator", "Metasploit Integration", "Reporting Engine"],
    stack: ["Python", "Kali Linux", "Metasploit", "Security"],
  },
  {
    id: "network",
    code: "SEC-04",
    name: "Network Analysis",
    tagline: "Real-time packet capture & monitoring",
    color: "#3b82f6",
    glyph: "⟡",
    mission: "Monitor and evaluate real-time network traffic and packet performance across multiple protocols.",
    problem: "Identifying network anomalies and bottlenecks requires granular, real-time visibility into packets.",
    solution: "Built a Python-based capture tool utilizing Scapy and Wireshark capabilities to parse and analyze live traffic.",
    architecture: ["Packet Sniffer", "Protocol Analyzer", "Performance Evaluator", "Traffic Monitor"],
    stack: ["Python", "Wireshark", "Scapy", "Networking"],
  },
  {
    id: "deepfake",
    code: "SEC-05",
    name: "Deepfake Detection",
    tagline: "ML-based manipulated media classifier",
    color: "#a855f7",
    glyph: "⎔",
    mission: "Detect manipulated media with reliable accuracy using machine learning.",
    problem: "The rise of deepfakes poses a significant threat to digital identity and information integrity.",
    solution: "Developed an ML classifier using CNN feature extraction via TensorFlow and OpenCV to accurately flag deepfakes.",
    architecture: ["OpenCV Frame Extractor", "CNN Feature Extraction", "TensorFlow Classifier", "Anomaly Detection"],
    stack: ["Python", "TensorFlow", "OpenCV", "Machine Learning"],
  }
];

export function Projects() {
  const [open, setOpen] = useState<Project | null>(null);

  return (
    <section id="projects" className="relative py-32 px-6 md:px-12">
      <div className="max-w-[1400px] mx-auto">
        <div className="mb-12 flex items-end justify-between flex-wrap gap-4">
          <div>
            <div className="tag">SECURITY INITIATIVES / 005</div>
            <h2 className="mt-3 text-[clamp(2.5rem,7vw,6rem)] font-display leading-[0.9] tracking-tighter">
              Five secured <em className="not-italic text-[var(--gold)]">modules</em>.
            </h2>
          </div>
          <div className="tag">CLEARANCE · GRANTED</div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          {PROJECTS.map((p, i) => (
            <VaultCard key={p.id} project={p} index={i} onOpen={() => setOpen(p)} />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {open && <VaultModal p={open} onClose={() => setOpen(null)} />}
      </AnimatePresence>
    </section>
  );
}

function VaultCard({ project, index, onOpen }: { project: Project; index: number; onOpen: () => void }) {
  return (
    <motion.button
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ delay: 0.08 * index, duration: 0.7 }}
      whileHover={{ y: -6 }}
      onClick={onOpen}
      data-cursor="hover"
      className="group relative text-left glass rounded-3xl p-6 min-h-[380px] flex flex-col justify-between overflow-hidden vault-door"
      style={{ ["--vc" as string]: project.color }}
    >
      <div className="absolute inset-0 opacity-40 pointer-events-none" style={{
        background: `radial-gradient(circle at 30% 20%, ${project.color}, transparent 55%)`
      }} />
      <div className="absolute -right-16 -top-16 w-56 h-56 rounded-full border border-white/10" />
      <div className="absolute -right-8 -top-8 w-40 h-40 rounded-full border border-white/10" />

      <div className="relative flex items-center justify-between">
        <span className="tag" style={{ color: project.color }}>{project.code}</span>
        <span className="hairline rounded-full px-2 py-1 flex items-center gap-1 tag">
          <Lock className="w-3 h-3 group-hover:hidden" />
          <Unlock className="w-3 h-3 hidden group-hover:block" />
          SEALED
        </span>
      </div>

      <div className="relative">
        <div className="text-6xl font-display" style={{ color: project.color }}>{project.glyph}</div>
        <h3 className="mt-4 text-3xl font-display leading-tight tracking-tight">{project.name}</h3>
        <p className="mt-2 text-sm text-white/60">{project.tagline}</p>
      </div>

      <div className="relative flex items-center justify-between mt-6">
        <div className="flex gap-1.5">
          {project.stack.slice(0, 3).map(s => (
            <span key={s} className="hairline rounded-md px-2 py-0.5 font-mono text-[10px] text-white/70">{s}</span>
          ))}
        </div>
        <span className="font-mono text-[11px] tracking-widest text-white/70 group-hover:text-white transition">OPEN →</span>
      </div>
    </motion.button>
  );
}

function VaultModal({ p, onClose }: { p: Project; onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 z-[150] flex items-center justify-center p-4 md:p-8 bg-black/80 backdrop-blur-md"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0, rotateX: 12 }}
        animate={{ scale: 1, opacity: 1, rotateX: 0 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
        onClick={e => e.stopPropagation()}
        className="relative w-full max-w-4xl max-h-[88vh] overflow-y-auto glass rounded-3xl p-8 md:p-12"
        style={{ ["--vc" as string]: p.color, boxShadow: `0 40px 120px -40px ${p.color}` }}
      >
        <div className="absolute inset-0 rounded-3xl pointer-events-none" style={{
          background: `radial-gradient(600px 300px at 100% 0%, color-mix(in oklab, ${p.color} 30%, transparent), transparent 60%)`
        }} />

        <div className="relative flex items-start justify-between mb-8">
          <div>
            <div className="tag" style={{ color: p.color }}>{p.code} · UNSEALED</div>
            <h3 className="mt-2 text-4xl md:text-6xl font-display tracking-tighter">{p.name}</h3>
            <p className="mt-2 text-white/60">{p.tagline}</p>
          </div>
          <button onClick={onClose} className="hairline rounded-full p-2 hover:bg-white/10"><X className="w-4 h-4" /></button>
        </div>

        <div className="relative grid grid-cols-1 md:grid-cols-2 gap-6">
          <Field label="Mission" value={p.mission} />
          <Field label="Problem" value={p.problem} />
          <Field label="Solution" value={p.solution} />
          <div>
            <div className="tag mb-3">Architecture</div>
            <ol className="space-y-2 font-mono text-sm">
              {p.architecture.map((a, i) => (
                <li key={a} className="flex gap-3">
                  <span className="text-white/40">{String(i + 1).padStart(2, "0")}</span>
                  <span className="text-white/80">{a}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="relative mt-8">
          <div className="tag mb-3">Tech Stack</div>
          <div className="flex flex-wrap gap-2">
            {p.stack.map(s => (
              <span key={s} className="hairline rounded-full px-3 py-1 font-mono text-xs" style={{ borderColor: `color-mix(in oklab, ${p.color} 50%, transparent)` }}>{s}</span>
            ))}
          </div>
        </div>

        <div className="relative mt-8 flex flex-wrap gap-3">
          <a href="#" data-cursor="hover" className="hairline rounded-full px-4 py-2 text-sm flex items-center gap-2 hover:bg-white/10"><Github className="w-4 h-4" /> Source</a>
          <a href="#" data-cursor="hover" className="rounded-full px-4 py-2 text-sm flex items-center gap-2 breathe" style={{ background: p.color, color: "var(--obsidian)" }}><ExternalLink className="w-4 h-4" /> Live demo</a>
        </div>
      </motion.div>
    </motion.div>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="tag mb-3">{label}</div>
      <p className="text-white/80 leading-relaxed">{value}</p>
    </div>
  );
}
