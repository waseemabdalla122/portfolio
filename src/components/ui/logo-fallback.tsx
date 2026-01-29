"use client";

import { useState } from "react";

function getInitials(name: string | undefined, maxLength = 3): string {
  if (!name || typeof name !== "string") return "?";
  return name
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => word[0])
    .join("")
    .toUpperCase()
    .slice(0, maxLength);
}

export function LogoFallback({
  src,
  alt = "",
  fallbackText = "",
}: {
  src: string | undefined;
  alt?: string;
  fallbackText?: string;
}) {
  const [error, setError] = useState(false);
  const initials = getInitials(fallbackText);
  const showImage = src && !error;

  if (!showImage) {
    return (
      <span
        className="size-8 md:size-10 flex shrink-0 items-center justify-center rounded-full border p-1 shadow ring-2 ring-border bg-muted text-muted-foreground text-xs font-semibold"
        aria-hidden
      >
        {initials}
      </span>
    );
  }

  return (
    <span className="size-8 md:size-10 flex shrink-0 items-center justify-center rounded-full border p-1 shadow ring-2 ring-border bg-muted/50 overflow-hidden">
      <img
        src={src}
        alt={alt}
        className="size-full object-contain"
        onError={() => setError(true)}
      />
    </span>
  );
}
