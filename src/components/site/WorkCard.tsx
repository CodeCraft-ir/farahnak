import { Link } from "@tanstack/react-router";

import { coverOf, faNumber, type Work } from "@/data/works";
import { cn } from "@/lib/utils";

interface WorkCardProps {
  work: Work;
  index: number;
  sizes: string;
  className?: string;
  eager?: boolean;
}

/** Numbered project card in the style of the reference: number, name, hairline, image. */
export function WorkCard({ work, index, sizes, className, eager = false }: WorkCardProps) {
  const cover = coverOf(work);
  return (
    <Link
      to="/works/$slug"
      params={{ slug: work.slug }}
      data-cursor="مشاهده"
      className={cn("group block", className)}
    >
      <div className="grid grid-cols-[auto_minmax(0,1fr)] items-baseline gap-4">
        <span className="text-xl font-light text-muted-foreground tabular-nums">
          {faNumber(index, 2)}
        </span>
        <div className="min-w-0">
          <h3 className="truncate text-base font-extrabold md:text-lg">{work.title}</h3>
          <p className="truncate text-sm text-muted-foreground">{work.kind}</p>
        </div>
      </div>
      <span className="relative mt-4 block h-px bg-border">
        <span className="absolute top-0 right-0 h-0.5 w-8 bg-primary transition-all duration-700 ease-out group-hover:w-full" />
      </span>
      <div className="mt-4 aspect-4/5 overflow-hidden bg-card">
        <img
          src={cover.src}
          srcSet={cover.srcSet}
          sizes={sizes}
          width={cover.width}
          height={cover.height}
          alt={work.title}
          loading={eager ? "eager" : "lazy"}
          style={{ viewTransitionName: `work-${work.slug}` }}
          className="size-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
        />
      </div>
    </Link>
  );
}
