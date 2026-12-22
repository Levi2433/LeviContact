import { useEffect, useRef } from "react";

export default function Background() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mouse = { x: -999, y: -999 };
    let dots = [];
    let frame;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      const count = Math.min(90, Math.floor((canvas.width * canvas.height) / 16000));
      dots = Array.from({ length: count }, () => ({
        x: Math.random() * canvas.width, y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.4, vy: (Math.random() - 0.5) * 0.4,
      }));
    };

    const line = (a, b, max) => {
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      if (d > max) return;
      ctx.globalAlpha = (1 - d / max) * 0.35;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
    };

    const draw = () => {
      const color = document.documentElement.classList.contains("dark") ? "#fff" : "#000";
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = ctx.strokeStyle = color;
      dots.forEach((p, i) => {
        if (!still) {
          p.x = (p.x + p.vx + canvas.width) % canvas.width;
          p.y = (p.y + p.vy + canvas.height) % canvas.height;
        }
        ctx.globalAlpha = 0.5;
        ctx.fillRect(p.x, p.y, 2, 2);
        for (let j = i + 1; j < dots.length; j++) line(p, dots[j], 120);
        line(p, mouse, 190);
      });
      frame = requestAnimationFrame(draw);
    };

    const move = (e) => { mouse.x = e.clientX; mouse.y = e.clientY; };
    resize();
    draw();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", move);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", move);
    };
  }, []);

  return <canvas ref={ref} className="bg-canvas" aria-hidden="true" />;
}