import { useEffect, useRef, useState } from "react";

import { faNumber } from "@/data/works";

import { EASE_IN_OUT, EASE_OUT, getGsap, prefersReducedMotion } from "./motion";

interface PreloaderProps {
  /** Images that must be ready before the page is revealed. */
  assets: string[];
  onDone: () => void;
}

/**
 * Opening loader. The counter follows the real loading of the first-screen images,
 * then an emerald curtain sweeps up and uncovers the page.
 */
export function Preloader({ assets, onDone }: PreloaderProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [gone, setGone] = useState(false);
  const doneRef = useRef(onDone);
  doneRef.current = onDone;

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const finish = () => {
      setGone(true);
      doneRef.current();
    };

    if (prefersReducedMotion()) {
      finish();
      return;
    }

    const g = getGsap();
    const counter = root.querySelector<HTMLElement>("[data-counter]");
    const bar = root.querySelector<HTMLElement>("[data-bar]");
    const state = { shown: 0 };
    let loaded = 0;
    let finished = false;
    const total = Math.max(assets.length, 1);

    const render = () => {
      if (counter) counter.textContent = faNumber(state.shown);
      if (bar) bar.style.transform = `scaleX(${state.shown / 100})`;
    };

    const exit = () => {
      if (finished) return;
      finished = true;
      g.timeline({ onComplete: finish })
        .to(root.querySelectorAll("[data-out]"), {
          yPercent: -130,
          duration: 0.8,
          ease: EASE_IN_OUT,
          stagger: 0.05,
        })
        .to("[data-curtain]", { yPercent: -100, duration: 0.9, ease: EASE_IN_OUT }, "-=0.45")
        .set(root, { backgroundColor: "transparent" })
        .set(root.querySelectorAll("[data-base]"), { autoAlpha: 0 })
        .call(() => doneRef.current())
        .to("[data-curtain]", { yPercent: -200, duration: 1, ease: EASE_IN_OUT });
    };

    const advance = () => {
      const target = Math.round((loaded / total) * 100);
      g.to(state, {
        shown: target,
        duration: 0.9,
        ease: EASE_OUT,
        overwrite: true,
        onUpdate: render,
        onComplete: () => {
          if (target >= 100) exit();
        },
      });
    };

    const ctx = g.context(() => {
      g.from(root.querySelectorAll("[data-in]"), {
        yPercent: 120,
        duration: 1,
        ease: EASE_OUT,
        stagger: 0.08,
      });
    }, root);

    const settle = () => {
      loaded += 1;
      advance();
    };

    if (assets.length === 0) {
      loaded = 1;
      advance();
    }
    for (const src of assets) {
      const image = new Image();
      image.onload = settle;
      image.onerror = settle;
      image.src = src;
    }

    // Never trap the visitor behind the loader on a slow connection.
    const failsafe = window.setTimeout(() => {
      loaded = total;
      advance();
    }, 6000);

    return () => {
      window.clearTimeout(failsafe);
      ctx.revert();
    };
    // The asset list is fixed for the life of the page.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (gone) return null;

  return (
    <div
      ref={rootRef}
      data-preloader
      aria-hidden="true"
      className="fixed inset-0 z-100 overflow-hidden bg-ink text-background"
    >
      <div data-base className="absolute inset-0 flex flex-col justify-between p-6 md:p-12">
        <div className="flex items-start justify-between">
          <span className="overflow-hidden">
            <span data-in data-out className="label-latin block">
              Portfolio
            </span>
          </span>
          <span className="overflow-hidden">
            <span data-in data-out className="label-latin block">
              Loading
            </span>
          </span>
        </div>

        <div className="flex items-end justify-between gap-6">
          <div className="overflow-hidden py-2">
            <p data-in data-out className="text-2xl leading-tight font-black md:text-4xl">
              مرتضا فرحناک
              <span className="mt-2 block text-sm font-normal text-background/60 md:text-base">
                دیزاینر و ایده‌پرداز
              </span>
            </p>
          </div>
          <div className="overflow-hidden">
            <span
              data-in
              data-out
              data-counter
              className="block text-[clamp(6rem,22vw,20rem)] leading-none font-black tabular-nums"
            >
              ۰
            </span>
          </div>
        </div>

        <span className="absolute inset-x-0 bottom-0 h-1 bg-background/10">
          <span data-bar className="block h-full origin-right scale-x-0 bg-primary" />
        </span>
      </div>
      <div data-curtain className="absolute inset-0 translate-y-full bg-primary" />
    </div>
  );
}
