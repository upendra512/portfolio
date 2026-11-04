import { useEffect, useRef } from "react";

export default function Background3D() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let w;
    let h;
    let raf = 0;
    let t = 0.6;
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    const COUNT = window.innerWidth < 640 ? 650 : 1250;
    const P = [];
    for (let i = 0; i < COUNT; i++) {
      P.push({
        x: Math.random() * 2 - 1,
        y: Math.random() * 2 - 1,
        z: Math.random() * 2 - 1,
        s: Math.random() < 0.06,
        o: Math.random() * Math.PI * 2,
      });
    }

    const resize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
      if (reduced) draw();
    };
    const onMove = (e) => {
      mouse.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const draw = () => {
      t += 0.0022;
      mouse.x += (mouse.tx - mouse.x) * 0.04;
      mouse.y += (mouse.ty - mouse.y) * 0.04;
      ctx.clearRect(0, 0, w, h);
      const cx = w / 2;
      const cy = h / 2;
      const scale = Math.min(w, h) * 0.78;
      const cosY = Math.cos(t + mouse.x * 0.35);
      const sinY = Math.sin(t + mouse.x * 0.35);
      const cosX = Math.cos(mouse.y * 0.25);
      const sinX = Math.sin(mouse.y * 0.25);

      for (const p of P) {
        const y = p.y + Math.sin(t * 3 + p.o) * 0.02;
        const x1 = p.x * cosY - p.z * sinY;
        const z1 = p.x * sinY + p.z * cosY;
        const y1 = y * cosX - z1 * sinX;
        const z2 = y * sinX + z1 * cosX;
        const persp = 2.2 / (2.2 + z2);
        const sx = cx + x1 * scale * persp;
        const sy = cy + y1 * scale * persp;
        if (sx < -20 || sx > w + 20 || sy < -20 || sy > h + 20) continue;
        const depth = (persp - 0.45) / 0.46;
        const size = depth * (p.s ? 2.6 : 1.6) + 0.2;
        ctx.fillStyle = p.s
          ? `rgba(255,59,66,${(0.08 + depth * 0.45).toFixed(3)})`
          : `rgba(216,216,216,${(0.05 + depth * 0.26).toFixed(3)})`;
        ctx.fillRect(sx - size / 2, sy - size / 2, size, size);
      }
      if (!reduced) raf = requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMove, { passive: true });

    const onVis = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden && !reduced) raf = requestAnimationFrame(draw);
    };
    document.addEventListener("visibilitychange", onVis);

    draw();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      data-testid="background-3d"
      className="fixed inset-0 z-0 pointer-events-none"
    />
  );
}
