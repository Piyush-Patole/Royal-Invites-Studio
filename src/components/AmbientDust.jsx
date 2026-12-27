import React, { useEffect, useRef } from "react";

export default function AmbientDust() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = canvas.getContext("2d");
    let w = 0;
    let h = 0;
    let raf = 0;

    const resize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize, { passive: true });

    const motes = Array.from({ length: 24 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.9 + Math.random() * 1.9,
      vy: 0.00018 + Math.random() * 0.00032,
      a: Math.random() * 6.28,
      o: 0.22 + Math.random() * 0.55,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (const m of motes) {
        m.y -= m.vy;
        m.a += 0.012;
        if (m.y < -0.02) {
          m.y = 1.02;
          m.x = Math.random();
        }
        const px = m.x * w + Math.sin(m.a) * 14;
        const py = m.y * h;
        ctx.fillStyle = `rgba(255,216,148,${m.o * (0.65 + 0.35 * Math.sin(m.a * 1.5))})`;
        ctx.beginPath();
        ctx.arc(px, py, m.r, 0, 6.283);
        ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas id="dust" ref={ref} aria-hidden="true" />;
}
