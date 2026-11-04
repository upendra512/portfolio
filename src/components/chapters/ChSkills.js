import { useState } from "react";
import Reveal from "@/components/Reveal";
import { skills } from "@/data/journey";
import FrozenKeyboard, { SKILL_ICONS } from "@/components/FrozenKeyboard";

export default function ChSkills() {
  const [selected, setSelected] = useState(SKILL_ICONS[0]);

  return (
    <section id="skills" className="chapter-section chapter--skills skills-section bg-black/30 text-paper py-28 sm:py-36 backdrop-blur-[2px]">
      <div className="chapter-shell">
        <div className="chapter-signal" aria-hidden="true"><span>05</span><b>TOOLS / INTERFACE</b></div>
        <Reveal>
          <p className="chapter-kicker font-mono text-[11px] tracking-[0.3em] uppercase text-fog">
            05 — Skills · Press a key
          </p>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="skills-stack-title text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.05] mt-6">
            Tech Stack
          </h2>
          <p className="skills-stack-hint">(hint: hover the mouse over a key)</p>
        </Reveal>

        <div className="skills-stage skills-stage--reference mt-8">
          <Reveal delay={140} className="skills-keyboard-wrap skills-keyboard-wrap--3d">
            <div className="skills-keyboard-3d" aria-label="Interactive skills keyboard">
              <FrozenKeyboard selected={selected} onSelect={setSelected} />
            </div>
            <p className="skills-keyboard__hint font-mono">Hover or click a symbol to inspect the system</p>
          </Reveal>
        </div>

        <div className="skills-list mt-16" aria-label="All skills">
          {skills.map((skill) => (
            <button
              type="button"
              key={skill.name}
              className={`skills-list__item ${selected.title === skill.name ? "is-selected" : ""}`}
              onClick={() => {
                const icon = SKILL_ICONS.find((item) => item.title === skill.name);
                if (icon) setSelected(icon);
              }}
            >
              {skill.name}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
