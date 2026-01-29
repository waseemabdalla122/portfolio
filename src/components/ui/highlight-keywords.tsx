"use client";

import { useMemo } from "react";
import { cn } from "@/lib/utils";

/**
 * Highlights recruiter-friendly keywords in text with subtle, on-style emphasis.
 * Matches are case-insensitive; longest keywords are matched first to avoid partial overlaps.
 */
export function HighlightKeywords({
  text,
  keywords,
  className,
  highlightClassName,
}: {
  text: string;
  keywords: string[];
  className?: string;
  highlightClassName?: string;
}) {
  const parts = useMemo(() => {
    if (!keywords.length) return [{ text, match: false }];

    const sorted = [...keywords].filter(Boolean).sort((a, b) => b.length - a.length);
    const regex = new RegExp(
      `(${sorted.map((k) => k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`,
      "gi"
    );

    const result: { text: string; match: boolean }[] = [];
    let lastIndex = 0;
    let m: RegExpExecArray | null;

    const re = new RegExp(regex.source, "gi");
    while ((m = re.exec(text)) !== null) {
      if (m.index > lastIndex) {
        result.push({ text: text.slice(lastIndex, m.index), match: false });
      }
      result.push({ text: m[1], match: true });
      lastIndex = re.lastIndex;
    }
    if (lastIndex < text.length) {
      result.push({ text: text.slice(lastIndex), match: false });
    }
    return result.length ? result : [{ text, match: false }];
  }, [text, keywords]);

  // Typography-only emphasis: same color as context, semibold so keywords read as important without a highlighter look
  const defaultHighlight = "font-semibold";

  return (
    <span className={cn("inline", className)}>
      {parts.map((part, i) =>
        part.match ? (
          <span
            key={i}
            className={cn(defaultHighlight, highlightClassName)}
            data-keyword
          >
            {part.text}
          </span>
        ) : (
          <span key={i}>{part.text}</span>
        )
      )}
    </span>
  );
}
