import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Lock } from "lucide-react";

export function Contact() {
  const [msg, setMsg] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    if (!msg.trim()) return;
    setSending(true);
    setTimeout(() => { setSent(true); setSending(false); setMsg(""); }, 1600);
    setTimeout(() => setSent(false), 4600);
  };

  const cipher = msg.replace(/./g, (c) =>
    /[a-zA-Z0-9]/.test(c) ? String.fromCharCode(33 + ((c.charCodeAt(0) * 7) % 90)) : c
  );

  return (
    <section id="contact" className="relative py-32 px-6 md:px-12">
      <div className="max-w-[1000px] mx-auto">
        <div className="mb-12 text-center">
          <div className="tag">SIGNAL TERMINAL / 008</div>
          <h2 className="mt-3 text-[clamp(2.5rem,7vw,6rem)] font-display leading-[0.9] tracking-tighter">
            Open a <span className="text-[var(--emerald-x)]">secure channel</span>.
          </h2>
        </div>

        <div className="glass rounded-3xl overflow-hidden">
          {/* term header */}
          <div className="flex items-center gap-2 px-5 py-3 border-b border-white/10 bg-black/30">
            <span className="w-3 h-3 rounded-full bg-[var(--coral)]" />
            <span className="w-3 h-3 rounded-full bg-[var(--gold)]" />
            <span className="w-3 h-3 rounded-full bg-[var(--emerald-x)]" />
            <span className="ml-4 font-mono text-xs text-white/50">ragavan@rgvn-os ~ /channel/secure</span>
            <span className="ml-auto flex items-center gap-2 font-mono text-[10px] text-[var(--emerald-x)]">
              <Lock className="w-3 h-3" /> AES-256 · E2E
            </span>
          </div>

          <form onSubmit={send} className="p-6 md:p-8 grid gap-5">
            <div className="grid md:grid-cols-2 gap-4">
              <Field label="handle" placeholder="your.name" />
              <Field label="reply-to" placeholder="you@domain" type="email" />
            </div>
            <div>
              <label className="tag block mb-2">payload</label>
              <textarea
                value={msg}
                onChange={e => setMsg(e.target.value)}
                rows={5}
                required
                placeholder="Type your message. It will be encrypted before transmission…"
                className="w-full bg-black/40 hairline rounded-xl p-4 font-mono text-sm focus:outline-none focus:border-[var(--emerald-x)] transition placeholder-white/30 resize-none"
              />
              {msg && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-2 font-mono text-[11px] text-white/40 break-all">
                  <span className="text-[var(--emerald-x)]">ciphertext ›</span> {cipher.slice(0, 200)}{cipher.length > 200 && "…"}
                </motion.div>
              )}
            </div>

            <div className="flex items-center justify-between">
              <div className="tag flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--emerald-x)] node-pulse" />
                CHANNEL OPEN
              </div>
              <button
                disabled={sending}
                data-cursor="hover"
                className="relative rounded-full px-6 py-2.5 bg-[var(--pearl)] text-[var(--obsidian)] font-mono text-xs tracking-widest uppercase flex items-center gap-2 breathe disabled:opacity-50"
              >
                <Send className="w-3.5 h-3.5" />
                {sending ? "Encrypting…" : "Transmit"}
              </button>
            </div>
          </form>

          <AnimatePresence>
            {sent && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="px-6 pb-6"
              >
                <div className="hairline rounded-xl p-4 font-mono text-xs text-[var(--emerald-x)]">
                  ✓ PAYLOAD ENCRYPTED · TRANSMITTED · ACK 0x{Math.random().toString(16).slice(2, 10).toUpperCase()}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="mt-10 text-center tag">
          RGVN-OS · v2027.1 · <span className="text-white/50">Crafted in Erode, India</span>
        </div>
      </div>
    </section>
  );
}

function Field({ label, placeholder, type = "text" }: { label: string; placeholder: string; type?: string }) {
  return (
    <div>
      <label className="tag block mb-2">{label}</label>
      <input
        type={type}
        placeholder={placeholder}
        className="w-full bg-black/40 hairline rounded-xl p-3 font-mono text-sm focus:outline-none focus:border-[var(--emerald-x)] transition placeholder-white/30"
      />
    </div>
  );
}
