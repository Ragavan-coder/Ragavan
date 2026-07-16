import { useEffect, useRef } from "react";

export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let mx = 0, my = 0, rx = 0, ry = 0;
    const move = (e: MouseEvent) => {
      mx = e.clientX; my = e.clientY;
      if (dot.current) { dot.current.style.transform = `translate(${mx}px, ${my}px) translate(-50%,-50%)`; }
      const t = e.target as HTMLElement;
      const isHover = !!t.closest("a,button,[data-cursor='hover']");
      ring.current?.classList.toggle("hover", isHover);
    };
    const raf = () => {
      rx += (mx - rx) * 0.18; ry += (my - ry) * 0.18;
      if (ring.current) ring.current.style.transform = `translate(${rx}px, ${ry}px) translate(-50%,-50%)`;
      requestAnimationFrame(raf);
    };
    window.addEventListener("mousemove", move);
    const id = requestAnimationFrame(raf);
    return () => { window.removeEventListener("mousemove", move); cancelAnimationFrame(id); };
  }, []);
  return (
    <>
      <div ref={ring} className="cur-ring" />
      <div ref={dot} className="cur-dot" />
    </>
  );
}
