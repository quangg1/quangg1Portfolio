import { useEffect, useRef } from "react";
import Lenis from "lenis";
import { useReducedMotion } from "motion/react";

type SmoothScrollProps = {
  children: React.ReactNode;
  enabled?: boolean;
};

/**
 * Window-level Lenis smooth scroll. Disabled when user prefers reduced motion
 * or when `enabled` is false (e.g. intro splash locking the page).
 */
export function SmoothScroll({ children, enabled = true }: SmoothScrollProps) {
  const reduce = useReducedMotion();
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (reduce || !enabled) {
      lenisRef.current?.destroy();
      lenisRef.current = null;
      return;
    }

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.2,
    });
    lenisRef.current = lenis;
    (window as Window & { __lenis?: Lenis | null }).__lenis = lenis;

    let raf = 0;
    const tick = (time: number) => {
      lenis.raf(time);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
      lenisRef.current = null;
      (window as Window & { __lenis?: Lenis | null }).__lenis = null;
    };
  }, [reduce, enabled]);

  return <>{children}</>;
}

export function scrollToId(id: string, offset = -72) {
  const el = document.getElementById(id);
  if (!el) return;

  const lenis = (window as Window & { __lenis?: Lenis | null }).__lenis;
  if (lenis) {
    lenis.scrollTo(el, { offset, duration: 1.2 });
    return;
  }
  el.scrollIntoView({ behavior: "smooth" });
}
