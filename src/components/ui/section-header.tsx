import { cn } from "@/lib/utils";

export function SectionHeader({
  label,
  title,
  className,
  titleClassName,
}: {
  label: string;
  title: string;
  className?: string;
  titleClassName?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-y-3", className)}>
      <div className="flex items-center w-full">
        <div className="flex-1 h-px bg-gradient-to-r from-transparent via-border to-border/50" />
        <div className="border border-primary/30 bg-primary/10 text-primary px-4 py-1.5 rounded-full shrink-0">
          <span className="text-sm font-medium">{label}</span>
        </div>
        <div className="flex-1 h-px bg-gradient-to-l from-transparent via-border to-border/50" />
      </div>
      <h2
        className={cn(
          "text-2xl font-bold tracking-tight scroll-mt-6",
          titleClassName
        )}
      >
        {title}
      </h2>
    </div>
  );
}
