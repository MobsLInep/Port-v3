import { useEffect, useRef, useState } from "react";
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

/** The hero name's bottom edge (px from the viewport top) where the hand-off
 *  to the nav starts and where it completes. */
const HANDOFF_START = 96;
const HANDOFF_END = 24;

/**
 * While the hero's big name is on screen the nav hides its own copy. As the
 * hero name scrolls up under the nav it fades and blurs out while the nav
 * name fades in from a blur, tied to scroll position so it reverses cleanly.
 * Reduced-motion users get a plain crossfade.
 */
function useNameHandoff(brandRef: React.RefObject<HTMLElement>) {
  useEffect(() => {
    const brand = brandRef.current;
    if (!brand) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;

    const update = () => {
      raf = 0;
      const name = document.querySelector<HTMLElement>(".banner__name");
      let p = 1;
      if (name) {
        const bottom = name.getBoundingClientRect().bottom;
        p = Math.min(1, Math.max(0, (HANDOFF_START - bottom) / (HANDOFF_START - HANDOFF_END)));
        name.style.opacity = String(1 - p);
        name.style.filter = reduce || p === 0 ? "" : `blur(${(p * 6).toFixed(2)}px)`;
      }
      brand.style.opacity = String(p);
      brand.style.filter = reduce || p === 1 ? "" : `blur(${((1 - p) * 6).toFixed(2)}px)`;
      brand.style.transform = reduce || p === 1 ? "" : `translateY(${((1 - p) * 6).toFixed(2)}px)`;
      brand.style.visibility = p === 0 ? "hidden" : "";
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [brandRef]);
}

export default function Nav() {
  const [open, setOpen] = useState(false);
  const brandRef = useRef<HTMLDivElement>(null);
  useNameHandoff(brandRef);

  // lock body scroll while the mobile menu overlay is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className={`nav${open ? " nav--open" : ""}`}>
      <div className="nav__brand" ref={brandRef}>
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
