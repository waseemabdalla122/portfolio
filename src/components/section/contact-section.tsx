import Link from "next/link";
import { DATA } from "@/data/resume";
import { SectionHeader } from "@/components/ui/section-header";
import { Button } from "@/components/ui/button";
import { MessageCircle, FileDown } from "lucide-react";

export function ContactSection() {
  const linkedin = DATA.contact.social.LinkedIn;

  return (
    <section id="contact" className="space-y-6">
      <SectionHeader label="Contact" title="Get in Touch" />
      <div className="space-y-4">
        <p className="text-muted-foreground">
          Open to opportunities and happy to connect. If you want to reach out,
          message me on{" "}
          <Link
            href={linkedin.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary font-medium hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm"
          >
            LinkedIn
          </Link>
          .
        </p>
        <div className="flex flex-wrap gap-3">
          <Button asChild size="lg" className="gap-2">
            <Link
              href={linkedin.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle className="h-4 w-4" aria-hidden />
              Get in touch
            </Link>
          </Button>
          {DATA.resumePdfUrl && (
            <Button asChild variant="outline" size="lg" className="gap-2">
              <Link
                href={DATA.resumePdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                download
              >
                <FileDown className="h-4 w-4" aria-hidden />
                Download resume
              </Link>
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}

