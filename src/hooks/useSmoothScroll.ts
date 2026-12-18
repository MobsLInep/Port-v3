import { useEffect } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/** The live Lenis instance, so anchor links can glide instead of jumping. */
let current: Lenis | null = null;

/**
 * Smoothly scroll to an in-page target ("#about", an element, or 0 for top).
 * Falls back to native smooth scrolling when Lenis is off (touch devices,
 * reduced motion) and jumps instantly if the user asked for reduced motion.
 */
export function scrollToTarget(target: string | HTMLElement | number) {
  const el = typeof target === "string" ? document.querySelector<HTMLElement>(target) : target;
  if (el === null) return;
  if (current) {
    current.scrollTo(el, { duration: 1.4 });
    return;
  }
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const top = typeof el === "number" ? el : el.getBoundingClientRect().top + window.scrollY;
  window.scrollTo({ top, behavior: reduce ? "auto" : "smooth" });
}

/**
 * Lenis-driven smooth wheel scrolling, synced to GSAP's ScrollTrigger.
 * Touch devices keep native scrolling, and users who prefer reduced motion
 * get no smoothing at all.
 */
export function useSmoothScroll(enabled: boolean) {
  useEffect(() => {
    if (!enabled) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      // a heavier, weighted glide: longer settle + low lerp gives momentum the
      // feel of mass behind it rather than a snappy 1:1 wheel response.
      duration: 1.5,
      lerp: 0.08,
      easing: (t) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.2,
      syncTouch: false,
    });

    current = lenis;
    lenis.on("scroll", ScrollTrigger.update);

    const raf = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
      current = null;
    };
  }, [enabled]);
}
