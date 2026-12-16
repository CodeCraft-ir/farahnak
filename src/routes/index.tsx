import { useRef } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Award } from "lucide-react";

import { CategoryList } from "@/components/site/CategoryList";
import { FeaturedWorks } from "@/components/site/FeaturedWorks";
import { Hero } from "@/components/site/Hero";
import { Marquee } from "@/components/site/Marquee";
import { MaskText } from "@/components/site/MaskText";
import { applyScrollMotion, useGsap } from "@/components/site/motion";
import { works } from "@/data/works";

const TITLE = "مرتضا فرحناک | دیزاینر و ایده‌پرداز";
const DESCRIPTION =
  "طراح گرافیک مستقل و ایده‌پرداز از ۱۳۹۰؛ هویت برند، هویت جشنواره، پوستر و تبلیغات، بسته‌بندی، UI/UX و پروژه‌های هوش مصنوعی.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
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
  component: Index,
});

const STATEMENT =
  "طراحی برای من از یک سؤال شروع می‌شود: این برند، این جشنواره یا این محصول قرار است چه چیزی را در ذهن مخاطب جا بگذارد؟ بقیه‌ی راه، پیدا کردن ساده‌ترین فرم برای همان جواب است.";

const SKILLS = [
  "طراحی و توسعه‌ی هویت برند",
  "طراحی تبلیغات محیطی و مجازی",
  "طراحی UI و UX",
  "طراحی بسته‌بندی و لیبل",
];

const TOOLS = ["Photoshop", "Illustrator", "Figma"];

const STATS = [
  { value: 1390, label: "آغاز کار حرفه‌ای" },
  { value: works.length, label: "اثر در این مجموعه" },
  { value: 2, label: "جایزه‌ی ملی و بین‌المللی" },
];

const AWARDS = [
  {
    title: "رتبه‌ی نخست بهترین طراحی پوستر",
    place: "سی‌وهفتمین جشنواره‌ی بین‌المللی تئاتر فجر، ۱۳۹۷",
  },
  {
    title: "مدال برنز A' Design Award ایتالیا",
    place: "بخش گرافیک دیزاین و ارتباط تصویری، ۱۳۹۴",
  },
];

const CLIENTS_A = [
  "باسلام",
  "زیلوکس",
  "شیگوار",
  "آوانتو",
  "میکامال",
  "ارگ شمعدانی",
  "زیباسازی شهرداری تهران",
  "بامانا",
  "آلپ",
  "کیان طب",
];

const CLIENTS_B = [
  "Dia Gold",
  "Nuetzling",
  "GrowBude",
  "Steckis",
  "Zilux",
  "صداوسیمای مرکز قم",
  "انجمن هنرهای نمایشی قم",
  "کیانیک تجارت آرا",
  "زاگرس",
  "املاین",
];

function ClientRow({ names }: { names: string[] }) {
  return (
    <>
      {names.map((name) => (
        <span key={name} className="flex items-center" dir="rtl">
          <span className="px-7 text-2xl font-extrabold whitespace-nowrap md:px-10 md:text-4xl">
            {name}
          </span>
          <span className="size-1.5 rounded-full bg-primary" />
        </span>
      ))}
    </>
  );
}

function Index() {
  const ref = useRef<HTMLDivElement>(null);
  useGsap(ref, applyScrollMotion, []);

  return (
    <div ref={ref}>
      <Hero />

      <section className="wrap py-24 md:py-40">
        <p className="label-latin mb-8 text-primary">Approach</p>
        <p
          data-scrub-words
          className="max-w-6xl text-2xl leading-[1.9] font-extrabold md:text-4xl md:leading-[1.8] lg:text-5xl lg:leading-[1.7]"
        >
          {STATEMENT.split(" ").map((word, index) => (
            <span key={`${word}-${index}`} className="word">
              {word}{" "}
            </span>
          ))}
        </p>
        <Link
          data-reveal
          to="/about"
          className="group mt-12 inline-flex items-center gap-3 text-sm font-bold text-primary"
        >
          بیشتر درباره‌ی من
          <ArrowLeft
            className="size-5 transition-transform duration-500 group-hover:-translate-x-2"
            strokeWidth={1.5}
          />
        </Link>
      </section>

      <FeaturedWorks />

      <CategoryList />

      <section className="wrap border-t border-border py-20 md:py-28">
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-0">
          <div className="lg:col-span-5 lg:pl-16">
            <p className="label-latin mb-5 text-primary">Skills &amp; toolkit</p>
            <MaskText
              as="h2"
              text="توانایی‌ها و ابزار"
              className="text-3xl font-black md:text-4xl"
            />
            <ul className="mt-10 space-y-6">
              {SKILLS.map((skill) => (
                <li key={skill} data-reveal>
                  <p className="text-base font-bold md:text-lg">{skill}</p>
                  <span data-line className="mt-3 block h-0.5 bg-primary" />
                </li>
              ))}
            </ul>
            <ul className="mt-10 flex flex-wrap gap-3">
              {TOOLS.map((tool) => (
                <li
                  key={tool}
                  data-reveal
                  className="label-latin border border-border px-4 py-3 text-foreground"
                >
                  {tool}
                </li>
              ))}
            </ul>
          </div>

          <div className="border-border lg:col-span-7 lg:border-r lg:pr-16">
            <p className="label-latin mb-5 text-primary">Impact &amp; experience</p>
            <MaskText as="h2" text="تجربه و اثر" className="text-3xl font-black md:text-4xl" />
            <dl className="mt-10 grid gap-8 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-x-reverse sm:divide-border">
              {STATS.map((stat) => (
                <div key={stat.label} data-reveal className="sm:px-6 sm:first:pr-0">
                  <dd
                    data-count={stat.value}
                    className="text-6xl leading-none font-extralight tabular-nums md:text-7xl"
                  >
                    {stat.value.toLocaleString("fa-IR", { useGrouping: false })}
                  </dd>
                  <dt className="mt-4 text-sm font-bold text-muted-foreground">{stat.label}</dt>
                </div>
              ))}
            </dl>

            <div data-reveal className="mt-12 border border-border p-7 md:p-9">
              <ul className="space-y-7">
                {AWARDS.map((award) => (
                  <li key={award.title} className="flex items-start gap-5">
                    <Award className="mt-1 size-8 shrink-0 text-primary" strokeWidth={1.25} />
                    <div>
                      <p className="text-lg font-extrabold">{award.title}</p>
                      <p className="mt-1 text-sm leading-7 text-muted-foreground">{award.place}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-border py-16 md:py-24">
        <div className="wrap mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="label-latin mb-5 text-primary">Worked with</p>
            <MaskText as="h2" text="تجربه‌ی همکاری" className="text-3xl font-black md:text-4xl" />
          </div>
          <Link
            data-reveal
            to="/works/$slug"
            params={{ slug: "logo-collection" }}
            className="group flex items-center gap-3 text-sm font-bold text-primary"
          >
            مجموعه‌ی نشانه‌ها
            <ArrowLeft
              className="size-5 transition-transform duration-500 group-hover:-translate-x-2"
              strokeWidth={1.5}
            />
          </Link>
        </div>
        <Marquee className="py-3">
          <ClientRow names={CLIENTS_A} />
        </Marquee>
        <Marquee reverse className="py-3 text-muted-foreground">
          <ClientRow names={CLIENTS_B} />
        </Marquee>
      </section>
    </div>
  );
}
