import type { ElementType } from "react";

import { cn } from "@/lib/utils";

interface MaskTextProps {
  text: string;
  as?: ElementType;
  className?: string;
}

/**
 * Splits text into words that rise from behind a mask when scrolled into view.
 * Words, not letters: splitting Persian by letter breaks the joined script.
 */
export function MaskText({ text, as: Tag = "p", className }: MaskTextProps) {
  const words = text.split(" ");
  return (
    <Tag data-mask className={cn(className)}>
      <span className="sr-only">{text}</span>
      {words.map((word, index) => (
        <span key={`${word}-${index}`} aria-hidden="true">
          <span className="mask-line">
            <span className="mask-inner inline-block">{word}</span>
          </span>
          {index < words.length - 1 ? " " : null}
        </span>
      ))}
    </Tag>
  );
}
