/* eslint-disable @next/next/no-img-element */
import { Badge } from "@/components/ui/badge";
import { HighlightKeywords } from "@/components/ui/highlight-keywords";
import Link from "next/link";
import { DATA } from "@/data/resume";
import { Timeline, TimelineItem, TimelineConnectItem } from "@/components/timeline";
import { Lightbulb, Globe, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

const INTRO_KEYWORDS = [
  "hackathons",
  "build",
  "2–3 days",
  "motivated",
  "passionate",
  "endless possibilities",
  "incredible things",
];

const BACKGROUND_KEYWORDS = [
  "Sales Engineer",
  "communicating",
  "building trust",
  "live demos",
  "objections",
  "pressure",
  "different cultures",
  "adapting",
  "composed",
  "tech",
];

type HackathonEntry = {
  title?: string;
  description?: string;
  dates?: string;
  image?: string;
  location?: string;
  links?: Array<{ href: string; title: string; icon: React.ReactNode }>;
};

export default function HackathonsSection() {
  const hackathons = DATA.hackathons as unknown as HackathonEntry[];

  return (
    <section id="hackathons" className="overflow-hidden">
      <div className="flex min-h-0 flex-col gap-y-10 w-full">
        {/* Header: builder-focused */}
        <div className="flex flex-col gap-y-6 items-center text-center">
          <div className="flex items-center w-full">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-border to-border/50" />
            <div className="border border-primary/30 bg-primary/10 text-primary px-4 py-1.5 rounded-full shrink-0">
              <span className="text-sm font-medium">Hackathons & building</span>
            </div>
            <div className="flex-1 h-px bg-gradient-to-l from-transparent via-border to-border/50" />
          </div>
          <div className="flex flex-col gap-y-4 max-w-xl mx-auto">
            <div className="inline-flex items-center justify-center gap-2 text-primary">
              <Lightbulb className="h-6 w-6 sm:h-7 sm:w-7" aria-hidden />
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">
                I like building things
              </h2>
            </div>
            <p className="text-muted-foreground md:text-lg/relaxed text-balance">
              <HighlightKeywords
                text={`During my time in university, I attended ${hackathons.length}+ hackathons. People from around the country would come together and build incredible things in 2–3 days. It was eye-opening to see the endless possibilities brought to life by a group of motivated and passionate individuals.`}
                keywords={INTRO_KEYWORDS}
              />
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2">
              <Badge variant="secondary" className="gap-1.5 text-xs font-medium">
                <Zap className="h-3 w-3" aria-hidden />
                Fast builds
              </Badge>
              <Badge variant="secondary" className="text-xs font-medium">
                {hackathons.length}+ events
              </Badge>
              <Badge variant="secondary" className="text-xs font-medium">
                Team-driven
              </Badge>
            </div>
          </div>
        </div>

        {/* Story cards */}
        <Timeline>
          {hackathons.map((hackathon, index) => (
            <TimelineItem
              key={`${hackathon.title ?? "item"}-${index}`}
              className="w-full flex items-start gap-6 sm:gap-8"
            >
              <TimelineConnectItem className="flex items-start justify-center pt-0.5">
                {hackathon.image ? (
                  <img
                    src={hackathon.image}
                    alt={hackathon.title ?? ""}
                    className="size-11 bg-card z-10 shrink-0 overflow-hidden p-1 border rounded-full shadow ring-2 ring-border object-contain"
                  />
                ) : (
                  <div
                    className={cn(
                      "size-11 rounded-full shrink-0 flex items-center justify-center border-2 shadow-sm",
                      "bg-primary/10 border-primary/30 text-primary"
                    )}
                    aria-hidden
                  >
                    <Globe className="h-5 w-5" />
                  </div>
                )}
              </TimelineConnectItem>
              <div className="flex-1 min-w-0 pt-0.5">
                <div className="rounded-xl border border-border bg-card/50 p-5 sm:p-6 shadow-sm hover:shadow-md transition-shadow">
                  {hackathon.dates && (
                    <time className="text-xs text-muted-foreground font-medium uppercase tracking-wider">
                      {hackathon.dates}
                    </time>
                  )}
                  {hackathon.title && (
                    <h3 className="mt-1 font-semibold text-lg leading-tight">
                      {hackathon.title}
                    </h3>
                  )}
                  {hackathon.location && (
                    <p className="text-sm text-muted-foreground mt-0.5">{hackathon.location}</p>
                  )}
                  {hackathon.description && (
                    <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                      <HighlightKeywords
                        text={hackathon.description}
                        keywords={BACKGROUND_KEYWORDS}
                      />
                    </p>
                  )}
                  {hackathon.links && hackathon.links.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {hackathon.links.map((link, idx) => (
                        <Link
                          href={link.href}
                          key={idx}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Badge className="flex items-center gap-1.5 text-xs bg-primary text-primary-foreground hover:bg-primary/90">
                            {link.icon}
                            {link.title}
                          </Badge>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </TimelineItem>
          ))}
        </Timeline>
      </div>
    </section>
  );
}
