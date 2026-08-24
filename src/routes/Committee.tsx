import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Target, Users, FileCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/Reveal";
import { thematicAreas } from "@/data/conference";
import auroraEarth from "@/assets/aurora-earth.jpg";

const title = "About PAMSAC — SSGI Space and Planetary Science Division";
const description =
  "The history, mission and objectives of PAMSAC, the annual geospace science conference of SSGI's Space and Planetary Science Division in Ethiopia.";

export const Route = createFileRoute("/Committee")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
    ],
  }),
  component: AboutPage,
});

const objectives = [
  {
    icon: Users,
    title: "Facilitate knowledge exchange",
    body: "Create a rigorous forum where researchers, students and operational agencies share observations, models and forecasting practice.",
  },
  {
    icon: Target,
    title: "Promote interdisciplinary collaboration",
    body: "Connect aeronomy, geomagnetism, plasma physics and applied engineering communities across Africa and internationally.",
  },
  {
    icon: FileCheck,
    title: "Develop actionable recommendations",
    body: "Convert scientific findings into policy and infrastructure recommendations for navigation, aviation, power and satellite sectors.",
  },
];

function AboutPage() {
  return (
    <div>
      <section className="border-b border-border/70 bg-mesh">
        <div className="mx-auto max-w-7xl px-5 py-20">
          <Reveal>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-primary">
              About the conference
            </p>
            <h1 className="mt-4 max-w-3xl text-4xl font-bold md:text-6xl">
              A regional platform for <span className="text-aurora">geospace science</span>
            </h1>
            <p className="mt-5 max-w-2xl text-lg text-muted-foreground">
              PAMSAC is organized by the Space and Planetary Science (SPS) Division of the Space
              Science and Geospatial Institute (SSGI), Ethiopia.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-20 lg:grid-cols-2">
        <Reveal>
          <div>
            <h2 className="text-3xl font-bold">The SPS Division</h2>
            <p className="mt-5 leading-relaxed text-muted-foreground">
              The Space and Planetary Science Division of SSGI conducts research across astronomy
              and astrophysics, atmospheric and space physics, and planetary science. It operates
              and maintains ground-based observing infrastructure — magnetometers, GNSS receivers
              and optical instruments — that supports both national research and international
              monitoring networks.
            </p>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Ethiopia's location near the magnetic equator makes its data uniquely valuable for
              studying the equatorial electrojet, the equatorial ionization anomaly and plasma
              irregularities that disrupt satellite navigation and communication.
            </p>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <img
            src={auroraEarth}
            alt="Green aurora arcs above Earth's night side seen from orbit"
            width={1600}
            height={900}
            loading="lazy"
            className="w-full rounded-xl border border-border/70 object-cover shadow-[var(--shadow-panel)]"
          />
        </Reveal>
      </section>

      <section className="border-y border-border/70 bg-card/30">
        <div className="mx-auto max-w-7xl px-5 py-20">
          <Reveal>
            <h2 className="text-3xl font-bold">History</h2>
          </Reveal>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <Reveal>
              <div className="surface-panel h-full rounded-xl p-7">
                <span className="font-display text-sm font-semibold uppercase tracking-[0.18em] text-plasma">
                  2020 – 2023
                </span>
                <h3 className="mt-3 text-xl font-semibold">
                  Space and Planetary Science Conference (SPSC)
                </h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">
                  The conference began as SPSC, an annual national gathering focused on building
                  Ethiopia's space science research community and strengthening links with regional
                  and international partners.
                </p>
              </div>
            </Reveal>
            <Reveal delay={110}>
              <div className="surface-panel h-full rounded-xl border-primary/40 p-7">
                <span className="font-display text-sm font-semibold uppercase tracking-[0.18em] text-primary">
                  2024 – present
                </span>
                <h3 className="mt-3 text-xl font-semibold">Rebranded as PAMSAC</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">
                  In 2024 the conference was rebranded as the Planetary Aeronomy, Magnetism, and
                  Space Weather Annual Conference, sharpening its scientific identity and widening
                  participation to international space agencies and operational service providers.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20">
        <Reveal>
          <h2 className="text-3xl font-bold">Mission & objectives</h2>
        </Reveal>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {objectives.map((o, i) => (
            <Reveal key={o.title} delay={i * 90}>
              <div className="surface-panel h-full rounded-xl p-7">
                <span className="flex size-11 items-center justify-center rounded-lg border border-primary/40 bg-primary/10 text-primary">
                  <o.icon className="size-5" />
                </span>
                <h3 className="mt-5 text-lg font-semibold">{o.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{o.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-starfield border-t border-border/70">
        <div className="mx-auto max-w-7xl px-5 py-20">
          <Reveal>
            <h2 className="text-3xl font-bold">Thematic areas</h2>
            <p className="mt-3 max-w-2xl text-muted-foreground">
              Scientific tracks covered across the conference programme.
            </p>
          </Reveal>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {thematicAreas.map((area, i) => (
              <Reveal key={area.title} delay={i * 60}>
                <div className="surface-panel h-full rounded-xl p-6 transition-colors hover:border-primary/50">
                  <h3 className="text-base font-semibold">{area.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                    {area.summary}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal>
            <Button asChild variant="aurora" size="lg" className="mt-10">
              <Link to="/thematic-areas">
                See detailed tracks & key dates <ArrowRight className="size-4" />
              </Link>
            </Button>
          </Reveal>
        </div>
      </section>
    </div>
  );
}