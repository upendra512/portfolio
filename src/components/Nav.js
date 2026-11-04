import { navLinks } from "@/data/journey";

export default function Nav({ isIntro = false }) {
  return (
    <header className={`site-nav fixed top-0 inset-x-0 z-50 text-white ${isIntro ? "site-nav--opening" : ""}`}>
      <div className="site-nav__inner mx-auto px-6 sm:px-10 h-20 flex items-center gap-8">
        <a href="#intro" data-testid="nav-logo" className="site-nav__logo font-bold tracking-tight text-sm sm:text-base whitespace-nowrap">
          Upendra Singh
        </a>
        <nav className="site-nav__links flex-1 flex items-center justify-end gap-5 sm:gap-10 overflow-x-auto no-scrollbar">
          {navLinks.map((l) => (
            <a
              key={l.label}
              href={l.href}
              data-testid={`nav-link-${l.label.toLowerCase().replace(" ", "-")}`}
              className="site-nav__link whitespace-nowrap"
            >
              {l.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
