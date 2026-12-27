import { useEffect, useRef, useState } from "react";
import IntroVideos from "@/components/IntroVideos";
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
import ChProducts from "@/components/chapters/ChProducts";
import ChContact from "@/components/chapters/ChContact";
import "@/chrome.css";

const ids = ["intro", "beginning", "growth", "experience", "community", "skills", "products", "contact"];

export default function App() {
  const [active, setActive] = useState("intro");
  const [hasStarted, setHasStarted] = useState(false);
  const [showOpening, setShowOpening] = useState(true);
  const [isExiting, setIsExiting] = useState(false);
  const [showIntro, setShowIntro] = useState(true);
  const introRef = useRef(null);

  const startIntro = () => {
    setShowOpening(false);
    introRef.current?.start();
  };

  useEffect(() => {
    document.body.style.overflow = hasStarted ? "" : "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [hasStarted]);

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

  const lastLand = useRef({ id: "intro", at: 0 });
  useEffect(() => {
    if (!hasStarted || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const prev = lastLand.current;
    if (prev.id === active) return;
    const now = performance.now();
    lastLand.current = { id: active, at: now };
    if (now - prev.at < 900) return;
    const el = document.getElementById(active);
    if (!el) return;
    el.classList.remove("is-landing");
    void el.offsetWidth;
    el.classList.add("is-landing");
    const t = setTimeout(() => el.classList.remove("is-landing"), 1000);
    return () => clearTimeout(t);
  }, [active, hasStarted]);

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
      <Nav isIntro={!hasStarted || showOpening} active={hasStarted ? active : undefined} />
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
        <ChProducts />
        <ChContact />
      </main>
      {showIntro && (
        <IntroVideos
          ref={introRef}
          isLeaving={hasStarted}
          onFinish={() => {
            setHasStarted(true);
            setTimeout(() => setShowIntro(false), 900);
          }}
        />
      )}
      {showOpening && (
        <OpeningScreen
          isExiting={isExiting}
          onStart={() => {
            if (isExiting) return;
            introRef.current?.unlock();
            setIsExiting(true);
            if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) startIntro();
          }}
          onExitComplete={startIntro}
        />
      )}
      <JourneyNav active={active} onGo={goTo} introActive={active === "intro"} />
    </div>
  );
}
