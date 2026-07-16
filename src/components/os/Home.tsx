import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import profileImg from "../../profile.png";
import resumePdf from "../../RAGAVAN_RESUME_FINAL (2).pdf";
import { Download, Github, Linkedin, Mail, Phone } from "lucide-react";

function Clock() {
  const [t, setT] = useState(() => new Date());
  useEffect(() => { const i = setInterval(() => setT(new Date()), 1000); return () => clearInterval(i); }, []);
  return <span className="font-mono">{t.toLocaleTimeString()}</span>;
}

export function HomeSection() {
  return (
    <section id="home" className="relative min-h-screen pt-32 pb-24 px-6 md:px-12">
      <div className="max-w-[1400px] mx-auto grid grid-cols-12 gap-4 md:gap-6">
        {/* Detected banner */}
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="col-span-12 flex items-center justify-between tag">
          <span className="text-[var(--emerald-x)]">◉ SYSTEM ONLINE</span>
          <Clock />
        </motion.div>

        {/* Main identity panel */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="col-span-12 md:col-span-8 glass rounded-3xl p-8 md:p-12 conic-border scanline relative overflow-hidden">
          
          <div className="flex flex-col-reverse lg:flex-row items-center lg:items-start justify-between gap-10">
            {/* Text Content */}
            <div className="flex-1 w-full relative z-10">
              <div className="flex items-center justify-between lg:justify-start lg:gap-6">
                <span className="tag">SOFTWARE ENGINEER</span>
                <span className="tag text-[var(--emerald-x)]">AVAILABLE FOR WORK</span>
              </div>
              <h1 className="mt-6 text-[clamp(1.8rem,9vw,6.5rem)] leading-[0.85] font-display font-medium tracking-tighter whitespace-nowrap flex items-center">
                {"Ragavan S".split("").map((char, index) => (
                  <motion.span
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 + index * 0.05, duration: 0.5, type: "spring" }}
                    className="inline-block hover:text-[var(--gold)] transition-colors duration-300 cursor-default"
                  >
                    {char === " " ? "\u00A0" : char}
                  </motion.span>
                ))}
                <motion.span 
                  initial={{ opacity: 0, scale: 0 }} 
                  animate={{ opacity: 1, scale: 1 }} 
                  transition={{ delay: 0.8, type: "spring", bounce: 0.5 }}
                  className="inline-block text-[var(--emerald-x)] animate-pulse"
                >
                  .
                </motion.span>
              </h1>
              <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3 font-mono text-xs md:text-sm text-white/80 uppercase tracking-widest">
                <span className="bg-white/5 px-3 py-1 rounded-full border border-white/10">Cyber Security</span>
                <span className="bg-white/5 px-3 py-1 rounded-full border border-white/10">Networking</span>
                <span className="bg-white/5 px-3 py-1 rounded-full border border-white/10">OS Internals</span>
                <span className="bg-white/5 px-3 py-1 rounded-full border border-white/10">Java Dev</span>
              </div>
              <p className="mt-8 max-w-xl text-lg md:text-xl text-white/70 leading-relaxed font-light">
                Passionate Software Engineer based in <span className="text-white font-medium drop-shadow-[0_0_8px_rgba(255,255,255,0.5)]">Erode, India</span>. Specializing in building scalable, secure, and modern digital applications.
              </p>
              
              {/* Contact & Social Links */}
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a href={resumePdf} download="Ragavan_Resume.pdf" className="px-5 py-2.5 rounded-full bg-[var(--emerald-x)] text-black font-bold text-sm tracking-wide hover:scale-105 transition-transform flex items-center gap-2">
                  <Download size={16} /> Resume
                </a>
                <a href="https://github.com/Ragavan-coder" target="_blank" rel="noreferrer" className="p-2.5 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-colors group">
                  <Github size={18} className="text-white/70 group-hover:text-white" />
                </a>
                <a href="https://www.linkedin.com/in/ragavan5" target="_blank" rel="noreferrer" className="p-2.5 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-colors group">
                  <Linkedin size={18} className="text-white/70 group-hover:text-[#0A66C2]" />
                </a>
                <a href="mailto:ragavan.connect@gmail.com" className="px-4 py-2.5 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-colors group flex items-center gap-2">
                  <Mail size={16} className="text-white/70 group-hover:text-white" />
                  <span className="text-xs font-mono text-white/70 group-hover:text-white hidden xl:block">ragavan.connect@gmail.com</span>
                </a>
                <a href="tel:8072114306" className="px-4 py-2.5 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-colors group flex items-center gap-2">
                  <Phone size={16} className="text-white/70 group-hover:text-white" />
                  <span className="text-xs font-mono text-white/70 group-hover:text-white hidden xl:block">8072114306</span>
                </a>
              </div>
            </div>

            {/* Profile Image - Creative Build */}
            <div className="relative group shrink-0 w-56 h-56 md:w-72 md:h-72 lg:w-80 lg:h-80 [perspective:1000px]">
              {/* Outer Glow */}
              <div className="absolute inset-0 bg-gradient-to-tr from-[var(--emerald-x)] via-[var(--gold)] to-purple-600 rounded-full md:rounded-3xl blur-[40px] opacity-20 group-hover:opacity-50 transition-opacity duration-700 ease-in-out"></div>
              
              {/* Rotating Border Frame */}
              <div className="absolute -inset-1 bg-gradient-to-tr from-[var(--emerald-x)] to-transparent rounded-full md:rounded-[2rem] opacity-50 group-hover:rotate-180 transition-transform duration-1000 ease-out z-0"></div>
              <div className="absolute -inset-1 bg-gradient-to-bl from-[var(--gold)] to-transparent rounded-full md:rounded-[2rem] opacity-50 group-hover:-rotate-180 transition-transform duration-1000 ease-out z-0"></div>

              {/* Image Container */}
              <div className="relative h-full w-full rounded-full md:rounded-3xl overflow-hidden glass border border-white/20 z-10 transform-gpu group-hover:scale-[1.02] group-hover:-translate-y-2 transition-all duration-500 shadow-[0_0_40px_rgba(0,0,0,0.5)] bg-[#0a0a0a]">
                <img 
                  src={profileImg} 
                  alt="Ragavan S - Profile" 
                  className="w-full h-full object-cover scale-[1.10] -translate-y-4 opacity-90 group-hover:opacity-100 group-hover:scale-[1.15] transition-all duration-700 mix-blend-normal"
                />
                
                {/* Tech Overlays */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80"></div>
                <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPgo8cmVjdCB3aWR0aD0iNCIgaGVpZ2h0PSI0IiBmaWxsPSIjZmZmIiBmaWxsLW9wYWNpdHk9IjAuMDUiLz4KPC9zdmc+')] opacity-30 mix-blend-overlay"></div>
                
                {/* Info HUD */}
                <div className="absolute bottom-0 left-0 right-0 p-5 md:p-6 transform translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
                  <div className="flex items-center justify-between font-mono text-xs text-white">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-[var(--emerald-x)] shadow-[0_0_10px_var(--emerald-x)] animate-pulse"></span>
                      <span className="tracking-widest font-bold">VERIFIED</span>
                    </div>
                    <span className="text-white/50">PRO</span>
                  </div>
                  <div className="h-[1px] w-full bg-gradient-to-r from-[var(--emerald-x)] to-transparent mt-3 opacity-50"></div>
                </div>

                {/* Corner Accents */}
                <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-[var(--emerald-x)] opacity-50 m-4 rounded-tl-lg hidden md:block"></div>
                <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-[var(--gold)] opacity-50 m-4 rounded-br-lg hidden md:block"></div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Mission */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
          className="col-span-12 md:col-span-4 glass rounded-3xl p-6 flex flex-col justify-between min-h-[280px]">
          <div>
            <div className="tag">PROFESSIONAL SUMMARY</div>
            <p className="mt-3 text-base leading-relaxed font-display text-white/90">
              A dedicated Cybersecurity and Software Engineering professional with a strong foundation in networking, operating system internals, and secure application development. I specialize in designing highly resilient systems that bridge the gap between robust backend architecture and top-tier security protocols. Passionate about threat analysis, network defense, and delivering <span className="text-[var(--gold)]">high-impact solutions</span> that outlast the threats of tomorrow.
            </p>
          </div>
          <div className="mt-6 grid grid-cols-3 gap-2">
            {["CYBER SEC", "NETWORK", "OS", "JAVA", "CLOUD", "LINUX"].map(t => (
              <div key={t} className="hairline rounded-lg py-2 text-center font-mono text-[10px] tracking-widest text-white/70">{t}</div>
            ))}
          </div>
        </motion.div>

        {/* Focus */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
          className="col-span-6 md:col-span-3 glass rounded-2xl p-5">
          <div className="tag">CORE SKILLS</div>
          <div className="mt-4 space-y-2 font-display">
            {[
              ["Cyber Security", 95],
              ["Web Development", 92],
              ["Networking", 90],
              ["Operating Systems", 88],
              ["Java Development", 85],
              ["AWS", 82],
              ["App Development", 80],
            ].map(([l, v]) => (
              <div key={l as string} className="flex items-center justify-between">
                <span className="text-sm">{l}</span>
                <span className="font-mono text-[10px] text-[var(--emerald-x)]">{v}%</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Vitals */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
          className="col-span-6 md:col-span-3 glass rounded-2xl p-5">
          <div className="tag">QUICK FACTS</div>
          <div className="mt-4 grid grid-cols-2 gap-3 text-center">
            <Vital label="Education" value="B.E CSE (Cyber Security)" />
            <Vital label="Grad" value="2027" />
            <Vital label="Projects" value="10+" />
            <Vital label="Clients" value="03" />
          </div>
        </motion.div>

        {/* Coordinates + ticker */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.55 }}
          className="col-span-12 md:col-span-6 glass rounded-2xl p-5 overflow-hidden">
          <div className="tag flex items-center justify-between">
            <span>RECENT ACTIVITY</span>
            <span className="text-[var(--copper)]">◈ LIVE</span>
          </div>
          <div className="mt-4 overflow-hidden">
            <div className="marquee font-mono text-sm text-white/50 whitespace-nowrap">
              {Array.from({ length: 2 }).map((_, i) => (
                <span key={i} className="flex gap-12">
                  <span>◇ Launched Full-Stack SaaS Application</span>
                  <span>◇ Optimized React rendering by 40%</span>
                  <span>◇ Deployed scalable backend architecture</span>
                  <span>◇ Integrated real-time WebSocket communication</span>
                  <span>◇ Contributed to open-source UI libraries</span>
                  <span>◇ Automated CI/CD pipelines</span>
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Vital({ label, value }: { label: string; value: string }) {
  const isLong = value.length > 10;
  return (
    <div className="hairline rounded-xl py-3 flex flex-col items-center justify-center px-1">
      <div className={`font-display ${isLong ? 'text-[10px] sm:text-xs font-bold tracking-wider' : 'text-2xl'}`}>{value}</div>
      <div className="tag mt-1">{label}</div>
    </div>
  );
}
