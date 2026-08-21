import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CalendarDays, MapPin, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Countdown } from "@/components/Countdown";
import { Reveal } from "@/components/Reveal";
import {
  CONFERENCE_COUNTDOWN_TARGET,
  CONFERENCE_DATE_LABEL,
  thematicAreas,
} from "@/data/conference";
import heroImage from "@/assets/hero-space-weather.jpg";

const title = "PAMSAC 2027 — Planetary Aeronomy, Magnetism & Space Weather Conference";
const description =
  "PAMSAC 2027, the 7th Planetary Aeronomy, Magnetism and Space Weather Annual Conference, organized by SSGI in Addis Ababa, Ethiopia.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
    ],
  }),
  component: Index,
});

function Index() {
  const [email, setEmail] = useState("");
  const [joined, setJoined] = useState(false);

  return (
    <div>
      <section className="relative overflow-hidden">
        <img
          src={heroImage}
          alt="Solar flare erupting toward Earth's magnetosphere with aurora"
          width={1920}
          height={1088}
          className="absolute inset-0 size-full object-cover opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/80 to-background" />
        <div className="relative mx-auto max-w-7xl px-5 py-24 md:py-32">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-3.5 py-1.5 text-xs font-medium uppercase tracking-[0.16em] text-primary">
              Space Science and Geospatial Institute · Ethiopia
            </span>
          </Reveal>
          <Reveal delay={90}>
            <h1 className="mt-6 max-w-4xl text-5xl font-bold leading-[1.05] md:text-7xl">
              PAMSAC 2027 — <span className="text-aurora">Coming Soon</span>
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-5 max-w-2xl text-lg text-muted-foreground md:text-xl">
              7th Planetary Aeronomy, Magnetism, and Space Weather Annual Conference
            </p>
          </Reveal>
          <Reveal delay={220}>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-foreground/85">
              <span className="flex items-center gap-2">
                <CalendarDays className="size-4 text-primary" />
                {CONFERENCE_DATE_LABEL.split("·")[0]?.trim()}
              </span>
              <span className="flex items-center gap-2">
                <MapPin className="size-4 text-primary" />
                {CONFERENCE_DATE_LABEL.split("·")[1]?.trim()}
              </span>
            </div>
          </Reveal>

          <Reveal delay={280}>
            <div className="mt-10">
              <Countdown target={CONFERENCE_COUNTDOWN_TARGET} />
            </div>
          </Reveal>

          <Reveal delay={340}>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
              {joined ? (
                <p className="flex items-center gap-2 rounded-md border border-primary/40 bg-primary/10 px-4 py-3 text-sm text-primary">
                  <Check className="size-4" /> You're on the list — we'll be in touch.
                </p>
              ) : (
                <form
                  className="flex w-full max-w-md gap-2"
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (email.trim()) setJoined(true);
                  }}
                >
                  <Input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your.name@institution.org"
                    aria-label="Email address"
                    className="h-12"
                  />
                  <Button type="submit" variant="aurora" size="xl">
                    Notify Me
                  </Button>
                </form>
              )}
              <Button asChild variant="outlineGlow" size="xl">
                <Link to="/past-conferences">
                  View Past Conferences <ArrowRight className="size-4" />
                </Link>
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-mesh border-y border-border/70">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal>
            <div>
              <h2 className="text-3xl font-bold md:text-4xl">
                Advancing geospace science from the equatorial region
              </h2>
              <p className="mt-5 text-base leading-relaxed text-muted-foreground">
                PAMSAC is the annual scientific conference of the Space and Planetary Science
                Division of the Space Science and Geospatial Institute (SSGI), Ethiopia. It brings
                together researchers, forecasters and institutions working on planetary aeronomy,
                geomagnetism and space weather.
              </p>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                The conference emphasises the equatorial and low-latitude African sector — a region
                critical to understanding ionospheric irregularities, the equatorial electrojet and
                the technological impacts of space weather — and works to translate research into
                actionable regional recommendations.
              </p>
              <Button asChild variant="outlineGlow" className="mt-7">
                <Link to="/about">
                  About PAMSAC & SSGI <ArrowRight className="size-4" />
                </Link>
              </Button>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="grid grid-cols-2 gap-4">
              {[
                { value: "7th", label: "Annual edition" },
                { value: "2020", label: "Founded as SPSC" },
                { value: "14+", label: "Countries represented" },
                { value: "7", label: "Thematic areas" },
              ].map((s) => (
                <div key={s.label} className="surface-panel rounded-xl p-6">
                  <div className="font-display text-3xl font-bold text-primary">{s.value}</div>
                  <div className="mt-1.5 text-sm text-muted-foreground">{s.label}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-starfield">
        <div className="mx-auto max-w-7xl px-5 py-20">
          <Reveal>
            <h2 className="text-3xl font-bold md:text-4xl">Thematic focus</h2>
            <p className="mt-3 max-w-2xl text-muted-foreground">
              Seven scientific tracks spanning the Sun–Earth system and comparative planetary
              atmospheres.
            </p>
          </Reveal>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {thematicAreas.slice(0, 6).map((area, i) => (
              <Reveal key={area.title} delay={i * 70}>
                <div className="surface-panel h-full rounded-xl p-6 transition-colors hover:border-primary/50">
                  <h3 className="text-base font-semibold">{area.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                    {area.summary}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={120}>
            <Button asChild variant="flare" size="lg" className="mt-10">
              <Link to="/thematic-areas">
                Thematic areas & call for papers <ArrowRight className="size-4" />
              </Link>
            </Button>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
