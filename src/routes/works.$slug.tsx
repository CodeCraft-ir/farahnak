import { useRef } from "react";
import { createFileRoute, Link, notFound, type ErrorComponentProps } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { MaskText } from "@/components/site/MaskText";
import { applyScrollMotion, useGsap } from "@/components/site/motion";
import {
  coverOf,
  faNumber,
  getCategory,
  getWork,
  nextWork,
  workImages,
  works,
} from "@/data/works";

export const Route = createFileRoute("/works/$slug")({
  loader: ({ params }) => {
    const work = getWork(params.slug);
    if (!work) throw notFound();
    return { title: work.title, summary: work.summary };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "اثر | مرتضا فرحناک" }, { name: "robots", content: "noindex" }] };
    }
    const title = `${loaderData.title} | مرتضا فرحناک`;
    return {
      meta: [
        { title },
        { name: "description", content: loaderData.summary },
        { property: "og:title", content: title },
        { property: "og:description", content: loaderData.summary },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: WorkPage,
  notFoundComponent: WorkNotFound,
  errorComponent: WorkError,
});

function WorkNotFound() {
  return (
    <div className="wrap flex min-h-[70svh] flex-col items-start justify-center pt-32">
      <h1 className="text-4xl font-black md:text-6xl">این اثر پیدا نشد</h1>
      <Link to="/works" className="mt-8 font-bold text-primary">
        بازگشت به همه‌ی آثار
      </Link>
    </div>
  );
}

function WorkError({ error }: ErrorComponentProps) {
  console.error(error);
  return (
    <div className="wrap flex min-h-[70svh] flex-col items-start justify-center pt-32">
      <h1 className="text-4xl font-black md:text-6xl">این صفحه بارگذاری نشد</h1>
      <Link to="/works" className="mt-8 font-bold text-primary">
        بازگشت به همه‌ی آثار
      </Link>
    </div>
  );
}

function WorkPage() {
  const { slug } = Route.useParams();
  const ref = useRef<HTMLElement>(null);
  useGsap(ref, applyScrollMotion, [slug]);

  const work = getWork(slug);
  if (!work) return <WorkNotFound />;

  const category = getCategory(work.category);
  const images = workImages(work.slug);
  const cover = coverOf(work);
  const gallery = images.filter((_, index) => index !== work.cover);
  const position = works.findIndex((item) => item.slug === work.slug) + 1;
  const next = nextWork(work.slug);
  const nextCover = coverOf(next);

  return (
    <article ref={ref} key={slug}>
      <header className="wrap pt-28 md:pt-40">
        <div className="flex flex-wrap items-center justify-between gap-4 text-sm">
          <Link
            to="/works"
            search={{ cat: work.category }}
            className="group flex items-center gap-3 font-bold text-primary"
          >
            <ArrowRight
              className="size-5 transition-transform duration-500 group-hover:translate-x-2"
              strokeWidth={1.5}
            />
            {category.title}
          </Link>
          <p className="text-muted-foreground tabular-nums">
            {faNumber(position, 2)} / {faNumber(works.length)}
          </p>
        </div>

        <MaskText
          as="h1"
          text={work.title}
          className="mt-10 text-[clamp(2.75rem,9.5vw,9rem)] leading-[1.15] font-black"
        />
        <p className="label-latin mt-4 text-right text-muted-foreground">{category.latin}</p>

        <div className="mt-12 grid gap-10 border-t border-border pt-10 lg:grid-cols-12">
          <p
            data-reveal
            className="text-xl leading-10 font-bold md:text-2xl md:leading-[2.2] lg:col-span-6"
          >
            {work.summary}
          </p>
          <dl className="grid gap-8 sm:grid-cols-2 lg:col-span-5 lg:col-start-8">
            <div data-reveal>
              <dt className="mb-4 text-xs font-bold text-primary">خدمات</dt>
              <dd>
                <ul className="space-y-2 leading-7">
                  {work.services.map((service) => (
                    <li key={service}>{service}</li>
                  ))}
                </ul>
              </dd>
            </div>
            <div data-reveal>
              <dt className="mb-4 text-xs font-bold text-primary">
                {work.collaborators ? "همکاران" : "نوع پروژه"}
              </dt>
              <dd>
                {work.collaborators ? (
                  <ul className="space-y-2 leading-7">
                    {work.collaborators.map((person) => (
                      <li key={person}>{person}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="leading-7">{work.kind}</p>
                )}
              </dd>
            </div>
          </dl>
        </div>
      </header>

      <div className="wrap mt-14 md:mt-20">
        <div className="overflow-hidden bg-card">
          <img
            src={cover.src}
            srcSet={cover.srcSet}
            sizes="(min-width: 1024px) 88vw, 94vw"
            width={cover.width}
            height={cover.height}
            alt={work.title}
            fetchPriority="high"
            style={{ viewTransitionName: `work-${work.slug}` }}
            className="mx-auto block max-h-[92svh] w-auto max-w-full"
          />
        </div>
      </div>

      {gallery.length > 0 ? (
        <div className="wrap mt-6 grid gap-6 md:mt-10 md:grid-cols-2 md:gap-10">
          {gallery.map((image, index) => {
            const wide = image.width / image.height > 1.9 || gallery.length === 1;
            return (
              <figure
                key={image.src}
                data-clip
                className={
                  wide
                    ? "overflow-hidden bg-card md:col-span-2"
                    : "self-start overflow-hidden bg-card"
                }
              >
                <img
                  src={image.src}
                  srcSet={image.srcSet}
                  sizes={wide ? "(min-width: 1024px) 88vw, 94vw" : "(min-width: 768px) 44vw, 94vw"}
                  width={image.width}
                  height={image.height}
                  alt={`${work.title}، تصویر ${faNumber(index + 2)}`}
                  loading="lazy"
                  className="block h-auto w-full"
                />
              </figure>
            );
          })}
        </div>
      ) : null}

      <Link
        to="/works/$slug"
        params={{ slug: next.slug }}
        data-cursor="بعدی"
        className="group mt-24 block border-t border-border bg-band md:mt-36"
      >
        <div className="wrap grid items-center gap-10 py-16 md:grid-cols-12 md:py-24">
          <div className="md:col-span-7">
            <p className="label-latin mb-6 text-primary">Next project</p>
            <p className="text-sm font-bold text-muted-foreground">اثر بعدی</p>
            <p className="mt-3 text-[clamp(2.25rem,7vw,6.5rem)] leading-[1.2] font-black transition-colors duration-500 group-hover:text-primary">
              {next.title}
            </p>
            <ArrowLeft
              className="mt-8 size-10 text-primary transition-transform duration-700 ease-out group-hover:-translate-x-4"
              strokeWidth={1}
            />
          </div>
          <div className="overflow-hidden bg-card md:col-span-4 md:col-start-9">
            <div className="aspect-4/5 overflow-hidden">
              <img
                src={nextCover.src}
                srcSet={nextCover.srcSet}
                sizes="(min-width: 768px) 30vw, 94vw"
                width={nextCover.width}
                height={nextCover.height}
                alt={next.title}
                loading="lazy"
                data-parallax="6"
                style={{ viewTransitionName: `work-${next.slug}` }}
                className="size-full scale-115 object-cover"
              />
            </div>
          </div>
        </div>
      </Link>
    </article>
  );
}
