import { MapPin } from "lucide-react";
import { useState } from "react";

import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

// Kept for the visit, so a map the visitor asked for stays loaded on other pages.
let mapRequested = false;

/** Google Maps loads only after the visitor asks for it, since it may set its own cookies. */
export function MapEmbed({ className }: { className?: string }) {
  const [show, setShow] = useState(false);

  if (show) {
    return (
      <iframe
        title="Mapa de Talleres Gaustin en Fraga"
        src={site.mapsEmbed}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className={className}
      />
    );
  }

  return (
    <div
      ref={() => {
        if (mapRequested) setShow(true);
      }}
      className={cn(
        "flex flex-col items-center justify-center gap-3 bg-muted p-6 text-center",
        className,
      )}
    >
      <MapPin className="size-7 text-primary" aria-hidden />
      <p className="max-w-sm text-sm text-muted-foreground">
        El mapa es de Google Maps. Al cargarlo, Google puede guardar cookies en tu dispositivo.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
        <button
          type="button"
          onClick={() => {
            mapRequested = true;
            setShow(true);
          }}
          className="inline-flex h-10 items-center rounded-md bg-primary px-5 font-display text-base font-semibold uppercase tracking-wider text-primary-foreground hover:bg-primary/90"
        >
          Ver mapa
        </button>
        <a
          href={site.mapsDirections}
          target="_blank"
          rel="noreferrer"
          className="text-sm font-medium underline underline-offset-4"
        >
          Abrir en Google Maps
        </a>
      </div>
    </div>
  );
}
