import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Building2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/Reveal";

const title = "Sponsors & Partners — PAMSAC 2027";
const description =
  "Sponsorship tiers, partner institutions and opportunities to support the PAMSAC 2027 space weather conference in Addis Ababa.";

export const Route = createFileRoute("/sponsors")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
    ],
  }),
  component: SponsorsPage,
});

const tiers = [
  { name: "Platinum", count: 2, note: "Headline visibility, plenary session naming" },
  { name: "Gold", count: 3, note: "Session sponsorship and exhibition space" },
  { name: "Silver", count: 4, note: "Programme listing and exhibition table" },
  { name: "Partners", count: 6, note: "Institutional and academic collaborators" },
];

function SponsorsPage() {
  return (
    <div>
      <section className="border-b border-border/70 bg-mesh">
        <div className="mx-auto max-w-7xl px-5 py-20">
          <Reveal>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-primary">
              Support PAMSAC
            </p>
            <h1 className="mt-4 max-w-3xl text-4xl font-bold md:text-6xl">Sponsors & partners</h1>
            <p className="mt-5 max-w-2xl text-lg text-muted-foreground">
              PAMSAC is made possible through the support of national institutions, space agencies,
              universities and industry partners committed to advancing geospace science in Africa.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-7xl space-y-14 px-5 py-20">
        {tiers.map((tier, ti) => (
          <Reveal key={tier.name} delay={ti * 80}>
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-border/70 pb-3">
                <h2 className="font-display text-xl font-bold tracking-tight">{tier.name}</h2>
                <p className="text-sm text-muted-foreground">{tier.note}</p>
              </div>
              <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
                {Array.from({ length: tier.count }).map((_, i) => (
                  <div
                    key={i}
                    className="flex aspect-[3/2] items-center justify-center rounded-xl border border-dashed border-border bg-card/40 text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary"
                  >
                    <div className="text-center">
                      <Building2 className="mx-auto size-6" />
                      <p className="mt-2 text-xs uppercase tracking-[0.14em]">Logo placeholder</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </section>

      <section className="border-t border-border/70 bg-starfield">
        <div className="mx-auto max-w-3xl px-5 py-20 text-center">
          <Reveal>
            <h2 className="text-3xl font-bold">Become a sponsor</h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Sponsorship packages give your organization visibility with an international audience
              of space scientists, agency representatives and operational service providers, and
              directly support student and early-career participation from across the region.
              Tailored packages are available on request.
            </p>
            <Button asChild variant="aurora" size="xl" className="mt-8">
              <Link to="/contact">
                Become a Sponsor <ArrowRight className="size-4" />
              </Link>
            </Button>
          </Reveal>
        </div>
      </section>
    </div>
  );
}