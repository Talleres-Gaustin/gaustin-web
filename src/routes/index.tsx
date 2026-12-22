import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BadgeCheck,
  Gauge,
  LifeBuoy,
  MapPin,
  Phone,
  ScanSearch,
  Truck,
  Wrench,
} from "lucide-react";

import { ContactForm } from "@/components/site/ContactForm";
import { Button } from "@/components/ui/button";
import { site } from "@/lib/site";
import { MapEmbed } from "@/components/site/MapEmbed";
import { photos, shareImageMeta } from "@/lib/media";
import { loadSiteOrigin } from "@/lib/origin.functions";

const title = "Talleres Gaustin — Taller oficial Renault Trucks en Fraga";
const description =
  "Taller oficial Renault Trucks en Fraga (Huesca). También reparamos camiones de otras marcas, remolques y tacógrafos, con asistencia en carretera. Más de 30 años de experiencia.";

export const Route = createFileRoute("/")({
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
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "AutoRepair",
          name: site.legalName,
          telephone: "+34974470735",
          email: site.email,
          address: {
            "@type": "PostalAddress",
            streetAddress: site.addressLine,
            addressLocality: "Fraga",
            addressRegion: "Huesca",
            postalCode: "22520",
            addressCountry: "ES",
          },
        }),
      },
    ],
  }),
  component: Index,
});

const stats = [
  { value: "+30", label: "años de experiencia" },
  { value: "2.575", label: "m² de taller en dos naves" },
  { value: "5", label: "fosos de trabajo" },
  { value: "2", label: "vehículos de asistencia" },
];

const brands = ["Renault Trucks", "Stoneridge", "VDO", "Leciñena", "BPW", "WABCO"];

const services = [
  {
    icon: Truck,
    title: "Taller oficial Renault Trucks",
    text: "Somos taller oficial de la red Renault Trucks España, con nave propia, recambio original, formación de la marca y equipos renovados.",
  },
  {
    icon: Wrench,
    title: "Otras marcas",
    text: "Vehículo industrial y gama ligera de cualquier marca, con diagnosis WABCO y amplio recambio.",
  },
  {
    icon: Gauge,
    title: "Tacógrafos",
    text: "Servicio autorizado Stoneridge y VDO: analógico, digital e inteligente. Revisiones, sustituciones y descargas.",
  },
  {
    icon: BadgeCheck,
    title: "Remolques y semirremolques",
    text: "Servicio oficial Leciñena y BPW, con todas las garantías en la reparación.",
  },
  {
    icon: LifeBuoy,
    title: "Asistencia en carretera",
    text: "Dos vehículos equipados al completo para resolver la avería allí donde se ha parado el camión.",
  },
  {
    icon: ScanSearch,
    title: "Pre-ITV y diagnosis",
    text: "Estación pre-ITV, frenómetro y comprobadores de dirección y holguras. Sustitución de lunas.",
  },
];

const reasons = [
  {
    title: "Calidad certificada por AENOR",
    text: "Trabajamos bajo las normas UNE-EN ISO 9001:2015 y UNE 66102.",
  },
  {
    title: "Dos naves, una para cada necesidad",
    text: "1.250 m² de taller oficial Renault Trucks y 1.325 m² para otras marcas, remolques y tacógrafos.",
  },
  {
    title: "Técnicos en formación continua",
    text: "Personal cualificado, utillaje actualizado y herramientas de diagnosis de última generación.",
  },
  {
    title: "A pie de la A-2 y la AP-2",
    text: "Entre Barcelona y Zaragoza, a 25 km de Lleida. Entras y sales sin desviarte de tu ruta.",
  },
];

