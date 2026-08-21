import { createFileRoute } from "@tanstack/react-router";
import { CalendarDays, MapPin, FileText } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { Gallery } from "@/components/Gallery";
import { pastConferences } from "@/data/conference";
import { cn } from "@/lib/utils";

const title = "Past PAMSAC Conferences — Archive & Photo Galleries";
const description =
  "Archive of previous PAMSAC and SPSC conferences held in Addis Ababa, with themes, highlights, photo galleries and programme links.";

export const Route = createFileRoute("/past-conferences")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
    ],
  }),
  component: PastConferencesPage,
});

function PastConferencesPage() {
  return (
    <div>
      <section className="border-b border-border/70 bg-mesh">
        <div className="mx-auto max-w-7xl px-5 py-20">
          <Reveal>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-primary">Archive</p>
            <h1 className="mt-4 max-w-3xl text-4xl font-bold md:text-6xl">Past conferences</h1>
            <p className="mt-5 max-w-2xl text-lg text-muted-foreground">
              Six editions of scientific exchange in Addis Ababa — from SPSC (2020–2023) to PAMSAC
              today. Photographs and summaries below are placeholders ready to be replaced with
              archival material.
            </p>
          </Reveal>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-5 py-20">
        <div className="relative">
          <div className="absolute left-2 top-0 hidden h-full w-px bg-gradient-to-b from-primary/60 via-plasma/40 to-transparent lg:block" />
          <div className="space-y-20">
            {pastConferences.map((c, i) => (
              <Reveal key={c.year}>
                <article className="relative lg:pl-14">
                  <span className="absolute left-0 top-2 hidden size-4 rounded-full border-2 border-primary bg-background shadow-[var(--shadow-glow)] lg:block" />
                  <div
                    className={cn(
                      "grid items-start gap-8 lg:grid-cols-2",
                      i % 2 === 1 && "lg:[&>*:first-child]:order-2",
                    )}
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="rounded-md border border-primary/40 bg-primary/10 px-2.5 py-1 font-display text-xs font-semibold uppercase tracking-[0.14em] text-primary">
                          {c.edition}
                        </span>
                        <span className="font-display text-sm text-muted-foreground">{c.year}</span>
                      </div>
                      <h2 className="mt-4 text-3xl font-bold">{c.title}</h2>
                      <div className="mt-3 flex flex-wrap gap-x-6 gap-y-1.5 text-sm text-muted-foreground">
                        <span className="flex items-center gap-2">
                          <CalendarDays className="size-4 text-primary" />
                          {c.dates}
                        </span>
                        <span className="flex items-center gap-2">
                          <MapPin className="size-4 text-primary" />
                          {c.venue}
                        </span>
                      </div>
                      <p className="mt-5 leading-relaxed text-muted-foreground">{c.description}</p>

                      <div className="mt-6 flex flex-wrap gap-3">
                        {c.stats.map((s) => (
                          <div
                            key={s.label}
                            className="rounded-lg border border-border/70 bg-card/50 px-4 py-2.5"
                          >
                            <div className="font-display text-lg font-bold text-primary">
                              {s.value}
                            </div>
                            <div className="text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
                              {s.label}
                            </div>
                          </div>
                        ))}
                      </div>

                      {c.programUrl && (
                        <a
                          href={c.programUrl}
                          className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
                        >
                          <FileText className="size-4" />
                          Programme & proceedings (PDF)
                        </a>
                      )}
                    </div>

                    <Gallery images={c.images} />
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}