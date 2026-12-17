import { useEffect, useRef } from "react";

import { EASE_OUT, getGsap, prefersReducedMotion, useGsap, useSiteReady } from "./motion";
import { Marquee } from "./Marquee";
import { publicUrl } from "@/lib/public-url";

const DISCIPLINES = [
  "Brand Identity",
  "Advertising",
  "Packaging",
  "UI / UX",
  "Festival Identity",
  "AI Imagery",
];

/**
 * Opening screen: the name rises line by line, the emerald disc springs open behind the
 * portrait, and everything keeps reacting to the pointer and to scroll.
 */
export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const ready = useSiteReady();
  const intro = useRef<gsap.core.Timeline | null>(null);

  useGsap(
    ref,
    (g, root) => {
      // Entrance, held until the loader has cleared.
      intro.current = g
        .timeline({ paused: true, defaults: { ease: EASE_OUT } })
        .from(".hero-line-inner", { yPercent: 125, duration: 1.5, stagger: 0.14 })
        .from(".hero-disc", { scale: 0, duration: 1.7, ease: "elastic.out(1, 0.62)" }, 0.1)
        .from(
          ".hero-portrait",
          { clipPath: "inset(100% 0% 0% 0%)", yPercent: 12, duration: 1.6 },
          0.3,
        )
        .from(".hero-fade", { autoAlpha: 0, y: 28, duration: 1.1, stagger: 0.09 }, 0.55)
        .from(".hero-rule", { scaleX: 0, transformOrigin: "right center", duration: 1.3 }, 0.8);

      // Scroll: the two name lines drift apart while the portrait sinks and the disc swells.
      const scrub = { trigger: root, start: "top top", end: "bottom top", scrub: 0.6 };
      g.to(".hero-line-a", { xPercent: 9, ease: "none", scrollTrigger: scrub });
      g.to(".hero-line-b", { xPercent: -9, ease: "none", scrollTrigger: scrub });
      g.to(".hero-disc-wrap", { scale: 1.35, yPercent: -8, ease: "none", scrollTrigger: scrub });
      g.to(".hero-media", { yPercent: 10, ease: "none", scrollTrigger: scrub });
    },
    [],
  );

  useEffect(() => {
    if (ready) intro.current?.play();
  }, [ready]);

  // Pointer depth: disc and portrait shift by different amounts.
  useEffect(() => {
    const root = ref.current;
    if (!root || prefersReducedMotion()) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const g = getGsap();
    const portrait = root.querySelector(".hero-portrait-wrap");
    const disc = root.querySelector(".hero-disc-shift");
    if (!portrait || !disc) return;
    const pX = g.quickTo(portrait, "x", { duration: 0.9, ease: "power3.out" });
    const pY = g.quickTo(portrait, "y", { duration: 0.9, ease: "power3.out" });
    const dX = g.quickTo(disc, "x", { duration: 1.3, ease: "power3.out" });
    const dY = g.quickTo(disc, "y", { duration: 1.3, ease: "power3.out" });
    const onMove = (event: MouseEvent) => {
      const nx = event.clientX / window.innerWidth - 0.5;
      const ny = event.clientY / window.innerHeight - 0.5;
      pX(nx * 22);
      pY(ny * 14);
      dX(nx * -46);
      dY(ny * -30);
    };
    root.addEventListener("mousemove", onMove);
    return () => root.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <section ref={ref} className="relative overflow-hidden pt-24 md:pt-28">
      <div className="wrap hero-fade flex items-start justify-between pb-6 md:pb-10">
        <p className="label-latin max-w-40 leading-relaxed">Designing ideas that stay</p>
        <p className="label-latin text-left leading-relaxed">
          Portfolio
          <br />
          1405
        </p>
      </div>

      <div className="wrap grid items-end gap-x-8 lg:grid-cols-12">
        <div className="relative z-10 pb-10 lg:col-span-7 lg:pb-24">
          <h1 className="text-[clamp(4.25rem,19vw,8rem)] leading-[1.12] font-black lg:text-[clamp(8rem,14.5vw,16rem)]">
            <span className="hero-line-a block">
              <span className="mask-line">
                <span className="hero-line-inner block">مرتضا</span>
              </span>
            </span>
            <span className="hero-line-b block">
              <span className="mask-line">
                <span className="hero-line-inner block">فرحناک</span>
              </span>
            </span>
          </h1>

          <p className="hero-fade mt-6 text-lg font-bold text-primary md:text-xl">
            دیزاینر و ایده‌پرداز
          </p>
          <p className="hero-fade mt-5 max-w-sm leading-8 text-foreground/80">
            از ۱۳۹۰ برای برندها، جشنواره‌ها و محصول‌های دیجیتال طراحی می‌کنم؛ اول ایده، بعد فرم.
          </p>
          <span className="hero-rule mt-10 block h-0.5 w-24 bg-primary" />
        </div>

        <div className="hero-media relative mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none">
          <div className="hero-disc-wrap absolute top-[4%] right-[10%] aspect-square w-[80%]">
            <div className="hero-disc-shift size-full">
              <div className="hero-disc size-full rounded-full bg-primary" />
            </div>
          </div>
          <div className="hero-portrait-wrap relative">
            <img
              src={publicUrl("/media/portrait-984.webp")}
              srcSet={[
                `${publicUrl("/media/portrait-560.webp")} 560w`,
                `${publicUrl("/media/portrait-984.webp")} 1024w`,
              ].join(", ")}
              sizes="(min-width: 1024px) 40vw, 90vw"
              width={1024}
              height={984}
              alt="پرتره‌ی مرتضا فرحناک"
              fetchPriority="high"
              className="hero-portrait block w-full"
            />
          </div>
        </div>
      </div>

      <Marquee className="relative z-10 border-y border-border bg-background py-4">
        {DISCIPLINES.map((item) => (
          <span key={item} className="flex items-center">
            <span className="px-8 font-display text-3xl tracking-wide uppercase md:text-5xl">
              {item}
            </span>
            <span className="size-2.5 rounded-full bg-primary" />
          </span>
        ))}
      </Marquee>
    </section>
  );
}
