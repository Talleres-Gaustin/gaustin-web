import { createFileRoute } from "@tanstack/react-router";
import { Check } from "lucide-react";

import { ContactForm } from "@/components/site/ContactForm";
import { PageHero } from "@/components/site/PageHero";
import { site } from "@/lib/site";
import { shareImageMeta } from "@/lib/media";
import { loadSiteOrigin } from "@/lib/origin.functions";

const title = "Tacógrafos en Fraga — Servicio autorizado Stoneridge y VDO | Talleres Gaustin";
const description =
  "Instalación, revisión y sustitución de tacógrafos analógicos, digitales e inteligentes de segunda generación. Servicio autorizado Stoneridge y VDO en Fraga (Huesca).";

export const Route = createFileRoute("/tacografos")({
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
  component: Tacografos,
});

const types = [
  {
    name: "Analógico",
    brands: "Stoneridge · VDO Kienzle",
    text: "Revisiones periódicas y reparación de tacógrafos analógicos.",
  },
  {
    name: "Digital",
    brands: "Stoneridge · Siemens VDO",
    text: "Instalación, verificación y descargas periódicas de tacógrafo y tarjetas de conductor.",
  },
  {
    name: "Inteligente 4.0",
    brands: "Segunda generación",
    text: "Instalaciones actualizadas para el tacógrafo digital inteligente de segunda generación.",
  },
];

const included = [
  "Unidad intravehicular, sensor de movimiento y calibración",
  "Software para archivar los datos de forma segura, con descarga remota y automática",
  "Formación en el uso del tacógrafo inteligente de segunda generación",
  "Servicio técnico durante un mínimo de tres meses",
];

const prices = [
  { range: "De 1 a 3 tacógrafos", price: "2.500 €" },
  { range: "De 4 a 10 tacógrafos", price: "2.100 €" },
  { range: "Más de 10 tacógrafos", price: "1.600 €" },
];

const grants = [
  { range: "Hasta 3 vehículos", amount: "3.000 €" },
  { range: "De más de 3 hasta 10 vehículos", amount: "7.000 €" },
  { range: "Más de 10 vehículos", amount: "12.000 €" },
];

function Tacografos() {
  return (
    <>
      <PageHero
        eyebrow="Servicio autorizado Stoneridge y VDO"
        title="Tacógrafos al día, sin sorpresas en la inspección"
      >
        Revisiones periódicas, sustituciones y solución de cualquier incidencia en tacógrafos
        analógicos, digitales e inteligentes.
      </PageHero>

      <section className="container-site py-20 md:py-24">
        <ul className="grid gap-px overflow-hidden rounded-lg border bg-border md:grid-cols-3">
          {types.map((type) => (
            <li key={type.name} className="bg-card p-8">
              <p className="text-sm uppercase tracking-widest text-muted-foreground">
                {type.brands}
              </p>
              <h2 className="mt-3 text-4xl">{type.name}</h2>
              <p className="mt-4 text-muted-foreground">{type.text}</p>
            </li>
          ))}
        </ul>
        <p className="mt-8 max-w-3xl text-lg text-muted-foreground">
          Realizamos también las descargas periódicas de tacógrafo digital y tarjetas de conductor,
          y ponemos a tu disposición los productos necesarios para llevar el control que la ley
          exige.
        </p>
      </section>

      <section className="border-y bg-secondary">
        <div className="container-site grid gap-12 py-20 lg:grid-cols-2 md:py-24">
          <div>
            <p className="eyebrow">Sustitución de tacógrafo</p>
            <h2 className="mt-3 text-4xl md:text-5xl">
              Cambio a tacógrafo inteligente de segunda generación
            </h2>
            <p className="mt-5 text-lg text-muted-foreground">
              Los vehículos de transporte internacional con tacógrafo analógico o digital anterior a
              junio de 2019 debían sustituirlo antes del 31/12/2024, y los de tacógrafo inteligente
              de primera generación antes del 21/08/2025. Si aún no lo has cambiado, lo instalamos y
              calibramos en nuestras instalaciones.
            </p>
            <ul className="mt-7 space-y-3">
              {included.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <Check className="mt-1 size-5 shrink-0 text-primary" aria-hidden />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-6">
            <div className="rounded-lg bg-ink p-8 text-ink-foreground">
              <h3 className="text-3xl">Precio por unidad</h3>
              <dl className="mt-5 divide-y divide-ink-border">
                {prices.map((row) => (
                  <div key={row.range} className="flex items-baseline justify-between gap-4 py-4">
                    <dt className="text-ink-muted">{row.range}</dt>
                    <dd className="font-display text-4xl font-bold">{row.price}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="rounded-lg border bg-card p-8">
              <h3 className="text-3xl">Cheque Moderniza</h3>
              <p className="mt-3 text-muted-foreground">
                Somos proveedor de soluciones del programa de modernización de empresas de
                transporte por carretera (Plan de Recuperación, Next Generation EU), dirigido a
                pymes y autónomos. Cuantía de las ayudas:
              </p>
              <dl className="mt-4 divide-y">
                {grants.map((row) => (
                  <div key={row.range} className="flex items-baseline justify-between gap-4 py-3">
                    <dt>{row.range}</dt>
                    <dd className="font-display text-2xl font-semibold">{row.amount}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-4 text-sm text-muted-foreground">
                Consúltanos la vigencia de la convocatoria y los requisitos para tu empresa.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="container-site grid gap-12 py-20 lg:grid-cols-2 md:py-24">
        <div>
          <p className="eyebrow">Pide cita</p>
          <h2 className="mt-3 text-4xl md:text-5xl">Reserva la revisión de tu tacógrafo</h2>
          <p className="mt-5 max-w-lg text-lg text-muted-foreground">
            Indícanos el vehículo y el tipo de tacógrafo, o llámanos al{" "}
            <a
              href={site.phoneHref}
              className="font-semibold text-foreground underline underline-offset-4"
            >
              {site.phoneDisplay}
            </a>
            .
          </p>
        </div>
        <ContactForm defaultService="Tacógrafo" />
      </section>
    </>
  );
}
