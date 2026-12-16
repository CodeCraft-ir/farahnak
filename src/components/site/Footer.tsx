import { useRef } from "react";
import { ArrowLeft, ArrowUp, BadgeCheck, Mail, Phone } from "lucide-react";

import { MaskText } from "./MaskText";
import { applyScrollMotion, useGsap } from "./motion";

export const CONTACT = {
  email: "M.Farahnak@yahoo.com",
  phoneDisplay: "۰۹۱۲ ۸۷۹ ۲۱۴۱",
  phoneHref: "tel:+989128792141",
};

const items = [
  { icon: Mail, label: "ایمیل", value: CONTACT.email, href: `mailto:${CONTACT.email}`, ltr: true },
  { icon: Phone, label: "تلفن", value: CONTACT.phoneDisplay, href: CONTACT.phoneHref, ltr: true },
  {
    icon: BadgeCheck,
    label: "عضویت",
    value: "انجمن صنفی طراحان گرافیک ایران",
    href: null,
    ltr: false,
  },
];

/** Closing contact band, shown on every page. */
export function Footer() {
  const ref = useRef<HTMLElement>(null);
  useGsap(ref, applyScrollMotion, []);

  return (
    <footer ref={ref} id="contact" className="bg-band">
      <div className="wrap grid gap-12 py-20 md:py-28 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <p className="label-latin mb-5 text-primary">Let&apos;s connect</p>
          <MaskText
            as="h2"
            text="بیایید همکاری کنیم"
            className="text-4xl leading-tight font-black md:text-6xl"
          />
          <span data-line className="mt-6 block h-0.5 w-16 bg-primary" />
          <p data-reveal className="mt-6 max-w-xs leading-8 text-muted-foreground">
            برای هویت برند، تبلیغات، بسته‌بندی و طراحی محصول دیجیتال در دسترسم.
          </p>
        </div>

        <ul className="flex flex-col justify-center gap-7 border-border lg:col-span-4 lg:border-r lg:pr-10">
          {items.map(({ icon: Icon, label, value, href, ltr }) => (
            <li key={label} data-reveal className="flex items-start gap-4">
              <Icon className="mt-1 size-6 shrink-0 text-primary" strokeWidth={1.25} />
              <div className="min-w-0">
                <p className="text-xs font-bold text-muted-foreground">{label}</p>
                {href ? (
                  <a
                    href={href}
                    dir={ltr ? "ltr" : undefined}
                    className="mt-1 block truncate text-base font-medium transition-colors hover:text-primary md:text-lg"
                  >
                    {value}
                  </a>
                ) : (
                  <p className="mt-1 text-base font-medium md:text-lg">{value}</p>
                )}
              </div>
            </li>
          ))}
        </ul>

        <div className="lg:col-span-4 lg:flex lg:justify-end">
          <a
            data-reveal
            data-cursor="نامه"
            href={`mailto:${CONTACT.email}`}
            className="group relative flex aspect-square w-full max-w-72 flex-col justify-between overflow-hidden border border-primary p-7 transition-colors duration-500 hover:text-primary-foreground"
          >
            <span className="absolute inset-0 origin-bottom scale-y-0 bg-primary transition-transform duration-500 ease-out group-hover:scale-y-100" />
            <span className="relative text-2xl leading-snug font-extrabold">
              بیایید
              <br />
              چیزی ماندگار
              <br />
              بسازیم
            </span>
            <ArrowLeft
              className="relative size-7 self-end text-primary transition-all duration-500 group-hover:-translate-x-2 group-hover:text-primary-foreground"
              strokeWidth={1.25}
            />
          </a>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="wrap flex flex-wrap items-center justify-between gap-3 py-6 text-xs text-muted-foreground">
          <p>© ۱۴۰۵ مرتضا فرحناک</p>
          <p className="label-latin hidden sm:block">Designer — Ideator</p>
          <a href="#top" className="flex items-center gap-2 transition-colors hover:text-primary">
            بازگشت به بالا
            <ArrowUp className="size-4" strokeWidth={1.5} />
          </a>
        </div>
      </div>
    </footer>
  );
}
