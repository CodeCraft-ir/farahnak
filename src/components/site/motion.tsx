import {
  createContext,
  useContext,
  useEffect,
  useLayoutEffect,
  type DependencyList,
  type RefObject,
} from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { faNumber } from "@/data/works";

/** One easing family for the whole site so every movement feels related. */
export const EASE_OUT = "expo.out";
export const EASE_IN_OUT = "expo.inOut";

let registered = false;

export function getGsap() {
  if (!registered && typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
    registered = true;
  }
  return gsap;
}

export function prefersReducedMotion() {
  return (
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

/** True once the opening loader has left the screen. */
export const ReadyContext = createContext(false);

export function useSiteReady() {
  return useContext(ReadyContext);
}

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

/**
 * Runs GSAP setup scoped to `scope` and reverts it on cleanup.
 * Skipped entirely for visitors who prefer reduced motion.
 */
export function useGsap(
  scope: RefObject<HTMLElement | null>,
  setup: (g: typeof gsap, root: HTMLElement) => void,
  deps: DependencyList,
) {
  useIsoLayoutEffect(() => {
    const root = scope.current;
    if (!root || prefersReducedMotion()) return;
    const g = getGsap();
    const ctx = g.context(() => setup(g, root), root);
    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

function all(root: HTMLElement, selector: string) {
  return Array.from(root.querySelectorAll<HTMLElement>(selector));
}

/**
 * Scroll behaviours driven by data attributes, shared by every page:
 * data-reveal, data-mask, data-line, data-clip, data-parallax, data-count, data-scrub-words.
 */
export function applyScrollMotion(g: typeof gsap, root: HTMLElement) {
  const reveals = all(root, "[data-reveal]");
  if (reveals.length > 0) {
    g.set(reveals, { autoAlpha: 0, y: 44 });
    ScrollTrigger.batch(reveals, {
      start: "top 90%",
      once: true,
      onEnter: (batch) =>
        g.to(batch, {
          autoAlpha: 1,
          y: 0,
          duration: 1.1,
          ease: EASE_OUT,
          stagger: 0.08,
          overwrite: true,
        }),
    });
  }

  for (const el of all(root, "[data-mask]")) {
    g.from(el.querySelectorAll(".mask-inner"), {
      yPercent: 120,
      duration: 1.25,
      ease: EASE_OUT,
      stagger: 0.045,
      scrollTrigger: { trigger: el, start: "top 90%", once: true },
    });
  }

  for (const el of all(root, "[data-line]")) {
    g.from(el, {
      scaleX: 0,
      transformOrigin: "right center",
      duration: 1.5,
      ease: EASE_IN_OUT,
      scrollTrigger: { trigger: el, start: "top 94%", once: true },
    });
  }

  for (const el of all(root, "[data-clip]")) {
    const trigger = { trigger: el, start: "top 88%", once: true };
    g.fromTo(
      el,
      { clipPath: "inset(100% 0% 0% 0%)" },
      { clipPath: "inset(0% 0% 0% 0%)", duration: 1.4, ease: EASE_IN_OUT, scrollTrigger: trigger },
    );
    const image = el.querySelector("img");
    if (image) {
      g.fromTo(
        image,
        { scale: 1.3 },
        { scale: 1, duration: 1.9, ease: EASE_OUT, scrollTrigger: trigger },
      );
    }
  }

  for (const el of all(root, "[data-parallax]")) {
    const amount = Number(el.dataset["parallax"]) || 8;
    g.fromTo(
      el,
      { yPercent: -amount },
      {
        yPercent: amount,
        ease: "none",
        scrollTrigger: {
          trigger: el.parentElement ?? el,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      },
    );
  }

  for (const el of all(root, "[data-count]")) {
    const target = Number(el.dataset["count"]) || 0;
    const state = { value: 0 };
    el.textContent = faNumber(0);
    g.to(state, {
      value: target,
      duration: 2.2,
      ease: EASE_OUT,
      scrollTrigger: { trigger: el, start: "top 92%", once: true },
      onUpdate: () => {
        el.textContent = faNumber(state.value);
      },
    });
  }

  for (const el of all(root, "[data-scrub-words]")) {
    g.fromTo(
      el.querySelectorAll(".word"),
      { opacity: 0.14 },
      {
        opacity: 1,
        stagger: 0.1,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top 82%", end: "bottom 55%", scrub: true },
      },
    );
  }
}

export { ScrollTrigger };
