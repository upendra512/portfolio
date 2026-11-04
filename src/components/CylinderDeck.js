import { useCallback, useEffect, useRef, useState } from "react";

export default function CylinderDeck({ items, renderCard, label }) {
  const [angle, setAngle] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const angleRef = useRef(0);
  const dragging = useRef(false);
  const startX = useRef(0);
  const startAngle = useRef(0);
  const step = 360 / items.length;

  const setRotation = useCallback((nextAngle) => {
    const normalized = ((nextAngle % 360) + 360) % 360;
    angleRef.current = normalized;
    setAngle(normalized);
    let closest = 0;
    let distance = 360;
    items.forEach((_, index) => {
      let diff = Math.abs(((index * step - normalized + 540) % 360) - 180);
      if (diff < distance) {
        distance = diff;
        closest = index;
      }
    });
    setActiveIndex(closest);
  }, [items, step]);

  useEffect(() => {
    let frame;
    let last = performance.now();
    const tick = (now) => {
      const delta = (now - last) / 1000;
      last = now;
      if (!isPaused && !dragging.current) setRotation(angleRef.current + delta * 20);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [isPaused, setRotation]);

  const onPointerDown = (event) => {
    dragging.current = true;
    startX.current = event.clientX;
    startAngle.current = angleRef.current;
    event.currentTarget.setPointerCapture(event.pointerId);
  };
  const onPointerMove = (event) => {
    if (dragging.current) setRotation(startAngle.current - (event.clientX - startX.current) * 0.32);
  };
  const onPointerUp = () => {
    dragging.current = false;
  };

  return (
    <div
      className="cylinder-deck"
      role="region"
      aria-label={label}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      onWheel={(event) => setRotation(angleRef.current + event.deltaY * 0.2)}
    >
      <div className="cylinder-deck__halo" aria-hidden="true" />
      <div className="cylinder-deck__ring" aria-hidden="true" />
      <div className="cylinder-deck__stage">
        {items.map((item, index) => {
          let diff = ((index * step - angle) % 360 + 360) % 360;
          if (diff > 180) diff -= 360;
          const radians = (diff * Math.PI) / 180;
          const sinValue = Math.sin(radians);
          const cosValue = Math.cos(radians);
          const depth = (cosValue + 1) / 2;
          const scale = 0.64 + depth * 0.41;
          const backFactor = depth < 0.5 ? (0.5 - depth) / 0.5 : 0;
          return (
            <button
              type="button"
              key={item.id || item.key || item.org || item.title}
              className={`cylinder-card ${activeIndex === index ? "is-front" : ""}`}
              style={{
                "--card-sin": sinValue,
                "--card-cos": cosValue,
                "--depth-scale": scale,
                "--depth-opacity": 1 - backFactor * 0.65,
                "--card-rotate": `${-diff * 0.85}deg`,
                "--card-blur": backFactor ? `blur(${backFactor * 4}px)` : "none",
                zIndex: Math.round(depth * 100),
              }}
              onClick={() => setRotation(index * step)}
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
            >
              {renderCard(item, index, activeIndex === index)}
            </button>
          );
        })}
      </div>
      <div className="cylinder-deck__hint">Drag, scroll, or select a card</div>
    </div>
  );
}
