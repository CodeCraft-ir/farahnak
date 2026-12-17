import manifest from "./works-manifest.json";
import { publicUrl } from "@/lib/public-url";

export type CategoryId = "brand" | "festival" | "advertising" | "packaging" | "uiux" | "ai";

export interface Category {
  id: CategoryId;
  title: string;
  latin: string;
  blurb: string;
}

export const categories: Category[] = [
  {
    id: "brand",
    title: "هویت و تجربه برند",
    latin: "Brand Identity",
    blurb: "نشانه، رنگ، الگو و هر نقطه‌ای که برند دیده می‌شود.",
  },
  {
    id: "festival",
    title: "هویت بصری جشنواره",
    latin: "Festival Identity",
    blurb: "از پوستر و تندیس تا فضای برگزاری، با یک زبان واحد.",
  },
  {
    id: "advertising",
    title: "پوستر و تبلیغات",
    latin: "Poster & Advertising",
    blurb: "ایده، شعار و تصویر برای کمپین‌های تجاری و فرهنگی.",
  },
  {
    id: "packaging",
    title: "بسته‌بندی",
    latin: "Packaging",
    blurb: "بسته‌هایی که در قفسه از دور شناخته می‌شوند.",
  },
  {
    id: "uiux",
    title: "رابط و تجربه کاربری",
    latin: "UI / UX",
    blurb: "اپلیکیشن و لندینگ‌هایی که برای رشد محصول طراحی شده‌اند.",
  },
  {
    id: "ai",
    title: "هوش مصنوعی",
    latin: "AI Experiments",
    blurb: "پروژه‌های تجربی تصویرسازی با هوش مصنوعی.",
  },
];

export interface Work {
  slug: string;
  category: CategoryId;
  title: string;
  /** One-line label shown under the title on cards. */
  kind: string;
  summary: string;
  services: string[];
  collaborators?: string[];
  /** Index into the image manifest used as the cover. */
  cover: number;
}

