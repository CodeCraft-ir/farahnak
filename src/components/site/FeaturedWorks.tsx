import { useRef } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

import { featuredSlugs, getWork, type Work } from "@/data/works";

import { MaskText } from "./MaskText";
import { useGsap } from "./motion";
import { WorkCard } from "./WorkCard";

const featured: Work[] = featuredSlugs.flatMap((slug) => {
  const work = getWork(slug);
  return work ? [work] : [];
});

/**
 * Selected works. On desktop the section pins and vertical scroll drives the row sideways;
 * on touch screens it is a plain swipeable row.
 */
export function FeaturedWorks() {
  const ref = useRef<HTMLElement>(null);

  useGsap(
    ref,
    (g, root) => {
      const media = g.matchMedia();
      media.add("(min-width: 1024px)", () => {
        const track = root.querySelector<HTMLElement>(".featured-track");
        const pin = root.querySelector<HTMLElement>(".featured-pin");
        if (!track || !pin) return;
        const distance = () => Math.max(track.scrollWidth - window.innerWidth, 0);
        const move = g.to(track, {
          // The page is right-to-left: the row starts at the right and travels right.
          x: distance,
          ease: "none",
          scrollTrigger: {
            trigger: pin,
            pin: true,
            scrub: 0.7,
            start: "top top",
            end: () => `+=${distance()}`,
            invalidateOnRefresh: true,
          },
        });
        g.fromTo(
          ".featured-progress",
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
              trigger: pin,
              start: "top top",
              end: () => `+=${distance()}`,
              scrub: true,
            },
          },
        );
        g.from(".featured-card", {
          yPercent: 14,
          autoAlpha: 0,
          duration: 1.1,
          ease: "expo.out",
          stagger: 0.08,
          scrollTrigger: { trigger: pin, start: "top 70%", once: true },
        });
        return () => move.kill();
      });
    },
    [],
  );

  return (
    <section ref={ref} className="bg-band">
      <div className="featured-pin flex flex-col justify-center overflow-hidden py-20 lg:h-svh lg:py-0">
        <div className="featured-track flex snap-x snap-mandatory gap-6 overflow-x-auto px-5 pb-4 md:gap-10 md:px-10 lg:w-max lg:snap-none lg:overflow-visible lg:px-16 lg:pb-0">
          <div className="flex w-[72vw] shrink-0 snap-start flex-col justify-between sm:w-80 lg:w-[20vw]">
            <div>
              <p className="label-latin mb-5 text-primary">Selected projects</p>
              <MaskText
                as="h2"
                text="آثار منتخب"
                className="text-4xl leading-tight font-black md:text-5xl"
              />
              <p data-reveal className="mt-6 max-w-60 leading-8 text-muted-foreground">
                گزیده‌ای از کارهایی که ایده، وضوح و اثرگذاری را کنار هم نشانده‌اند.
              </p>
            </div>
            <Link
              to="/works"
              className="group mt-10 flex items-center gap-3 text-sm font-bold text-primary"
            >
              همه‌ی آثار
              <ArrowLeft
                className="size-5 transition-transform duration-500 group-hover:-translate-x-2"
                strokeWidth={1.5}
              />
            </Link>
          </div>

          {featured.map((work, index) => (
            <WorkCard
              key={work.slug}
              work={work}
              index={index + 1}
              sizes="(min-width: 1024px) 24vw, (min-width: 640px) 320px, 72vw"
              className="featured-card w-[72vw] shrink-0 snap-start sm:w-80 lg:w-[23vw]"
            />
          ))}
        </div>

        <div className="wrap mt-10 hidden lg:block">
          <span className="block h-px bg-border">
            <span className="featured-progress block h-0.5 origin-right bg-primary" />
          </span>
        </div>
      </div>
    </section>
  );
}
