import { useEffect, useState } from "react";
import { scrollToTarget } from "../hooks/useSmoothScroll";
import "./Nav.css";

const EMAIL = "shreyanshoct@gmail.com";
const X_URL = "https://x.com/lambda_krisp";
const RESUME = "/files/shreyansh-samaddar-resume.pdf";

const SECTIONS = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#works", label: "Works" },
  { href: "#experience", label: "Experience" },
  { href: "#footer", label: "Contact" },
];

/** In-page link that glides to its section instead of jumping. */
function SectionLink({ href, label, n, onNavigate }: { href: string; label: string; n: number; onNavigate?: () => void }) {
  return (
    <a
      href={href}
      onClick={(e) => {
        e.preventDefault();
        onNavigate?.();
        scrollToTarget(href);
        history.replaceState(null, "", href);
      }}
    >
      <span>{String(n).padStart(2, "0")}</span> {label}
    </a>
  );
}

export default function Nav() {
  const [open, setOpen] = useState(false);

  // lock body scroll while the mobile menu overlay is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className={`nav${open ? " nav--open" : ""}`}>
      <div className="nav__brand">
        <span className="nav__brand-name">Shreyansh</span>
        <span className="nav__brand-name nav__brand-name--last">Samaddar</span>
      </div>

      <nav className="nav__links">
        {SECTIONS.map((l, i) => (
          <SectionLink key={l.href} {...l} n={i + 1} />
        ))}
      </nav>

      <div className="nav__social">
        <a href="https://github.com/MobsLInep" target="_blank" rel="noreferrer">
          <img src="/assets/images/menu/github.svg" alt="GitHub" />
        </a>
        <a href="https://www.linkedin.com/in/shreyansh-samaddar-a85519319/" target="_blank" rel="noreferrer">
          <img src="/assets/images/menu/linkedin.svg" alt="LinkedIn" />
        </a>
        <a href={X_URL} target="_blank" rel="noreferrer">
          <img src="/assets/images/menu/x.svg" alt="X (Twitter)" />
        </a>
      </div>

      <div className="nav__cta">
        <div className="nav__cta-meta">
          Open to research &amp; roles
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
        </div>
      </div>

      {/* mobile hamburger toggle */}
      <button
        className="nav__burger"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        <span />
        <span />
      </button>

      {/* mobile full-screen menu */}
      <div className="nav__menu" onClick={() => setOpen(false)}>
        <nav className="nav__menu-links">
          {SECTIONS.map((l, i) => (
            <SectionLink key={l.href} {...l} n={i + 1} onNavigate={() => setOpen(false)} />
          ))}
        </nav>
        <div className="nav__menu-foot">
          <div className="nav__menu-social">
            <a href="https://github.com/MobsLInep" target="_blank" rel="noreferrer">GitHub</a>
            <a href="https://www.linkedin.com/in/shreyansh-samaddar-a85519319/" target="_blank" rel="noreferrer">LinkedIn</a>
            <a href={X_URL} target="_blank" rel="noreferrer">X</a>
            <a href={RESUME} target="_blank" rel="noreferrer">Résumé</a>
          </div>
          <a className="nav__menu-cta" href={`mailto:${EMAIL}`}>{EMAIL}</a>
        </div>
      </div>
    </header>
  );
}
