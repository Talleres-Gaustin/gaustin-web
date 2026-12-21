import { Link } from "@tanstack/react-router";
import { MapPin, Menu, Phone } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { navItems, site } from "@/lib/site";

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-ink text-ink-foreground">
      <div className="hidden border-b border-ink-border md:block">
        <div className="container-site flex h-9 items-center justify-between text-sm text-ink-muted">
          <span className="flex items-center gap-2">
            <MapPin className="size-3.5 text-primary" aria-hidden />
            {site.addressLine} · {site.city} · Junto a la AP-2 y la A-2
          </span>
          <span>Punto de Servicio Renault Trucks</span>
        </div>
      </div>
      <div className="container-site flex h-16 items-center justify-between gap-4">
        <Link to="/" className="flex min-w-0 items-center gap-3" aria-label="Talleres Gaustin, inicio">
          <img src="/favicon.png" alt="" width={40} height={40} className="size-10 shrink-0" />
          <span className="truncate font-display text-2xl font-bold uppercase leading-none tracking-wide">
            Talleres <span className="text-primary">Gaustin</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Principal">
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="font-display text-lg font-medium uppercase tracking-wider text-ink-muted transition-colors hover:text-ink-foreground"
              activeProps={{ className: "text-ink-foreground" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <a
            href={site.phoneHref}
            className="hidden items-center gap-2 font-display text-xl font-semibold tracking-wide sm:flex"
          >
            <Phone className="size-4 text-primary" aria-hidden />
            {site.phoneDisplay}
          </a>
          <Button asChild className="hidden h-10 px-5 font-display text-base uppercase tracking-wider md:inline-flex">
            <Link to="/contacto">Pedir cita</Link>
          </Button>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon-lg"
                className="text-ink-foreground hover:bg-ink-soft hover:text-ink-foreground lg:hidden"
                aria-label="Abrir menú"
              >
                <Menu className="size-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="border-ink-border bg-ink text-ink-foreground">
              <SheetTitle className="font-display text-xl uppercase tracking-wider text-ink-muted">
                Menú
              </SheetTitle>
              <nav className="flex flex-col" aria-label="Móvil">
                {[{ to: "/", label: "Inicio" } as const, ...navItems].map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setOpen(false)}
                    className="border-b border-ink-border py-4 font-display text-2xl font-semibold uppercase tracking-wide"
                  >
                    {item.label}
                  </Link>
                ))}
                <a
                  href={site.phoneHref}
                  className="mt-6 flex items-center gap-3 font-display text-2xl font-semibold"
                >
                  <Phone className="size-5 text-primary" aria-hidden />
                  {site.phoneDisplay}
                </a>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
