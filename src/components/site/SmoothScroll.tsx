import { useEffect } from "react";
import { useRouterState } from "@tanstack/react-router";
import Lenis from "lenis";

import { getGsap, prefersReducedMotion, ScrollTrigger } from "./motion";

let lenis: Lenis | null = null;

/** Holds the page still while the opening loader is on screen. */
export function setScrollLocked(locked: boolean) {
  if (!lenis) return;
  if (locked) lenis.stop();
  else lenis.start();
}

/** Inertia scrolling tied to the GSAP clock, so scroll-driven animation stays in sync. */
export function SmoothScroll({ locked }: { locked: boolean }) {
  const pathname = useRouterState({ select: (state) => state.location.pathname });

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const g = getGsap();
    const instance = new Lenis({ lerp: 0.1, anchors: true });
    lenis = instance;
    instance.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => instance.raf(time * 1000);
    g.ticker.add(tick);
    g.ticker.lagSmoothing(0);
    return () => {
      g.ticker.remove(tick);
      instance.destroy();
      lenis = null;
    };
  }, []);

  useEffect(() => {
    setScrollLocked(locked);
  }, [locked]);

  // After a navigation the router moves the window itself; re-sync Lenis to that position.
  useEffect(() => {
    if (!lenis || locked) return;
    lenis.stop();
    lenis.start();
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 120);
    return () => window.clearTimeout(id);
  }, [pathname, locked]);

  return null;
}
