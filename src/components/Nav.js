import { navLinks } from "@/data/journey";
import { useEffect, useLayoutEffect, useRef, useState } from "react";

const LINK_FOR = { beginning: "#beginning", growth: "#beginning", experience: "#experience", community: "#community", skills: "#skills", products: "#products", contact: "#contact" };

export default function Nav({ isIntro = false, active }) {
  const navRef = useRef(null);
  const links = useRef({});
  const [bar, setBar] = useState(null);
  const current = LINK_FOR[active];

  useLayoutEffect(() => {
    const el = links.current[current];
    if (!el) return setBar(null);
    setBar({ left: el.offsetLeft, width: el.offsetWidth });
    const nav = navRef.current;
    if (nav && nav.scrollWidth > nav.clientWidth) {
      nav.scrollTo({ left: el.offsetLeft - nav.clientWidth / 2 + el.offsetWidth / 2, behavior: "smooth" });
    }
  }, [current]);

  useEffect(() => {
    const onResize = () => {
      const el = links.current[current];
      if (el) setBar({ left: el.offsetLeft, width: el.offsetWidth });
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [current]);

  return (
    <header className={`site-nav fixed top-0 inset-x-0 z-50 text-white ${isIntro ? "site-nav--opening" : ""}`}>
      <div className="site-nav__inner mx-auto px-6 sm:px-10 h-20 flex items-center gap-8">
        <a href="#intro" data-testid="nav-logo" className="site-nav__logo font-bold tracking-tight text-sm sm:text-base whitespace-nowrap">
          Upendra Singh
        </a>
        <nav ref={navRef} className={`site-nav__links flex-1 flex items-center justify-end gap-5 sm:gap-10 overflow-x-auto no-scrollbar ${current ? "has-active" : ""}`}>
          {navLinks.map((l) => (
            <a
              key={current === l.href ? `${l.label}-on-${active}` : l.label}
              ref={(el) => (links.current[l.href] = el)}
              href={l.href}
              data-testid={`nav-link-${l.label.toLowerCase().replace(" ", "-")}`}
              className={`site-nav__link whitespace-nowrap ${current === l.href ? "is-active" : ""}`}
              aria-current={current === l.href ? "true" : undefined}
            >
              {l.label}
            </a>
          ))}
          {bar && <span className="site-nav__indicator" style={{ transform: `translateX(${bar.left}px)`, width: bar.width }} data-testid="nav-active-indicator" />}
        </nav>
      </div>
    </header>
  );
}
