import { chapters } from "@/data/journey";

export default function JourneyNav({ active, onGo, introActive }) {
  const idx = chapters.findIndex((c) => c.id === active);
  const prev = chapters[idx - 1];
  const next = chapters[idx + 1];

  return (
    <>
      <nav
        aria-label="Chapter navigation"
        className={`chapter-nav fixed right-6 top-1/2 -translate-y-1/2 z-40 hidden md:flex flex-col gap-4 mix-blend-difference text-white ${
          introActive ? "chapter-nav--intro" : ""
        }`}
      >
        {chapters.map((c) => (
          <button
            key={c.id}
            data-testid={`chapter-dot-${c.id}`}
            aria-label={`Go to chapter ${c.num} — ${c.label}`}
            aria-current={active === c.id}
            onClick={() => onGo(c.id)}
            className="group flex items-center gap-3 justify-end"
          >
            <span
              className={`font-mono text-[10px] tracking-widest transition-opacity duration-300 ${
                active === c.id ? "opacity-100" : "opacity-0 group-hover:opacity-70"
              }`}
            >
              {c.num}
            </span>
            <span
              className={`rounded-full transition-all duration-300 ${
                active === c.id ? "h-2.5 w-2.5 bg-white" : "h-1.5 w-1.5 bg-white/40 group-hover:bg-white"
              }`}
            />
          </button>
        ))}
      </nav>

      <div className={`chapter-nav-bottom fixed bottom-5 inset-x-0 z-40 flex justify-center pointer-events-none ${
        introActive ? "chapter-nav--intro" : ""
      }`}>
        <div className="pointer-events-auto flex items-center gap-3 rounded-full border border-white/30 bg-black/25 backdrop-blur-md px-2.5 py-1.5 mix-blend-difference text-white">
          <button
            data-testid="chapter-prev"
            disabled={!prev}
            onClick={() => prev && onGo(prev.id)}
            aria-label="Previous chapter"
            className="p-2 disabled:opacity-25 hover:opacity-70 transition-opacity"
          >
            <span aria-hidden="true">←</span>
          </button>
          <span data-testid="chapter-progress" className="font-mono text-[10px] tracking-[0.3em] w-16 text-center whitespace-nowrap">
            {String(idx + 1).padStart(2, "0")} / {String(chapters.length).padStart(2, "0")}
          </span>
          <button
            data-testid="chapter-next"
            disabled={!next}
            onClick={() => next && onGo(next.id)}
            aria-label="Next chapter"
            className="p-2 disabled:opacity-25 hover:opacity-70 transition-opacity"
          >
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>
    </>
  );
}
