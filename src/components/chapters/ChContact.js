import { AtSign, Github, Linkedin, Mail, ArrowUpRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import { contact } from "@/data/journey";

const CONTACT_ICONS = {
  LinkedIn: Linkedin,
  X: AtSign,
  GitHub: Github,
  Email: Mail,
};

export default function ChContact() {
  const updateCardGlow = (event) => {
    const cards = event.currentTarget.querySelectorAll(".contact-card");
    cards.forEach((card) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mouse-x", `${event.clientX - rect.left}px`);
      card.style.setProperty("--mouse-y", `${event.clientY - rect.top}px`);
    });
  };

  return (
    <section id="contact" className="contact-section bg-void/80 text-paper pt-28 sm:pt-36 pb-32">
      <div className="contact-shell">
        <Reveal>
          <p className="font-mono text-[11px] tracking-[0.3em] uppercase text-fog">Final scene — Contact</p>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="contact-heading text-[10vw] sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.05] mt-8">
            The next interesting thing <span className="text-fog">starts with a conversation.</span>
          </h2>
        </Reveal>

        <div className="contact-cards mt-16" data-testid="contact-links" onMouseMove={updateCardGlow}>
          {contact.links.map((link, index) => {
            const Icon = CONTACT_ICONS[link.label] || AtSign;
            return (
              <Reveal key={link.label} delay={60 + index * 50}>
                <a
                  href={link.href}
                  target={link.href.startsWith("mailto") ? undefined : "_blank"}
                  rel={link.href.startsWith("mailto") ? undefined : "noopener noreferrer"}
                  data-testid={`contact-link-${link.label.toLowerCase()}`}
                  className="contact-card group"
                >
                  <span className="contact-card__content">
                    <Icon className="contact-card__icon" aria-hidden="true" />
                    <span className="contact-card__title">{link.label}</span>
                    <span className="contact-card__handle">{link.handle}</span>
                    <span className="contact-card__action">
                      <ArrowUpRight size={18} />
                      <span>
                        {link.label === "LinkedIn" ? "Connect" : link.label === "Email" ? "Write me" : "Open profile"}
                      </span>
                    </span>
                  </span>
                </a>
              </Reveal>
            );
          })}
        </div>

        <footer className="mt-20 flex flex-col sm:flex-row gap-3 justify-between">
          <p className="font-mono text-[10px] tracking-[0.25em] uppercase text-fog/70">© 2026 Upendra Singh</p>
          <p className="font-mono text-[10px] tracking-[0.25em] uppercase text-fog/70">Built as an interactive journey</p>
        </footer>
      </div>
    </section>
  );
}
