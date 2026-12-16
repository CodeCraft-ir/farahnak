import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

import { categories, coverOf, faNumber, works } from "@/data/works";
import { cn } from "@/lib/utils";

import { MaskText } from "./MaskText";
import { getGsap, prefersReducedMotion } from "./motion";

const rows = categories.map((category) => {
  const inCategory = works.filter((work) => work.category === category.id);
  const first = inCategory[0];
  return { category, count: inCategory.length, preview: first ? coverOf(first) : null };
});

/** The six chapters as an oversized index; a preview image trails the pointer on hover. */
export function CategoryList() {
  const previewRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<number | null>(null);

  useEffect(() => {
    const el = previewRef.current;
    if (!el || prefersReducedMotion()) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const g = getGsap();
    g.set(el, { xPercent: -50, yPercent: -50 });
    const moveX = g.quickTo(el, "x", { duration: 0.7, ease: "power3.out" });
    const moveY = g.quickTo(el, "y", { duration: 0.7, ease: "power3.out" });
    const onMove = (event: MouseEvent) => {
      moveX(event.clientX);
      moveY(event.clientY);
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <section className="wrap py-24 md:py-36">
      <div className="mb-12 flex flex-wrap items-end justify-between gap-6 md:mb-20">
        <div>
          <p className="label-latin mb-5 text-primary">Six chapters</p>
          <MaskText
            as="h2"
            text="شش فصل، یک نگاه"
            className="text-4xl leading-tight font-black md:text-6xl"
          />
        </div>
        <p data-reveal className="max-w-sm leading-8 text-muted-foreground">
          هر فصل یک مسئله‌ی متفاوت است، اما روش یکی است: فهمیدن، ساده کردن و ساختن.
        </p>
      </div>

      <ul onMouseLeave={() => setActive(null)}>
        {rows.map(({ category, count }, index) => (
          <li key={category.id} data-reveal className="border-t border-border last:border-b">
            <Link
              to="/works"
              search={{ cat: category.id }}
              onMouseEnter={() => setActive(index)}
              onFocus={() => setActive(index)}
              className="group grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 py-6 transition-colors duration-500 hover:text-primary md:gap-10 md:py-9"
            >
              <span className="text-sm font-light text-muted-foreground tabular-nums md:text-base">
                {faNumber(index + 1, 2)}
              </span>
              <span className="min-w-0 transition-transform duration-700 ease-out group-hover:-translate-x-4">
                <span className="block text-[clamp(1.6rem,5.2vw,5rem)] leading-tight font-black">
                  {category.title}
                </span>
                <span className="label-latin mt-2 block text-right text-muted-foreground">
                  {category.latin}
                </span>
              </span>
              <span className="flex items-center gap-4 text-sm text-muted-foreground">
                <span className="hidden sm:inline">{faNumber(count)} اثر</span>
                <ArrowLeft
                  className="size-6 text-primary transition-transform duration-500 group-hover:-translate-x-2"
                  strokeWidth={1.25}
                />
              </span>
            </Link>
          </li>
        ))}
      </ul>

      <div
        ref={previewRef}
        aria-hidden="true"
        className={cn(
          "site-cursor pointer-events-none fixed top-0 left-0 z-40 aspect-4/5 w-64 overflow-hidden transition-[opacity,scale] duration-500 ease-out",
          active === null ? "scale-75 opacity-0" : "scale-100 opacity-100",
        )}
      >
        {rows.map(({ category, preview }, index) =>
          preview ? (
            <img
              key={category.id}
              src={preview.src}
              srcSet={preview.srcSet}
              sizes="256px"
              width={preview.width}
              height={preview.height}
              alt=""
              loading="lazy"
              className={cn(
                "absolute inset-0 size-full object-cover transition-opacity duration-500",
                active === index ? "opacity-100" : "opacity-0",
              )}
            />
          ) : null,
        )}
      </div>
    </section>
  );
}
