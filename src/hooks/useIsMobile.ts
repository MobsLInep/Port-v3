import { useEffect, useState } from "react";

/**
 * Reactively tracks whether the viewport is at or below `breakpoint` (px).
 * Used to feed the banner's 3D scene a smaller, contained flower on phones
 * instead of the full-bleed desktop sculpture.
 */
export function useIsMobile(breakpoint = 768) {
  const query = `(max-width: ${breakpoint}px)`;
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined" ? window.matchMedia(query).matches : false
  );

  useEffect(() => {
    const mq = window.matchMedia(query);
    const onChange = () => setIsMobile(mq.matches);
    onChange();
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [query]);

  return isMobile;
}
