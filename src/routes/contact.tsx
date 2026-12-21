import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Mail, MapPin, Phone, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Reveal } from "@/components/Reveal";

const title = "Contact the PAMSAC 2027 Organizing Committee";
const description =
  "Get in touch with the PAMSAC organizing committee at SSGI, Addis Ababa, for abstracts, sponsorship and general enquiries.";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
    ],
  }),
  component: ContactPage,
});

const contacts = [
  { icon: Mail, label: "General enquiries", value: "nigussie.mezgebe@ssgi.gov.et, chane.moges@ssgi.gov.et" },
  { icon: Mail, label: "Abstracts & programme", value: "pamsac@ssgi.gov.et" },
  { icon: Mail, label: "Sponsorship", value: "pamsac@ssgi.gov.et" },
  { icon: Phone, label: "Telephone", value: "+251 111 83 32 474, +251 111 896 10150" },
  { icon: MapPin, label: "Address", value: "SSGI Headquarters, Addis Ababa, Ethiopia" },
];

function ContactPage() {
  const [sent, setSent] = useState(false);

  return (
    <div>
      <section className="border-b border-border/70 bg-mesh">
        <div className="mx-auto max-w-7xl px-5 py-20">
          <Reveal>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-primary">Contact</p>
            <h1 className="mt-4 max-w-3xl text-4xl font-bold md:text-6xl">
              Get in touch with the committee
            </h1>
            <p className="mt-5 max-w-2xl text-lg text-muted-foreground">
              Questions about the programme, abstracts, sponsorship or attendance — we're happy to
              help.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-20 lg:grid-cols-[1.1fr_0.9fr]">
        <Reveal>
          <div className="surface-panel rounded-xl p-7 md:p-9">
            {sent ? (
              <div className="flex flex-col items-start gap-3">
                <span className="flex size-11 items-center justify-center rounded-lg border border-primary/40 bg-primary/10 text-primary">
                  <Check className="size-5" />
                </span>
                <h2 className="text-xl font-semibold">Message sent</h2>
                <p className="text-muted-foreground">
                  Thank you! the organizing committee will respond to your message shortly.
                </p>
                <Button variant="outlineGlow" onClick={() => setSent(false)}>
                  Send another message
                </Button>
              </div>
            ) : (
              <form
                className="space-y-5"
                onSubmit={(e) => {
                  e.preventDefault();
                  setSent(true);
                }}
              >
                <h2 className="text-xl font-semibold">Send a message</h2>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="name">Name</Label>
                    <Input id="name" name="name" required placeholder="Full name" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      required
                      placeholder="you@institution.org"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea
                    id="message"
                    name="message"
                    required
                    rows={6}
                    placeholder="How can we help?"
                  />
                </div>
                <Button type="submit" variant="aurora" size="lg">
                  Send message
                </Button>
              </form>
            )}
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className="space-y-4">
            {contacts.map((c) => (
              <div
                key={c.label + c.value}
                className="flex items-start gap-4 rounded-xl border border-border/70 bg-card/40 p-5"
              >
                <span className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-primary/40 bg-primary/10 text-primary">
                  <c.icon className="size-4" />
                </span>
                <div>
                  <p className="text-xs uppercase tracking-[0.14em] text-muted-foreground">
                    {c.label}
                  </p>
                  <p className="mt-1 text-sm font-medium text-foreground">{c.value}</p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </section>
    </div>
  );
}