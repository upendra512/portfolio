import { useEffect, useState } from "react";
import Background3D from "@/components/Background3D";
import Nav from "@/components/Nav";
import OpeningScreen from "@/components/OpeningScreen";
import JourneyNav from "@/components/JourneyNav";
import ChIntro from "@/components/chapters/ChIntro";
import ChBeginning from "@/components/chapters/ChBeginning";
import ChGrowth from "@/components/chapters/ChGrowth";
import ChExperience from "@/components/chapters/ChExperience";
import ChCommunity from "@/components/chapters/ChCommunity";
import ChSkills from "@/components/chapters/ChSkills";
import ChNext from "@/components/chapters/ChNext";
import ChContact from "@/components/chapters/ChContact";

const ids = ["intro", "beginning", "growth", "experience", "community", "skills", "next", "contact"];

export default function App() {
  const [active, setActive] = useState("intro");
  const [hasStarted, setHasStarted] = useState(false);
  const [showOpening, setShowOpening] = useState(true);

  useEffect(() => {
    document.body.style.overflow = showOpening ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [showOpening]);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((en) => en.isIntersecting && setActive(en.target.id)),
      { rootMargin: "-45% 0px -45% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  const goTo = (id) => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
  };

  useEffect(() => {
    const onKey = (e) => {
      if (["INPUT", "TEXTAREA", "SELECT"].includes(e.target.tagName)) return;
      const i = ids.indexOf(active);
      if (e.key === "ArrowRight" && i < ids.length - 1) goTo(ids[i + 1]);
      if (e.key === "ArrowLeft" && i > 0) goTo(ids[i - 1]);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active]);

  return (
    <div className="bg-void font-sans">
      <Background3D />
      <Nav isIntro={!hasStarted || showOpening} />
      <main className={`portfolio-content relative z-10 ${hasStarted ? "portfolio-content--visible" : ""}`}>
        <ChIntro
          onStart={() => {
            const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            setTimeout(() => goTo("beginning"), reduced ? 0 : 450);
          }}
          onSkip={() => goTo("experience")}
        />
        <ChBeginning />
        <ChGrowth />
        <ChExperience />
        <ChCommunity />
        <ChSkills />
        <ChNext />
        <ChContact />
      </main>
      {showOpening && (
        <OpeningScreen
          isExiting={hasStarted}
          onStart={() => {
            setHasStarted(true);
            if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
              setShowOpening(false);
            }
          }}
          onExitComplete={() => setShowOpening(false)}
        />
      )}
      <JourneyNav active={active} onGo={goTo} introActive={active === "intro"} />
    </div>
  );
}
