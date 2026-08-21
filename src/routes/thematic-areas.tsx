import { createFileRoute, Link } from "@tanstack/react-router";
import { Mail, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/Reveal";
import { thematicAreas, keyDates } from "@/data/conference";

const title = "Thematic Areas & Call for Papers — PAMSAC 2027";
const description =
  "Scientific tracks, abstract submission key dates and contact details for the PAMSAC 2027 call for papers.";

export const Route = createFileRoute("/thematic-areas")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
    ],
  }),
  component: ThematicAreasPage,
});

function ThematicAreasPage() {
  return (
    <div>
      <section className="border-b border-border/70 bg-mesh">
        <div className="mx-auto max-w-7xl px-5 py-20">
          <Reveal>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-primary">
              Call for papers
            </p>
            <h1 className="mt-4 max-w-3xl text-4xl font-bold md:text-6xl">Thematic areas</h1>
            <p className="mt-5 max-w-2xl text-lg text-muted-foreground">
              Abstracts are invited across seven scientific tracks spanning the Sun–Earth system,
              geomagnetism and comparative planetary aeronomy.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20">
        <div className="grid gap-4 md:grid-cols-2">
          {thematicAreas.map((area, i) => (
            <Reveal key={area.title} delay={i * 60}>
              <div className="surface-panel h-full rounded-xl p-7 transition-colors hover:border-primary/50">
                <span className="font-display text-xs font-semibold tracking-[0.18em] text-plasma">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h2 className="mt-3 text-xl font-semibold">{area.title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{area.summary}</p>
                <ul className="mt-5 space-y-2">
                  {area.details.map((d) => (
                    <li key={d} className="flex items-start gap-2.5 text-sm text-foreground/85">
                      <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-y border-border/70 bg-card/30">
        <div className="mx-auto max-w-7xl px-5 py-20">
          <Reveal>
            <h2 className="text-3xl font-bold md:text-4xl">Key dates</h2>
            <p className="mt-3 max-w-2xl text-muted-foreground">
              Provisional schedule — exact dates will be confirmed with the full announcement.
            </p>
          </Reveal>
          <ol className="mt-12 grid gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {keyDates.map((k, i) => (
              <Reveal key={k.label} delay={i * 70}>
                <li className="relative pl-8">
                  <span className="absolute left-0 top-1 flex size-5 items-center justify-center rounded-full border-2 border-primary/70 bg-background">
                    <span className="size-1.5 rounded-full bg-primary" />
                  </span>
                  <span className="absolute left-[9px] top-7 h-[calc(100%+1rem)] w-px bg-border" />
                  <p className="font-display text-sm font-semibold uppercase tracking-[0.14em] text-primary">
                    {k.date}
                  </p>
                  <p className="mt-1.5 text-base font-medium">{k.label}</p>
                  <p className="mt-1 text-xs uppercase tracking-[0.12em] text-muted-foreground">
                    {k.status}
                  </p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-starfield">
        <div className="mx-auto max-w-3xl px-5 py-20 text-center">
          <Reveal>
            <h2 className="text-3xl font-bold">Abstract submission</h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Abstracts should be submitted in English, up to 300 words, indicating the preferred
              thematic area and presentation format (oral or poster).
            </p>
            <a
              href="mailto:abstracts@ssgi.gov.et"
              className="mt-6 inline-flex items-center gap-2 font-display text-lg font-semibold text-primary hover:underline"
            >
              <Mail className="size-5" /> abstracts@ssgi.gov.et
            </a>
            <div className="mt-8">
              <Button asChild variant="flare" size="lg">
                <Link to="/contact">Contact the organizing committee</Link>
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}