import { createFileRoute } from "@tanstack/react-router";
import { Mail, MapPin, Phone } from "lucide-react";

import { ContactForm } from "@/components/site/ContactForm";
import { PageHero } from "@/components/site/PageHero";
import { site } from "@/lib/site";
import { MapEmbed } from "@/components/site/MapEmbed";
import { shareImageMeta } from "@/lib/media";
import { loadSiteOrigin } from "@/lib/origin.functions";

const title = "Contacto y cita previa — Talleres Gaustin, Fraga (Huesca)";
const description =
  "Pide cita en Talleres Gaustin: teléfono 974 470 735, N-II km 437, Fraga (Huesca). Junto a la A-2 y la AP-2, a 25 km de Lleida.";

export const Route = createFileRoute("/contacto")({
  loader: () => loadSiteOrigin(),
  head: ({ loaderData }) => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      ...shareImageMeta(loaderData),
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Contacto,
});

function Contacto() {
  return (
    <>
      <PageHero eyebrow="Contacto" title="Hablemos de tu vehículo">
        Llámanos, escríbenos o déjanos tus datos y el servicio que necesitas.
      </PageHero>

      <section className="container-site grid gap-12 py-20 lg:grid-cols-[1fr_1.1fr] md:py-24">
        <div>
          <ul className="divide-y border-y">
            <li className="flex items-start gap-5 py-6">
              <Phone className="mt-1 size-6 shrink-0 text-primary" aria-hidden />
              <div>
                <p className="text-sm uppercase tracking-widest text-muted-foreground">Teléfono</p>
                <a
                  href={site.phoneHref}
                  className="font-display text-4xl font-bold hover:text-primary"
                >
                  {site.phoneDisplay}
                </a>
              </div>
            </li>
            <li className="flex items-start gap-5 py-6">
              <Mail className="mt-1 size-6 shrink-0 text-primary" aria-hidden />
              <div className="min-w-0">
                <p className="text-sm uppercase tracking-widest text-muted-foreground">Correo</p>
                <a
                  href={`mailto:${site.email}`}
                  className="break-all text-lg font-medium hover:text-primary"
                >
                  {site.email}
                </a>
              </div>
            </li>
            <li className="flex items-start gap-5 py-6">
              <MapPin className="mt-1 size-6 shrink-0 text-primary" aria-hidden />
              <div>
                <p className="text-sm uppercase tracking-widest text-muted-foreground">Dirección</p>
                <p className="text-lg font-medium">
                  {site.addressLine}, {site.city}
                </p>
                <p className="mt-1 text-muted-foreground">
                  A-2, salidas 436 (Serós – Fraga) y 439 (Fraga Este). Junto a la AP-2.
                </p>
                <a
                  href={site.mapsDirections}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 inline-block font-display text-lg font-semibold uppercase tracking-wider text-primary hover:text-primary-strong"
                >
                  Cómo llegar
                </a>
              </div>
            </li>
          </ul>
          <MapEmbed className="mt-8 h-72 w-full rounded-lg border" />
        </div>
        <ContactForm />
      </section>
    </>
  );
}
