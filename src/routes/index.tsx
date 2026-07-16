import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import Lenis from "lenis";

import { Boot } from "@/components/os/Boot";
import { Cursor } from "@/components/os/Cursor";
import { Background } from "@/components/os/Background";
import { Nav } from "@/components/os/Nav";
import { HomeSection } from "@/components/os/Home";
import { About } from "@/components/os/About";
import { Skills } from "@/components/os/Skills";
import { Experience } from "@/components/os/Experience";
import { Projects } from "@/components/os/Projects";
import { Education } from "@/components/os/Education";
import { Certs } from "@/components/os/Certs";
import { Achievements } from "@/components/os/Achievements";
import { Contact } from "@/components/os/Contact";

export const Route = createFileRoute("/")({ component: Index });

function Index() {
  const [booted, setBooted] = useState(false);

  useEffect(() => {
    if (!booted) return;
    const lenis = new Lenis({ lerp: 0.08, smoothWheel: true });
    let raf = 0;
    const tick = (t: number) => { lenis.raf(t); raf = requestAnimationFrame(tick); };
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); lenis.destroy(); };
  }, [booted]);

  return (
    <div className="relative noise">
      <Background />
      <Cursor />

      <AnimatePresence>
        {!booted && <Boot key="boot" onDone={() => setBooted(true)} />}
      </AnimatePresence>

      {booted && (
        <>
          <Nav />
          <main>
            <HomeSection />
            <About />
            <Skills />
            <Experience />
            <Projects />
            <Education />
            <Certs />
            <Achievements />
            <Contact />
          </main>
        </>
      )}
    </div>
  );
}