export const works: Work[] = [
  // هویت و تجربه برند
  {
    slug: "zilux",
    category: "brand",
    title: "زیلوکس",
    kind: "طلا و جواهرات",
    summary:
      "هویت بصری برند طلا و جواهرات زیلوکس با شعار «درخششی شایسته‌ی شما»؛ از لوگوتایپ دوزبانه تا بسته‌بندی و تبلیغات محیطی.",
    services: [
      "لوگوتایپ فارسی و انگلیسی",
      "پالت رنگی",
      "پترن",
      "ست اداری",
      "بسته‌بندی",
      "تبلیغات مجازی و محیطی",
    ],
    cover: 2,
  },
  {
    slug: "nahan-cafe-gallery",
    category: "brand",
    title: "کافه گالری نهان",
    kind: "کافه و گالری",
    summary:
      "نشانه و لوگوتایپی که از دل یک ساختار هندسی بیرون آمده و روی منو، تابلو و نسخه‌ی دیجیتال یکدست می‌نشیند.",
    services: ["لوگو و لوگوتایپ فارسی", "پالت رنگی", "منوی چاپی", "منوی دیجیتال", "تابلوی بیرونی"],
    cover: 1,
  },
  {
    slug: "shaghayegh-art-house",
    category: "brand",
    title: "خانه هنر شقایق",
    kind: "مرکز هنری",
    summary:
      "نشان و لوگوتایپ فارسی خانه هنر شقایق، همراه با الگو و رنگ‌هایی که در فضای مجازی و فضای واقعی ادامه پیدا می‌کنند.",
    services: ["نشان و لوگوتایپ فارسی", "پالت رنگی", "پترن", "تبلیغات مجازی"],
    cover: 2,
  },
  {
    slug: "arg-shamdani",
    category: "brand",
    title: "ارگ شمعدانی",
    kind: "مجتمع گردشگری",
    summary:
      "هویت کامل یک مجتمع گردشگری؛ از لوگو و الگو تا بسته‌بندی، تابلوهای راهنما، منو و کمپین محیطی دو مرحله‌ای.",
    services: [
      "لوگو و لوگوتایپ",
      "پالت رنگی",
      "پترن",
      "ست اداری",
      "بسته‌بندی",
      "تابلوی راهنما",
      "منو",
      "تبلیغات محیطی (تیزینگ و ریویل)",
    ],
    collaborators: ["محمد قاسمی (مدیر پروژه)", "رضا عیوضی (کپی‌رایتر)"],
    cover: 1,
  },
  {
    slug: "shigvar",
    category: "brand",
    title: "شیگوار",
    kind: "محصولات غذایی",
    summary:
      "لوگو و لوگوتایپ دوزبانه‌ی شیگوار و خانواده‌ای از بسته‌بندی‌ها که در قفسه‌ی فروشگاه یک صدا دارند.",
    services: ["لوگو و لوگوتایپ فارسی و انگلیسی", "بسته‌بندی زیپ‌کیپ مسقطی", "بسته‌بندی نبات"],
    cover: 2,
  },
  {
    slug: "logo-collection",
    category: "brand",
    title: "مجموعه نشانه‌ها",
    kind: "۲۵ لوگو و لوگوتایپ",
    summary:
      "گزیده‌ای از نشانه‌ها و لوگوتایپ‌های طراحی‌شده برای برندها، استودیوها و کسب‌وکارهای ایرانی و اروپایی.",
    services: ["طراحی نشانه", "لوگوتایپ فارسی", "لوگوتایپ لاتین"],
    cover: 0,
  },

  // هویت بصری جشنواره
  {
    slug: "qom-theater-festival-21",
    category: "festival",
    title: "بیست‌ویکمین جشنواره تئاتر قم",
    kind: "جشنواره استانی تئاتر",
    summary:
      "لوگوی جشنواره و سه پوستر برای بخش اصلی، نمایشگاه پوستر و نمایشگاه عکس، به‌همراه تندیس و اقلام برگزاری.",
    services: [
      "لوگوی جشنواره",
      "سه پوستر",
      "تندیس",
      "تقویم جشنواره",
      "لوح تقدیر",
      "کارت کادر برگزاری",
    ],
    cover: 1,
  },
  {
    slug: "qom-theater-festival-22",
    category: "festival",
    title: "بیست‌ودومین جشنواره تئاتر قم",
    kind: "جشنواره استانی تئاتر",
    summary: "نقابی طلایی روی زمینه‌ی آبی که از پوستر تا تندیس، فتوکال و ورودی سالن تکرار می‌شود.",
    services: ["پوستر", "تندیس", "لوح تقدیر", "فتوکال", "تبلیغات محیطی و مجازی"],
    cover: 1,
  },
  {
    slug: "qom-theater-festival-24",
    category: "festival",
    title: "بیست‌وچهارمین جشنواره تئاتر قم",
    kind: "جشنواره استانی تئاتر",
    summary:
      "سه پوستر هم‌خانواده برای بخش اصلی، خیابانی و عکاسی، و هویتی که تا تندیس و کارت‌ها امتداد دارد.",
    services: [
      "پوستر بخش اصلی، خیابانی و عکاسی",
      "تندیس",
      "لوح تقدیر",
      "فتوکال",
      "تبلیغات محیطی و مجازی",
    ],
    cover: 4,
  },
  {
    slug: "qom-theater-festival-25",
    category: "festival",
    title: "بیست‌وپنجمین جشنواره تئاتر قم",
    kind: "جشنواره استانی تئاتر",
    summary:
      "پوسترهای بخش صحنه‌ای و خیابانی با پرده‌ی سرخ تئاتر، و تندیسی که از همان نشانه ساخته شده است.",
    services: [
      "پوسترهای بخش صحنه‌ای و خیابانی",
      "تندیس",
      "لوح تقدیر",
      "فتوکال",
      "تبلیغات محیطی و مجازی",
    ],
    cover: 2,
  },
  {
    slug: "ziarat-playwriting-festival",
    category: "festival",
    title: "جشنواره نمایشنامه‌نویسی زیارت",
    kind: "جشنواره سراسری",
    summary:
      "کاغذ تاخورده و نقش کاشی، تصویر اصلی جشنواره‌ای درباره‌ی نوشتن؛ روی پوستر، تندیس و فتوکال.",
    services: ["پوستر", "تندیس", "لوح تقدیر", "فتوکال", "تبلیغات محیطی و مجازی"],
    cover: 1,
  },

  // پوستر و تبلیغات
  {
    slug: "alo-kish",
    category: "advertising",
    title: "alo کیش",
    kind: "تبلیغات محیطی",
    summary: "معرفی شعبه‌ی کیش برند alo در میکامال، با جزیره‌ای که خودِ نام برند است.",
    services: ["بیلبورد ۳ در ۴", "سازه‌ی افقی ۱٫۶ در ۷٫۵"],
    cover: 1,
  },
  {
    slug: "nab-steel",
    category: "advertising",
    title: "ناب استیل",
    kind: "تبلیغات محیطی",
    summary: "استرابورد تبلیغاتی ناب استیل با شعار «میزبان لحظه‌های ناب».",
    services: ["ایده و شعار", "طراحی استرابورد"],
    cover: 1,
  },
  {
    slug: "sina-bank",
    category: "advertising",
    title: "همراه‌بانک سینا",
    kind: "کمپین تبلیغاتی",
    summary: "«این شعبده نیست، همراه‌بانک سیناست»؛ کمپین معرفی نرم‌افزار همراه‌بانک سینا.",
    services: ["استراتژی", "شعار", "طراحی گرافیک تبلیغات"],
    cover: 2,
  },
  {
    slug: "asroon-steel",
    category: "advertising",
    title: "آهن و فولاد آسرون",
    kind: "کمپین محیطی",
    summary: "«فولادین شدیم»؛ کمپینی که عددها را از جنس فولاد ساخت.",
    services: ["استراتژی", "شعار", "طراحی گرافیک تبلیغات"],
    cover: 1,
  },
  {
    slug: "bagh-angoor",
    category: "advertising",
    title: "جشنواره باغ انگور باسلام",
    kind: "کی‌ویژوال کمپین",
    summary: "کی‌ویژوال کمپین باغ انگور با شعار «مستقیم از باغدار بخر».",
    services: ["کی‌ویژوال کمپین"],
    cover: 0,
  },
  {
    slug: "accordion-concerts",
    category: "advertising",
    title: "کنسرت‌های آکاردئون",
    kind: "پوستر کنسرت",
    summary: "پوستر کنسرت مهدی مقدم در تهران و کنسرت گروه کماکان در اردبیل.",
    services: ["طراحی پوستر"],
    cover: 2,
  },
  {
    slug: "iranian-goods",
    category: "advertising",
    title: "حمایت از کالای ایرانی",
    kind: "سازمان استاندارد ایران",
    summary: "مجموعه پوسترهای حمایت از کالای ایرانی برای سازمان استاندارد ایران.",
    services: ["ایده‌پردازی", "طراحی پوستر"],
    cover: 1,
  },
  {
    slug: "tehran-nowruz",
    category: "advertising",
    title: "نوروز شهرداری تهران",
    kind: "کمپین شهری",
    summary:
      "کمپین تبلیغات شهری نوروز با شعارهای «نوروز، وقت باهم بودن» و «بهاران تهران»، با نشانه‌های شاخص شهر.",
    services: ["کمپین تبلیغات شهری"],
    cover: 1,
  },
  {
    slug: "judiciary-campaign",
    category: "advertising",
    title: "کمپین قوه قضاییه",
    kind: "کمپین شهری",
    summary: "کمپین تبلیغات شهری قوه قضاییه با هدف فرهنگ‌سازی عمومی.",
    services: ["کمپین تبلیغات شهری"],
    cover: 2,
  },
  {
    slug: "blisters",
    category: "advertising",
    title: "Blisters (تاول‌ها)",
    kind: "پوستر فیلم کوتاه",
    summary: "داستان دختر شمع‌سازی که برای گذران زندگی، از مادر پیر و بیمارش سوءاستفاده می‌کند.",
    services: ["پوستر فیلم"],
    cover: 1,
  },
  {
    slug: "sort-the-photos",
    category: "advertising",
    title: "عکس‌ها رو مرتب کن",
    kind: "پوستر فیلم کوتاه",
    summary:
      "داستان پیرزنی مبتلا به آلزایمر که نوه‌اش می‌خواهد با تکنولوژی خوشحالش کند، اما حال مادربزرگ بدتر می‌شود.",
    services: ["پوستر فیلم"],
    cover: 2,
  },
  {
    slug: "poster-collection",
    category: "advertising",
    title: "مجموعه پوسترها",
    kind: "تئاتر، فیلم و رویداد",
    summary: "گزیده‌ای از پوسترهای فرهنگی طراحی‌شده برای تئاتر، فیلم و رویدادها.",
    services: ["طراحی پوستر"],
    cover: 0,
  },

  // بسته‌بندی
  {
    slug: "avanto",
    category: "packaging",
    title: "آوانتو",
    kind: "محلول‌های تقویت خاک",
    summary:
      "یونیفرم لیبل، ساشه، جعبه و کارتن؛ هر عنصر با رنگ شناخته‌شده‌اش در بازار، و ترکیب چند رنگ برای محصولات چندعنصری.",
    services: ["لیبل", "ساشه", "جعبه", "کارتن"],
    cover: 2,
  },
  {
    slug: "elham-lavashak",
    category: "packaging",
    title: "لواشک الهام",
    kind: "Fruity Bar",
    summary: "یونیفرم بسته‌بندی لواشک در طعم‌های مختلف؛ هر طعم با حرف اول میوه‌اش.",
    services: ["یونیفرم بسته‌بندی"],
    cover: 0,
  },
  {
    slug: "ausisalt",
    category: "packaging",
    title: "آسیسالت",
    kind: "نمک دریایی",
    summary: "بسته‌بندی نمک آسیسالت برای بازار اروپا و بازار حاشیه‌ی خلیج فارس.",
    services: ["طراحی بسته‌بندی"],
    cover: 2,
  },
  {
    slug: "si-gol-honey",
    category: "packaging",
    title: "عسل سی‌گل",
    kind: "پارس خمین",
    summary: "یونیفرم لیبل عسل سی‌گل پارس خمین در اندازه‌های مختلف.",
    services: ["یونیفرم لیبل"],
    cover: 0,
  },
  {
    slug: "tamland",
    category: "packaging",
    title: "تام‌لند",
    kind: "خشکبار",
    summary: "یونیفرم کاور محصولات خشکبار تام‌لند.",
    services: ["یونیفرم کاور"],
    cover: 1,
  },

  // UI UX
  {
    slug: "bamana",
    category: "uiux",
    title: "اپ بامانا",
    kind: "اپلیکیشن موبایل",
    summary: "طراحی رابط و تجربه‌ی کاربری اپلیکیشن بامانا.",
    services: ["طراحی UI", "طراحی UX"],
    cover: 0,
  },
  {
    slug: "basalam-group-buy",
    category: "uiux",
    title: "خرید گروهی باسلام",
    kind: "صفحه‌ی محصول",
    summary: "طراحی رابط و تجربه‌ی کاربری صفحه‌ی خرید گروهی، با هدف رشد محصول.",
    services: ["طراحی UI", "طراحی UX"],
    cover: 0,
  },
  {
    slug: "basalam-summer-festival",
    category: "uiux",
    title: "جشنواره تابستان باسلام",
    kind: "لندینگ کمپین",
    summary: "طراحی رابط کاربری لندینگ جشنواره‌ی تابستان باسلام.",
    services: ["طراحی UI لندینگ"],
    cover: 0,
  },
  {
    slug: "basalam-ramadan-teaser",
    category: "uiux",
    title: "رمضان باسلام، پیش از کمپین",
    kind: "لندینگ کمپین",
    summary: "«باسلام به روی ماه رمضان»؛ لندینگ شمارش معکوس، پیش از شروع کمپین.",
    services: ["طراحی UI لندینگ"],
    cover: 0,
  },
  {
    slug: "basalam-ramadan",
    category: "uiux",
    title: "رمضان باسلام، شروع کمپین",
    kind: "لندینگ کمپین",
    summary: "«شهرو چراغونی کنیم»؛ لندینگ اصلی کمپین رمضان باسلام.",
    services: ["طراحی UI لندینگ"],
    cover: 0,
  },
  {
    slug: "basalam-first-of-month",
    category: "uiux",
    title: "خرید اول ماه باسلام",
    kind: "لندینگ کمپین",
    summary: "لندینگ خرید اول ماه؛ «در غرفه‌های برتر سبد خریدتان را پر کنید».",
    services: ["طراحی UI لندینگ"],
    cover: 0,
  },

  // هوش مصنوعی
  {
    slug: "cartier-watch",
    category: "ai",
    title: "ساعت کارتیه",
    kind: "پروژه تجربی",
    summary: "مجسمه‌های برنزی کلاسیک، با ساعت کارتیه بر مچ.",
    services: ["تصویرسازی با هوش مصنوعی"],
    cover: 1,
  },
  {
    slug: "cartier-bag",
    category: "ai",
    title: "کیف کارتیه",
    kind: "پروژه تجربی",
    summary: "کیف کارتیه بر دوش تندیس‌های برنزی.",
    services: ["تصویرسازی با هوش مصنوعی"],
    cover: 1,
  },
  {
    slug: "cartier-glasses",
    category: "ai",
    title: "عینک کارتیه",
    kind: "پروژه تجربی",
    summary: "سردیس‌های برنزی با عینک آفتابی کارتیه.",
    services: ["تصویرسازی با هوش مصنوعی"],
    cover: 1,
  },
  {
    slug: "van-cleef-alhambra",
    category: "ai",
    title: "الحمرا، ون کلیف",
    kind: "پروژه تجربی",
    summary: "کالکشن الحمرای ون کلیف روی تندیس‌های مرمری.",
    services: ["تصویرسازی با هوش مصنوعی"],
    cover: 1,
  },
  {
    slug: "medusa",
    category: "ai",
    title: "مدوسا با مارهای طلایی",
    kind: "پروژه تجربی",
    summary: "مدوسای مرمری، با مارهایی از طلا.",
    services: ["تصویرسازی با هوش مصنوعی"],
    cover: 1,
  },
];

