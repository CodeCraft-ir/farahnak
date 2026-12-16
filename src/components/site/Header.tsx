import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";

import { cn } from "@/lib/utils";

const linkClass =
  "relative py-1 text-sm font-medium after:absolute after:right-0 after:bottom-0 after:h-px after:w-0 after:bg-primary after:transition-all after:duration-500 hover:after:w-full data-[status=active]:after:w-full";

/** Fixed top bar that steps aside while reading down and returns on scroll up. */
export function Header() {
  const [hidden, setHidden] = useState(false);
  const [raised, setRaised] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const current = window.scrollY;
      setRaised(current > 24);
      setHidden(current > last && current > 160);
      last = current;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[transform,background-color,border-color] duration-500 ease-out",
        hidden ? "-translate-y-full" : "translate-y-0",
        raised
          ? "border-b border-border bg-background/85 backdrop-blur-md"
          : "border-b border-transparent",
      )}
    >
      <div className="wrap grid h-16 grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-4 md:h-20">
        <Link to="/" className="min-w-0 truncate text-sm font-extrabold md:text-base">
          مرتضا فرحناک
        </Link>

        <Link
          to="/"
          aria-label="صفحه اصلی"
          className="flex items-center gap-1 font-display text-lg leading-none"
        >
          <span>M</span>
          <span className="h-6 w-px rotate-[24deg] bg-primary" />
          <span>F</span>
        </Link>

        <nav className="flex items-center justify-end gap-5 md:gap-9" aria-label="ناوبری اصلی">
          <Link to="/works" className={linkClass}>
            آثار
          </Link>
          <Link to="/about" className={linkClass}>
            درباره
          </Link>
          <a href="#contact" className={linkClass}>
            تماس
          </a>
        </nav>
      </div>
    </header>
  );
}
