import { useRef } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";

import { MaskText } from "@/components/site/MaskText";
import { applyScrollMotion, useGsap } from "@/components/site/motion";
import { WorkCard } from "@/components/site/WorkCard";
import { categories, faNumber, isCategoryId, works, type CategoryId } from "@/data/works";
import { cn } from "@/lib/utils";

const TITLE = "آثار | مرتضا فرحناک";
const DESCRIPTION =
  "همه‌ی آثار مرتضا فرحناک در شش فصل: هویت برند، هویت جشنواره، پوستر و تبلیغات، بسته‌بندی، UI/UX و هوش مصنوعی.";

export const Route = createFileRoute("/works/")({
  validateSearch: (search: Record<string, unknown>): { cat?: CategoryId } => {
    const cat = search["cat"];
    return isCategoryId(cat) ? { cat } : {};
  },
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: WorksPage,
});

const chip =
  "border px-4 py-2.5 text-sm font-bold transition-colors duration-300 hover:border-primary hover:text-primary";

function WorksPage() {
  const { cat } = Route.useSearch();
  const ref = useRef<HTMLDivElement>(null);
  const visible = cat ? works.filter((work) => work.category === cat) : works;
  const current = cat ? categories.find((category) => category.id === cat) : undefined;

  useGsap(ref, applyScrollMotion, [cat]);

  return (
    <div ref={ref} className="wrap pt-32 pb-24 md:pt-44 md:pb-36">
      <header className="mb-12 md:mb-20">
        <p className="label-latin mb-6 text-primary">{current ? current.latin : "All works"}</p>
        <MaskText
          key={cat ?? "all"}
          as="h1"
          text={current ? current.title : "همه‌ی آثار"}
          className="text-[clamp(2.75rem,9vw,8rem)] leading-[1.15] font-black"
        />
        <p data-reveal className="mt-6 max-w-xl leading-8 text-muted-foreground">
          {current
            ? current.blurb
            : "سی‌ونه اثر در شش فصل؛ از هویت برند و جشنواره تا بسته‌بندی، محصول دیجیتال و تجربه‌های هوش مصنوعی."}
        </p>
      </header>

      <nav aria-label="فیلتر فصل‌ها" className="mb-12 flex flex-wrap gap-2 md:mb-16 md:gap-3">
        <Link
          to="/works"
          search={{}}
          resetScroll={false}
          className={cn(
            chip,
            cat ? "border-border" : "border-foreground bg-foreground text-background",
          )}
        >
          همه
          <span className="mr-2 font-normal opacity-60">{faNumber(works.length)}</span>
        </Link>
        {categories.map((category) => {
          const count = works.filter((work) => work.category === category.id).length;
          const active = category.id === cat;
          return (
            <Link
              key={category.id}
              to="/works"
              search={{ cat: category.id }}
              resetScroll={false}
              className={cn(
                chip,
                active
                  ? "border-foreground bg-foreground text-background hover:text-background"
                  : "border-border",
              )}
            >
              {category.title}
              <span className="mr-2 font-normal opacity-60">{faNumber(count)}</span>
            </Link>
          );
        })}
      </nav>

      <ul className="grid gap-x-6 gap-y-14 sm:grid-cols-2 md:gap-x-10 md:gap-y-20 lg:grid-cols-3">
        {visible.map((work, index) => (
          <li key={work.slug} data-reveal>
            <WorkCard
              work={work}
              index={index + 1}
              sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 92vw"
              eager={index < 3}
            />
          </li>
        ))}
      </ul>
    </div>
  );
}
