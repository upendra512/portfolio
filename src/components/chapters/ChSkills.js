import { useState } from "react";
import Reveal from "@/components/Reveal";
import { capabilities, stackGroups, stackSummary } from "@/data/journey";
import FrozenKeyboard, { SKILL_ICONS } from "@/components/FrozenKeyboard";

const slug = (text) => text.toLowerCase().replace(/[^a-z0-9]+/g, "-");

function StackGroups() {
  return (
    <div className="stack-groups" data-testid="stack-groups">
      {stackGroups.map((group) => (
        <div key={group.label} className={`stack-group stack-group--${slug(group.label)}`} data-testid={`stack-group-${slug(group.label)}`}>
          <p className="stack-group__label">{group.label}</p>
          <p className="stack-group__items">{group.items.join(" · ")}</p>
        </div>
      ))}
    </div>
  );
}

function StackSummary({ selected, onSelect }) {
  return (
    <div className="stack-summary" data-testid="tech-stack-summary">
      {stackSummary.map((row) => (
        <div key={row.join()} className="stack-summary__row">
          {row.map((name) => (
            <button
              type="button"
              key={name}
              className={`skills-list__item ${selected.title === name ? "is-selected" : ""}`}
              onClick={() => onSelect(SKILL_ICONS.find((item) => item.title === name))}
              data-testid={`tech-stack-item-${slug(name)}`}
            >
              {name}
            </button>
          ))}
        </div>
      ))}
    </div>
  );
}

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
            <div className="skills-keyboard-3d" aria-label="Interactive skills keyboard" data-testid="skills-keyboard">
              <FrozenKeyboard selected={selected} onSelect={setSelected} />
            </div>
            <StackGroups />
            <div className="skills-caption" aria-live="polite" data-testid="skills-selected-detail">
              <p className="skills-caption__title" data-testid="skills-selected-title">{selected.title}</p>
              <p className="skills-caption__text" data-testid="skills-selected-description">{selected.description}</p>
            </div>
          </Reveal>
        </div>

        <div className="skills-blocks mt-16">
          <div className="skills-block skills-block--can" data-testid="skills-can-do">
            <p className="skills-block__kicker">Skills</p>
            <h3 className="skills-block__title">What I can do</h3>
            <ul className="capability-list">
              {capabilities.map((name) => (
                <li key={name} className="capability-list__item" data-testid={`capability-${slug(name)}`}>{name}</li>
              ))}
            </ul>
          </div>
          <div className="skills-block skills-block--use" data-testid="skills-what-i-use">
            <p className="skills-block__kicker">Tech Stack</p>
            <h3 className="skills-block__title">What I use</h3>
            <StackSummary selected={selected} onSelect={setSelected} />
          </div>
        </div>
      </div>
    </section>
  );
}
