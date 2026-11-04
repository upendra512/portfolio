import { useEffect, useRef } from "react";

const N = 40;
const PAPER = "245,244,240";
const SIGNAL = "255,59,66";

export default function PixelCanvas({ apiRef, className = "" }) {
  const canvasRef = useRef(null);
  const animRef = useRef(0);
  const stateRef = useRef("idle");
  const cbRef = useRef(() => {});
  const assembleRef = useRef(null);

  useEffect(() => {
    let cancelled = false;

    const init = () => {
      if (cancelled) return;
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      const size = canvas.width;
      const cell = size / N;

      const off = document.createElement("canvas");
      off.width = off.height = N;
      const octx = off.getContext("2d");
      octx.fillStyle = "#fff";
      octx.font = `800 ${N * 0.6}px Manrope, sans-serif`;
      octx.textAlign = "center";
      octx.textBaseline = "middle";
      octx.fillText("US", N / 2, N / 2 + N * 0.03);
      const data = octx.getImageData(0, 0, N, N).data;

      const targets = [];
      for (let y = 0; y < N; y++)
        for (let x = 0; x < N; x++)
          if (data[(y * N + x) * 4 + 3] > 128) targets.push({ x, y });

      const parts = targets.map((t) => {
        const signal = Math.random() < 0.07;
        return {
          ...t,
          sx: Math.random(),
          sy: Math.random(),
          d: Math.random() * 0.5 + 0.1,
          c: signal ? SIGNAL : PAPER,
          signal,
          ph: Math.random() * Math.PI * 2,
          spd: 0.35 + Math.random() * 0.55,
          amp: 0.22 + Math.random() * 0.28,
        };
      });

      const mouse = { x: N / 2, y: N / 2, inside: false };
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      const drawFinal = (ts = 0) => {
        ctx.clearRect(0, 0, size, size);
        const t = ts / 1000;
        parts.forEach((p) => {
          const pulse = 0.82 + Math.sin(t * 1.6 + p.ph) * 0.14;
          const glow = p.signal ? 0.9 + Math.sin(t * 2.4 + p.ph) * 0.1 : pulse;
          const ox = Math.sin(t * 0.9 + p.ph) * 0.08 * cell;
          const oy = Math.cos(t * 0.7 + p.ph) * 0.08 * cell;
          ctx.fillStyle = `rgba(${p.c},${glow.toFixed(3)})`;
          ctx.fillRect(p.x * cell + ox, p.y * cell + oy, cell * 0.9, cell * 0.9);
        });
      };

      const drawIdle = (ts) => {
        const t = ts / 1000;
        ctx.clearRect(0, 0, size, size);

        const pos = parts.map((p) => {
          let gx = p.sx * N + Math.sin(t * p.spd + p.ph) * p.amp;
          let gy = p.sy * N + Math.cos(t * p.spd * 0.85 + p.ph * 1.1) * p.amp;
          if (mouse.inside) {
            const dx = gx - mouse.x;
            const dy = gy - mouse.y;
            const dist = Math.hypot(dx, dy) + 0.001;
            const pull = Math.max(0, 1 - dist / 9);
            gx += (dx / dist) * pull * 1.4;
            gy += (dy / dist) * pull * 1.4;
          }
          return { p, gx, gy };
        });

        ctx.lineWidth = 0.7;
        for (let i = 0; i < pos.length; i++) {
          for (let j = i + 1; j < pos.length; j++) {
            const dx = pos[i].gx - pos[j].gx;
            const dy = pos[i].gy - pos[j].gy;
            const dist = Math.hypot(dx, dy);
            if (dist > 3.1) continue;
            const a = (1 - dist / 3.1) * 0.09;
            const signalLink = pos[i].p.signal || pos[j].p.signal;
            ctx.strokeStyle = signalLink
              ? `rgba(${SIGNAL},${(a * 1.6).toFixed(3)})`
              : `rgba(${PAPER},${a.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo((pos[i].gx + 0.5) * cell, (pos[i].gy + 0.5) * cell);
            ctx.lineTo((pos[j].gx + 0.5) * cell, (pos[j].gy + 0.5) * cell);
            ctx.stroke();
          }
        }

        pos.forEach(({ p, gx, gy }) => {
          const flicker = 0.22 + (Math.sin(t * 2.1 + p.ph) * 0.5 + 0.5) * 0.28;
          const spark = p.signal ? 0.45 + (Math.sin(t * 3.4 + p.ph) * 0.5 + 0.5) * 0.5 : flicker;
          const sz = (p.signal ? 0.46 : 0.36) + Math.sin(t * p.spd + p.ph) * 0.06;
          ctx.fillStyle = `rgba(${p.c},${spark.toFixed(3)})`;
          ctx.fillRect(
            (gx + 0.5) * cell - cell * sz * 0.5,
            (gy + 0.5) * cell - cell * sz * 0.5,
            cell * sz,
            cell * sz
          );
        });
      };

      const loop = (ts) => {
        if (stateRef.current === "idle") drawIdle(ts);
        else if (stateRef.current === "assembled") drawFinal(ts);
        if (stateRef.current === "idle" || stateRef.current === "assembled") {
          animRef.current = requestAnimationFrame(loop);
        }
      };

      const assemble = () => {
        if (stateRef.current !== "idle") return;
        stateRef.current = "assembling";
        cancelAnimationFrame(animRef.current);
        if (reduced) {
          drawFinal(0);
          stateRef.current = "assembled";
          cbRef.current();
          return;
        }
        const T = 1400;
        let start;
        const tick = (ts) => {
          if (!start) start = ts;
          const elapsed = ts - start;
          ctx.clearRect(0, 0, size, size);
          let done = true;
          parts.forEach((p) => {
            const k = Math.min(Math.max((elapsed / T - p.d) / 0.5, 0), 1);
            if (k < 1) done = false;
            const e = 1 - Math.pow(1 - k, 3);
            const driftX = Math.sin((ts / 1000) * p.spd + p.ph) * p.amp * (1 - e);
            const driftY = Math.cos((ts / 1000) * p.spd * 0.85 + p.ph) * p.amp * (1 - e);
            const fromX = p.sx * N + driftX;
            const fromY = p.sy * N + driftY;
            const cx = (fromX + (p.x - fromX) * e + 0.5) * cell;
            const cy = (fromY + (p.y - fromY) * e + 0.5) * cell;
            ctx.fillStyle = `rgba(${p.c},${(0.35 + e * 0.6).toFixed(3)})`;
            const sz = cell * (0.36 + e * 0.54);
            ctx.fillRect(cx - sz / 2, cy - sz / 2, sz, sz);
          });
          if (!done) animRef.current = requestAnimationFrame(tick);
          else {
            stateRef.current = "assembled";
            cbRef.current();
            animRef.current = requestAnimationFrame(loop);
          }
        };
        animRef.current = requestAnimationFrame(tick);
      };

      const onMove = (e) => {
        const r = canvas.getBoundingClientRect();
        mouse.x = ((e.clientX - r.left) / r.width) * N;
        mouse.y = ((e.clientY - r.top) / r.height) * N;
        mouse.inside = true;
      };
      const onLeave = () => {
        mouse.inside = false;
      };
      const onVis = () => {
        cancelAnimationFrame(animRef.current);
        if (!document.hidden && !reduced && stateRef.current !== "assembling") {
          animRef.current = requestAnimationFrame(loop);
        }
      };

      if (reduced) {
        drawFinal(0);
        stateRef.current = "assembled";
      } else {
        canvas.addEventListener("click", assemble);
        canvas.addEventListener("mousemove", onMove, { passive: true });
        canvas.addEventListener("mouseleave", onLeave);
        document.addEventListener("visibilitychange", onVis);
        animRef.current = requestAnimationFrame(loop);
      }
      assembleRef.current = assemble;
      if (apiRef) apiRef.current = assemble;

      canvas._cleanup = () => {
        canvas.removeEventListener("click", assemble);
        canvas.removeEventListener("mousemove", onMove);
        canvas.removeEventListener("mouseleave", onLeave);
        document.removeEventListener("visibilitychange", onVis);
      };
    };

    if (document.fonts && document.fonts.ready) document.fonts.ready.then(init);
    else init();

    return () => {
      cancelled = true;
      cancelAnimationFrame(animRef.current);
      if (canvasRef.current?._cleanup) canvasRef.current._cleanup();
    };
  }, [apiRef]);

  useEffect(() => {
    cbRef.current = () => {};
  }, []);

  return (
    <canvas
      ref={canvasRef}
      width={440}
      height={440}
      data-testid="hero-pixel-canvas"
      role="img"
      aria-label="Fragmented pixel monogram that assembles when clicked"
      className={className}
    />
  );
}
