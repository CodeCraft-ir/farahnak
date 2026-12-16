import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

interface MarqueeProps {
  children: ReactNode;
  reverse?: boolean;
  className?: string;
}

/**
 * Endless decorative strip. Content is rendered twice so the loop has no seam;
 * the copy is hidden from assistive technology and the motion stops under reduced-motion.
 */
export function Marquee({ children, reverse = false, className }: MarqueeProps) {
  return (
    <div className={cn("overflow-hidden", className)} dir="ltr">
      <div className={reverse ? "marquee-track-reverse" : "marquee-track"}>
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}
