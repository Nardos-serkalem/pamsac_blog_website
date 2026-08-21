import { Link } from "@tanstack/react-router";
import { Mail, MapPin, Globe, Linkedin, Twitter, Youtube } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="border-t border-border/70 bg-card/40">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-4">
        <div className="md:col-span-2">
          <h3 className="font-display text-lg font-bold">PAMSAC</h3>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
            Planetary Aeronomy, Magnetism, and Space Weather Annual Conference — organized by the
            Space and Planetary Science Division of the Space Science and Geospatial Institute
            (SSGI), Ethiopia.
          </p>
          <div className="mt-5 space-y-2 text-sm text-muted-foreground">
            <p className="flex items-start gap-2">
              <MapPin className="mt-0.5 size-4 text-primary" />
              SSGI Headquarters, Addis Ababa, Ethiopia
            </p>
            <p className="flex items-start gap-2">
              <Mail className="mt-0.5 size-4 text-primary" />
              pamsac@ssgi.gov.et
            </p>
            <p className="flex items-start gap-2">
              <Globe className="mt-0.5 size-4 text-primary" />
              www.ssgi.gov.et
            </p>
          </div>
        </div>

        <div>
          <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-foreground">
            Conference
          </h4>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            <li>
              <Link to="/about" className="hover:text-primary">
                About PAMSAC
              </Link>
            </li>
            <li>
              <Link to="/past-conferences" className="hover:text-primary">
                Past Conferences
              </Link>
            </li>
            <li>
              <Link to="/thematic-areas" className="hover:text-primary">
                Call for Papers
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-foreground">
            Connect
          </h4>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            <li>
              <Link to="/sponsors" className="hover:text-primary">
                Sponsors & Partners
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-primary">
                Contact Us
              </Link>
            </li>
          </ul>
          <div className="mt-5 flex gap-2">
            {[Linkedin, Twitter, Youtube].map((Icon, i) => (
              <a
                key={i}
                href="#"
                aria-label="Social link placeholder"
                className="flex size-9 items-center justify-center rounded-md border border-border text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary"
              >
                <Icon className="size-4" />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-border/70">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-5 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Space Science and Geospatial Institute (SSGI).</p>
          <p>All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}