"use client";

import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("App error:", error);
  }, [error]);

  return (
    <div className="flex min-h-dvh flex-col items-center justify-center gap-4 p-8">
      <h1 className="text-xl font-bold">Something went wrong</h1>
      <p className="max-w-md text-center text-muted-foreground text-sm">
        {error.message}
      </p>
      <button
        type="button"
        onClick={reset}
        className="rounded-md border border-border bg-background px-4 py-2 text-sm font-medium hover:bg-muted"
      >
        Try again
      </button>
    </div>
  );
}
