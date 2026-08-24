import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import ssgiLogo from "@/assets/ssgii.png";
import { Button } from "@/components/ui/button";

const links = [
  { to: "/", label: "Home" },
  { to: "/committees", label: "Committees" },
  { to: "/past-conferences", label: "Past Conferences" },
  { to: "/thematic-areas", label: "Thematic Areas" },
  { to: "/sponsors", label: "Sponsors & Partners" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
   <header className="sticky top-0 z-50 border-b border-white/10 bg-background/25 backdrop-blur-md"><div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5">
        <Link to="/" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
        <span className="flex h-25 w-25 shrink-0 items-center justify-center">
  <img
    src={ssgiLogo}
    alt="Space Science and Geospatial Institute"
    className="h-25 w-25 object-contain"
  />
</span>
          <span className="leading-tight">
            <span className="block font-display text-base font-bold tracking-tight"></span>
            <span className="block text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
              activeProps={{ className: "text-primary bg-primary/10" }}
              activeOptions={{ exact: l.to === "/" }}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Button asChild variant="aurora" size="sm">
            <Link to="/contact">Notify Me</Link>
          </Button>
        </div>

        <button
          className="inline-flex size-10 items-center justify-center rounded-md border border-border text-foreground lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {open && (
        <nav className="border-t border-border/70 bg-background/95 px-5 py-3 lg:hidden">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              onClick={() => setOpen(false)}
              className="block rounded-md px-3 py-2.5 text-sm text-muted-foreground hover:bg-accent hover:text-foreground"
              activeProps={{ className: "text-primary" }}
              activeOptions={{ exact: l.to === "/" }}
            >
              {l.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}