export const featuredSlugs = [
  "zilux",
  "qom-theater-festival-22",
  "nab-steel",
  "ausisalt",
  "arg-shamdani",
  "basalam-ramadan",
  "cartier-watch",
  "shigvar",
];

interface ManifestEntry {
  w: number;
  h: number;
  widths: number[];
}

export interface WorkImage {
  src: string;
  srcSet: string;
  width: number;
  height: number;
}

const imageManifest = manifest as Record<string, ManifestEntry[]>;

function toImage(slug: string, index: number, entry: ManifestEntry): WorkImage {
  const id = String(index).padStart(2, "0");
  const widths = entry.widths;
  const largest = widths[widths.length - 1] ?? entry.w;
  return {
    src: publicUrl(`/works/${slug}/${id}-${largest}.webp`),
    srcSet: widths
      .map((w) => `${publicUrl(`/works/${slug}/${id}-${w}.webp`)} ${w}w`)
      .join(", "),
    width: entry.w,
    height: entry.h,
  };
}

export function workImages(slug: string): WorkImage[] {
  return (imageManifest[slug] ?? []).map((entry, index) => toImage(slug, index, entry));
}

export function coverOf(work: Work): WorkImage {
  const images = workImages(work.slug);
  const cover = images[work.cover] ?? images[0];
  if (!cover) throw new Error(`No images for work "${work.slug}"`);
  return cover;
}

export function getWork(slug: string): Work | undefined {
  return works.find((work) => work.slug === slug);
}

export function getCategory(id: CategoryId): Category {
  const category = categories.find((item) => item.id === id);
  if (!category) throw new Error(`Unknown category "${id}"`);
  return category;
}

/** The work that follows `slug` in portfolio order, wrapping to the first. */
export function nextWork(slug: string): Work {
  const index = works.findIndex((work) => work.slug === slug);
  const next = works[(index + 1) % works.length];
  if (!next) throw new Error("No works defined");
  return next;
}

export function isCategoryId(value: unknown): value is CategoryId {
  return categories.some((category) => category.id === value);
}

const FA_DIGITS = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];

/** Formats a number with Persian digits, without thousands separators. */
export function faNumber(value: number, pad = 0): string {
  return String(Math.round(value))
    .padStart(pad, "0")
    .replace(/\d/g, (d) => FA_DIGITS[Number(d)] ?? d);
}
