import { useRef } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

import { MaskText } from "@/components/site/MaskText";
import { applyScrollMotion, useGsap } from "@/components/site/motion";
import { publicUrl } from "@/lib/public-url";

const TITLE = "درباره | مرتضا فرحناک";
const DESCRIPTION =
  "مرتضا فرحناک، متولد ۱۳۶۹؛ طراح گرافیک مستقل و ایده‌پرداز از ۱۳۹۰ و عضو رسمی انجمن صنفی طراحان گرافیک ایران. جوایز، سوابق کاری و تدریس.";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

interface Row {
  title: string;
  meta: string;
}

const EXPERIENCE: Row[] = [
  { title: "طراح ارشد گرافیک و UI/UX، شرکت باسلام", meta: "۱۳۹۹ تا ۱۴۰۰ و ۱۴۰۲ تا ۱۴۰۳" },
  { title: "مدیر هنری چهار دوره جشنواره‌ی تئاتر استانی قم", meta: "۱۳۹۸ تا ۱۴۰۳" },
  { title: "طراح گرافیک، شرکت تبلیغاتی فورمایند", meta: "۱۳۹۷ تا ۱۳۹۹" },
];

const TEACHING: Row[] = [
  { title: "دانشگاه هنر و اندیشه‌ی اسلامی استان قم", meta: "۱۴۰۲ تا ۱۴۰۵" },
  { title: "جهاد دانشگاهی استان قم", meta: "۱۴۰۲" },
  { title: "هنرستان هنرهای زیبای استان قم", meta: "۱۴۰۰ تا ۱۴۰۳" },
];

const AWARDS: Row[] = [
  {
    title: "رتبه‌ی نخست بهترین طراحی پوستر، سی‌وهفتمین جشنواره‌ی بین‌المللی تئاتر فجر",
    meta: "۱۳۹۷",
  },
  {
    title: "مدال برنز A' Design Award ایتالیا، بخش گرافیک دیزاین و ارتباط تصویری",
    meta: "۱۳۹۴",
  },
];

const COLLABORATIONS = [
  "استارتاپ‌ها: بامانا، املاین، میوه، زولبیا",
  "شرکت‌ها: شیگوار، آلپ، کیانیک تجارت آرا، آوانتو، کیان طب، زاگرس",
  "زیباسازی شهرداری تهران، صداوسیمای مرکز قم، میکامال، ارگ شمعدانی",
  "انجمن هنرهای نمایشی استان قم و گروه‌های نمایشی",
  "کسب‌وکارها: Zilux، Dia Gold، Nuetzling، GrowBude، Steckis",
];

const FACTS = [
  {
    label: "توانایی‌ها",
    items: ["هویت برند", "تبلیغات محیطی و مجازی", "UI و UX", "بسته‌بندی و لیبل"],
  },
  { label: "نرم‌افزار", items: ["فتوشاپ", "ایلستریتور", "فیگما"] },
  { label: "زبان‌ها", items: ["فارسی (زبان مادری)", "انگلیسی (پیشرفته)"] },
  { label: "علاقه‌مندی‌ها", items: ["عکاسی", "سفر", "موسیقی", "تئاتر"] },
];

function Section({ latin, title, rows }: { latin: string; title: string; rows: Row[] }) {
  return (
    <section className="grid gap-8 border-t border-border py-14 md:py-20 lg:grid-cols-12">
      <div className="lg:col-span-4">
        <p className="label-latin mb-4 text-primary">{latin}</p>
        <MaskText as="h2" text={title} className="text-3xl font-black md:text-4xl" />
      </div>
      <ul className="lg:col-span-8">
        {rows.map((row) => (
          <li
            key={row.title}
            data-reveal
            className="grid gap-2 border-b border-border py-6 first:pt-0 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-baseline sm:gap-8"
          >
            <p className="text-lg leading-8 font-bold md:text-xl">{row.title}</p>
            <p className="text-sm text-muted-foreground tabular-nums">{row.meta}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

function AboutPage() {
  const ref = useRef<HTMLDivElement>(null);
  useGsap(ref, applyScrollMotion, []);

  return (
    <div ref={ref} className="wrap pt-32 pb-24 md:pt-44 md:pb-36">
      <header className="grid items-end gap-12 pb-16 md:pb-24 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="label-latin mb-6 text-primary">About</p>
          <MaskText
            as="h1"
            text="اول ایده، بعد فرم"
            className="text-[clamp(2.75rem,9vw,8rem)] leading-[1.15] font-black"
          />
          <p
            data-reveal
            className="mt-10 max-w-xl text-xl leading-10 font-bold md:text-2xl md:leading-[2.2]"
          >
            مرتضا فرحناک هستم، متولد ۱۳۶۹. از سال ۱۳۹۰ به‌عنوان طراح گرافیک مستقل و ایده‌پرداز کار
            می‌کنم و عضو رسمی انجمن صنفی طراحان گرافیک ایران هستم.
          </p>
          <Link
            data-reveal
            to="/works"
            className="group mt-10 inline-flex items-center gap-3 text-sm font-bold text-primary"
          >
            دیدن آثار
            <ArrowLeft
              className="size-5 transition-transform duration-500 group-hover:-translate-x-2"
              strokeWidth={1.5}
            />
          </Link>
        </div>
        <div className="relative mx-auto w-full max-w-sm lg:col-span-4 lg:col-start-9">
          <span className="absolute -top-6 -left-6 size-40 rounded-full bg-primary" data-reveal />
          <figure data-clip className="relative overflow-hidden bg-card">
            <img
              src={publicUrl("/media/about-portrait.webp")}
              width={619}
              height={619}
              alt="مرتضا فرحناک"
              fetchPriority="high"
              className="block w-full"
            />
          </figure>
        </div>
      </header>

      <Section latin="Awards" title="مهم‌ترین جوایز" rows={AWARDS} />

      <figure data-clip className="mb-14 overflow-hidden bg-card md:mb-20">
        <img
          src={publicUrl("/media/adesign-award.webp")}
          width={1600}
          height={1063}
          alt="گواهی و مدارک A' Design Award مرتضا فرحناک"
          loading="lazy"
          className="block w-full"
        />
      </figure>

      <Section latin="Experience" title="تجربه‌ی کاری" rows={EXPERIENCE} />
      <Section latin="Teaching" title="تدریس" rows={TEACHING} />

      <section className="grid gap-8 border-t border-border py-14 md:py-20 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="label-latin mb-4 text-primary">Collaborations</p>
          <MaskText as="h2" text="تجربه‌ی همکاری" className="text-3xl font-black md:text-4xl" />
        </div>
        <ul className="lg:col-span-8">
          {COLLABORATIONS.map((line) => (
            <li
              key={line}
              data-reveal
              className="border-b border-border py-5 text-lg leading-8 first:pt-0"
            >
              {line}
            </li>
          ))}
        </ul>
      </section>

      <section className="grid gap-10 border-t border-border pt-14 sm:grid-cols-2 md:pt-20 lg:grid-cols-4">
        {FACTS.map((fact) => (
          <div key={fact.label} data-reveal>
            <h2 className="mb-5 text-xs font-bold text-primary">{fact.label}</h2>
            <ul className="space-y-2 leading-8">
              {fact.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </section>
    </div>
  );
}