function Index() {
  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-ink text-ink-foreground">
        <img
          src={photos.hero}
          alt="Mecánico revisando un camión rojo en el foso de un taller"
          fetchPriority="high"
          width={1792}
          height={1008}
          className="absolute inset-0 -z-10 size-full object-cover object-[70%_center]"
        />
        <div
          className="absolute inset-0 -z-10 bg-linear-to-r from-ink via-ink/85 to-ink/10"
          aria-hidden
        />
        <div
          className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-linear-to-t from-ink to-transparent"
          aria-hidden
        />
        <div className="container-site pb-14 pt-20 md:pb-20 md:pt-32">
          <p className="eyebrow">Taller oficial Renault Trucks · Fraga (Huesca)</p>
          <h1 className="mt-4 max-w-3xl text-6xl sm:text-7xl lg:text-8xl">
            Tu camión, de vuelta a la <span className="text-primary">carretera</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-ink-muted md:text-xl">
            Reparamos vehículos industriales, remolques y tacógrafos desde hace más de 30 años, con
            instalaciones propias junto a la A-2 y la AP-2.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button asChild className="h-14 px-7 font-display text-xl uppercase tracking-wider">
              <a href={site.phoneHref}>
                <Phone aria-hidden /> Llamar al {site.phoneDisplay}
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              className="h-14 border-ink-foreground/40 bg-transparent px-7 font-display text-xl uppercase tracking-wider text-ink-foreground hover:bg-ink-foreground hover:text-ink"
            >
              <Link to="/contacto">
                Pedir cita <ArrowRight aria-hidden />
              </Link>
            </Button>
          </div>

          <dl className="mt-16 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-ink-border pt-8 md:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label}>
                <dt className="sr-only">{stat.label}</dt>
                <dd>
                  <span className="block font-display text-5xl font-bold leading-none md:text-6xl">
                    {stat.value}
                  </span>
                  <span className="mt-2 block text-sm uppercase tracking-wider text-ink-muted">
                    {stat.label}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Brands */}
      <section
        className="border-b bg-card"
        aria-label="Marcas de las que somos servicio oficial o autorizado"
      >
        <div className="container-site flex flex-col gap-4 py-6 md:flex-row md:items-center md:gap-10">
          <p className="shrink-0 text-sm uppercase tracking-widest text-muted-foreground">
            Servicio oficial y autorizado
          </p>
          <ul className="flex flex-wrap gap-x-8 gap-y-2">
            {brands.map((brand) => (
              <li
                key={brand}
                className="font-display text-2xl font-semibold uppercase tracking-wide"
              >
                {brand}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Services */}
      <section className="container-site py-20 md:py-28">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow">Servicios</p>
            <h2 className="mt-3 max-w-2xl text-5xl md:text-6xl">
              Todo lo que tu flota necesita en un solo taller
            </h2>
          </div>
          <Link
            to="/servicios"
            className="inline-flex items-center gap-2 font-display text-xl font-semibold uppercase tracking-wider text-primary hover:text-primary-strong"
          >
            Ver todos los servicios <ArrowRight className="size-5" aria-hidden />
          </Link>
        </div>
        <ul className="mt-12 grid gap-px overflow-hidden rounded-lg border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <li
              key={service.title}
              className="group bg-card p-8 transition-colors hover:bg-ink hover:text-ink-foreground"
            >
              <service.icon className="size-9 text-primary" strokeWidth={1.6} aria-hidden />
              <h3 className="mt-6 text-3xl">{service.title}</h3>
              <p className="mt-3 text-muted-foreground group-hover:text-ink-muted">
                {service.text}
              </p>
            </li>
          ))}
        </ul>
      </section>

      {/* Roadside assistance */}
      <section className="bg-ink text-ink-foreground">
        <div className="container-site grid items-center gap-10 py-20 md:grid-cols-[1.1fr_1fr] md:py-24">
          <div>
            <p className="eyebrow">Asistencia en carretera</p>
            <h2 className="mt-3 text-5xl md:text-6xl">¿Parado en ruta? Vamos nosotros</h2>
            <p className="mt-5 max-w-lg text-lg text-ink-muted">
              Disponemos de dos vehículos de asistencia equipados al completo para solucionar las
              averías que dejan el camión paralizado, sin posibilidad de llegar al taller.
            </p>
            <Button
              asChild
              className="mt-8 h-14 px-7 font-display text-xl uppercase tracking-wider"
            >
              <a href={site.phoneHref}>
                <Phone aria-hidden /> {site.phoneDisplay}
              </a>
            </Button>
          </div>
          <figure className="relative mx-auto w-full max-w-md">
            <img
              src={photos.furgoneta}
              alt="Furgoneta de asistencia en carretera de Talleres Gaustin"
              width={400}
              height={300}
              loading="lazy"
              className="w-full rounded-lg"
            />
            <div className="hazard-stripe absolute inset-x-0 -bottom-3" aria-hidden />
          </figure>
        </div>
      </section>

      {/* Why us */}
      <section className="container-site grid gap-12 py-20 md:grid-cols-2 md:py-28">
        <div>
          <p className="eyebrow">Por qué Gaustin</p>
          <h2 className="mt-3 text-5xl md:text-6xl">
            Taller oficial Renault Trucks, con trato cercano
          </h2>
          <img
            src={photos.fachada}
            alt="Fachada de las instalaciones de Talleres Gaustin en Fraga"
            width={1024}
            height={576}
            loading="lazy"
            className="mt-8 w-full rounded-lg shadow-lift"
          />
        </div>
        <ol className="divide-y border-y md:self-end">
          {reasons.map((reason, index) => (
            <li key={reason.title} className="grid grid-cols-[auto_minmax(0,1fr)] gap-6 py-7">
              <span className="font-display text-4xl font-bold leading-none text-primary">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="text-2xl">{reason.title}</h3>
                <p className="mt-2 text-muted-foreground">{reason.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Location + form */}
      <section className="border-t bg-secondary">
        <div className="container-site grid gap-12 py-20 lg:grid-cols-2 md:py-28">
          <div>
            <p className="eyebrow">Pide cita</p>
            <h2 className="mt-3 text-5xl md:text-6xl">Cuéntanos qué necesitas</h2>
            <p className="mt-5 max-w-lg text-lg text-muted-foreground">
              Déjanos tus datos y el servicio que buscas. También puedes llamarnos directamente al{" "}
              <a
                href={site.phoneHref}
                className="font-semibold text-foreground underline underline-offset-4"
              >
                {site.phoneDisplay}
              </a>
              .
            </p>
            <div className="mt-8 overflow-hidden rounded-lg border bg-card">
              <MapEmbed className="h-64 w-full border-0" />
              <div className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
                <p className="flex items-start gap-3">
                  <MapPin className="mt-1 size-5 shrink-0 text-primary" aria-hidden />
                  <span>
                    {site.addressLine}, {site.city}
                    <span className="block text-sm text-muted-foreground">
                      A-2, salidas 436 (Serós – Fraga) y 439 (Fraga Este)
                    </span>
                  </span>
                </p>
                <a
                  href={site.mapsDirections}
                  target="_blank"
                  rel="noreferrer"
                  className="shrink-0 font-display text-lg font-semibold uppercase tracking-wider text-primary hover:text-primary-strong"
                >
                  Cómo llegar
                </a>
              </div>
            </div>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
