import { useEffect, useRef } from "react";

export function Background() {
  const c = useRef<HTMLCanvasElement>(null);
  const spot = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const canvas = c.current!;
    const ctx = canvas.getContext("2d")!;
    let w = 0, h = 0, raf = 0;
    const stars: { x:number;y:number;z:number;s:number }[] = [];
    const resize = () => {
      w = canvas.width = window.innerWidth * devicePixelRatio;
      h = canvas.height = window.innerHeight * devicePixelRatio;
      canvas.style.width = window.innerWidth + "px";
      canvas.style.height = window.innerHeight + "px";
      stars.length = 0;
      for (let i = 0; i < 140; i++) stars.push({
        x: Math.random()*w, y: Math.random()*h, z: Math.random()*1+0.2, s: Math.random()*1.4+0.3
      });
    };
    resize();
    window.addEventListener("resize", resize);
    let t = 0;
    const tick = () => {
      t += 0.005;
      ctx.clearRect(0,0,w,h);
      for (const p of stars) {
        p.y += p.z * 0.25;
        if (p.y > h) p.y = 0;
        const a = 0.35 + Math.sin(t*2 + p.x)*0.25;
        ctx.beginPath();
        ctx.fillStyle = `rgba(220,240,230,${a})`;
        ctx.arc(p.x, p.y, p.s, 0, Math.PI*2);
        ctx.fill();
      }
      raf = requestAnimationFrame(tick);
    };
    tick();
    const onMove = (e: MouseEvent) => {
      if (spot.current) {
        spot.current.style.background = `radial-gradient(600px 600px at ${e.clientX}px ${e.clientY}px, color-mix(in oklab, var(--emerald-x) 10%, transparent), transparent 60%)`;
      }
    };
    window.addEventListener("mousemove", onMove);
    return () => { window.removeEventListener("resize", resize); window.removeEventListener("mousemove", onMove); cancelAnimationFrame(raf); };
  }, []);
  return (
    <>
      <div className="aurora" />
      <div className="fixed inset-0 -z-10 grid-bg" />
      <canvas ref={c} className="fixed inset-0 -z-10 pointer-events-none" />
      <div ref={spot} className="fixed inset-0 -z-10 pointer-events-none transition-[background] duration-200" />
      <div className="fixed inset-0 -z-10 pointer-events-none" style={{
        background: "radial-gradient(ellipse at 50% 120%, transparent 30%, var(--obsidian) 80%)"
      }} />
    </>
  );
}
