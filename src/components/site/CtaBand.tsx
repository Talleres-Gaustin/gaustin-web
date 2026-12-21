import { Link } from "@tanstack/react-router";
import { Phone } from "lucide-react";

import { Button } from "@/components/ui/button";
import { site } from "@/lib/site";

export function CtaBand({
  title = "¿Tu vehículo necesita taller?",
  text = "Llámanos o déjanos tus datos y te atendemos.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="bg-primary text-primary-foreground">
      <div className="container-site flex flex-col gap-6 py-12 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-4xl md:text-5xl">{title}</h2>
          <p className="mt-2 text-lg opacity-90">{text}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button
            asChild
            className="h-12 bg-ink px-6 font-display text-lg uppercase tracking-wider text-ink-foreground hover:bg-ink-soft"
          >
            <a href={site.phoneHref}>
              <Phone aria-hidden /> {site.phoneDisplay}
            </a>
          </Button>
          <Button
            asChild
            variant="outline"
            className="h-12 border-primary-foreground bg-transparent px-6 font-display text-lg uppercase tracking-wider text-primary-foreground hover:bg-primary-foreground hover:text-primary"
          >
            <Link to="/contacto">Pedir cita</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
