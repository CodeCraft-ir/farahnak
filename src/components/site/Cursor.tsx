import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

import { getGsap, prefersReducedMotion } from "./motion";

/**
 * Pointer follower. Grows into a labelled disc over any element with data-cursor="label".
 */
export function Cursor() {
  const ref = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const g = getGsap();
    g.set(el, { xPercent: -50, yPercent: -50, autoAlpha: 0 });
    const moveX = g.quickTo(el, "x", { duration: 0.45, ease: "power3.out" });
    const moveY = g.quickTo(el, "y", { duration: 0.45, ease: "power3.out" });

    const onMove = (event: MouseEvent) => {
      g.to(el, { autoAlpha: 1, duration: 0.2, overwrite: "auto" });
      moveX(event.clientX);
      moveY(event.clientY);
    };
    const onOver = (event: MouseEvent) => {
      const target = event.target instanceof Element ? event.target.closest("[data-cursor]") : null;
      setLabel(target instanceof HTMLElement ? (target.dataset["cursor"] ?? null) : null);
    };
    const onLeave = () => g.to(el, { autoAlpha: 0, duration: 0.2 });

    window.addEventListener("mousemove", onMove);
    document.addEventListener("mouseover", onOver);
    document.documentElement.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
      document.documentElement.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={cn(
        "site-cursor pointer-events-none invisible fixed top-0 left-0 z-90 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground transition-[width,height] duration-300 ease-out",
        label ? "size-24" : "size-3",
      )}
    >
      <span className={cn("transition-opacity duration-200", label ? "opacity-100" : "opacity-0")}>
        {label}
      </span>
    </div>
  );
}
