import { Link } from "@tanstack/react-router";
import { Mail, MapPin, Phone } from "lucide-react";

import { navItems, site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="bg-ink pb-20 text-ink-foreground md:pb-0">
      <div className="hazard-stripe" aria-hidden />
      <div className="container-site grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1.2fr]">
        <div>
          <div className="flex items-center gap-3">
            <img src="/favicon.png" alt="" width={44} height={44} className="size-11" loading="lazy" />
            <span className="font-display text-2xl font-bold uppercase tracking-wide">
              Talleres <span className="text-primary">Gaustin</span>
            </span>
          </div>
          <p className="mt-4 max-w-sm text-ink-muted">
            Punto de Servicio Renault Trucks en Fraga. Más de 30 años reparando vehículos
            industriales, remolques y tacógrafos.
          </p>
        </div>
        <nav aria-label="Pie de página">
          <p className="font-display text-lg font-semibold uppercase tracking-wider text-ink-muted">
            Secciones
          </p>
          <ul className="mt-4 space-y-2">
            {navItems.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="transition-colors hover:text-primary">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/privacidad" className="transition-colors hover:text-primary">
                Privacidad
              </Link>
            </li>
          </ul>
        </nav>
        <div>
          <p className="font-display text-lg font-semibold uppercase tracking-wider text-ink-muted">
            Contacto
          </p>
          <ul className="mt-4 space-y-3">
            <li className="flex items-start gap-3">
              <Phone className="mt-1 size-4 shrink-0 text-primary" aria-hidden />
              <a href={site.phoneHref} className="hover:text-primary">
                {site.phoneDisplay}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <Mail className="mt-1 size-4 shrink-0 text-primary" aria-hidden />
              <a href={`mailto:${site.email}`} className="break-all hover:text-primary">
                {site.email}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="mt-1 size-4 shrink-0 text-primary" aria-hidden />
              <a href={site.mapsDirections} target="_blank" rel="noreferrer" className="hover:text-primary">
                {site.addressLine}
                <br />
                {site.city}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-ink-border">
        <div className="container-site flex flex-col gap-2 py-5 text-sm text-ink-muted sm:flex-row sm:justify-between">
          <span>© {new Date().getFullYear()} {site.legalName}</span>
          <a href={site.facebook} target="_blank" rel="noreferrer" className="hover:text-ink-foreground">
            Facebook
          </a>
        </div>
      </div>
    </footer>
  );
}

/** Always-visible call and booking actions on phones. */
export function MobileActionBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 border-t border-ink-border bg-ink md:hidden">
      <a
        href={site.phoneHref}
        className="flex h-14 items-center justify-center gap-2 font-display text-lg font-semibold uppercase tracking-wider text-ink-foreground"
      >
        <Phone className="size-4 text-primary" aria-hidden />
        Llamar
      </a>
      <Link
        to="/contacto"
        className="flex h-14 items-center justify-center bg-primary font-display text-lg font-semibold uppercase tracking-wider text-primary-foreground"
      >
        Pedir cita
      </Link>
    </div>
  );
}
