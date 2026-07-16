import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const LINES = [
  "Initializing Neural Core",
  "Loading Security Modules",
  "Decrypting Identity",
  "Authenticating Visitor",
  "Launching Command Center",
];

export function Boot({ onDone }: { onDone: () => void }) {
  const [i, setI] = useState(0);
  const [granted, setGranted] = useState(false);
  useEffect(() => {
    if (i < LINES.length) {
      const t = setTimeout(() => setI(i + 1), 420);
      return () => clearTimeout(t);
    }
    const t1 = setTimeout(() => setGranted(true), 350);
    const t2 = setTimeout(() => onDone(), 1350);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [i, onDone]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.15, filter: "blur(20px)" }}
      transition={{ duration: 0.9, ease: [0.7, 0, 0.3, 1] }}
      className="fixed inset-0 z-[200] flex items-center justify-center bg-[var(--obsidian)]"
    >
      <div className="absolute inset-0 grid-bg opacity-30" />
      <div className="absolute inset-0 pointer-events-none" style={{
        background: "radial-gradient(600px 400px at 50% 50%, color-mix(in oklab, var(--emerald-x) 20%, transparent), transparent 70%)"
      }} />
      <div className="relative w-[min(560px,90vw)] font-mono text-[13px]">
        <div className="flex items-center justify-between mb-6">
          <span className="tag">RGVN-OS · v2027.1</span>
          <span className="tag flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--emerald-x)] node-pulse" />
            SECURE CHANNEL
          </span>
        </div>
        <div className="space-y-2">
          {LINES.map((l, idx) => (
            <div key={l} className="flex items-center gap-3">
              <span className={`w-4 ${idx < i ? "text-[var(--emerald-x)]" : "text-white/30"}`}>{idx < i ? "✓" : idx === i ? "▸" : "·"}</span>
              <span className={idx < i ? "text-white/90" : idx === i ? "text-white caret" : "text-white/30"}>{l}</span>
              {idx < i && (
                <span className="ml-auto text-white/40">OK</span>
              )}
            </div>
          ))}
        </div>
        <AnimatePresence>
          {granted && (
            <motion.div
              initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
              className="mt-8 border-t border-white/10 pt-6 text-center"
            >
              <div className="tag text-[var(--emerald-x)]">ACCESS GRANTED</div>
              <div className="mt-2 text-2xl font-display tracking-tight">Welcome, Operator.</div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
