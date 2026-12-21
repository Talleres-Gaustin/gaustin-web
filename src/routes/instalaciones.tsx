import { createFileRoute } from "@tanstack/react-router";
import { Check } from "lucide-react";

import entrada from "@/assets/entrada-talleres-gaustin.jpg.asset.json";
import foso from "@/assets/foso-taller.jpg.asset.json";
import exterior from "@/assets/nave-multimarca-exterior.jpg.asset.json";
import multimarca from "@/assets/nave-multimarca.jpg.asset.json";
import renault from "@/assets/nave-renault-trucks.jpg.asset.json";
import recambios from "@/assets/recambios.jpg.asset.json";
import { CtaBand } from "@/components/site/CtaBand";
import { PageHero } from "@/components/site/PageHero";
import { site } from "@/lib/site";

const title = "Instalaciones — Dos naves y 2.575 m² de taller en Fraga | Talleres Gaustin";
const description =
  "Nave Renault Trucks de 1.250 m² con 3 fosos, frenómetro y puente grúa, y nave multimarca de 1.325 m². En la N-II km 437, junto a la A-2 y la AP-2.";

export const Route = createFileRoute("/instalaciones")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Instalaciones,
});

const naves = [
  {
    name: "Nave Renault Trucks",
    size: "1.250 m²",
    text: "Dedicada fundamentalmente a la reparación del vehículo industrial de la marca Renault Trucks, con toda la maquinaria y el recambio necesarios.",
    points: ["3 fosos", "Frenómetro y puente grúa", "Estación pre-ITV", "Comprobador de dirección y de holguras"],
    photos: [
      { url: renault.url, alt: "Exterior de la nave Renault Trucks" },
      { url: foso.url, alt: "Fosos y frenómetro de la nave Renault Trucks" },
      { url: recambios.url, alt: "Mostrador de recambios" },
    ],
  },
  {
    name: "Nave multimarca",
    size: "1.325 m²",
    text: "Reparación de remolques y semirremolques, sustitución de lunas parabrisas y reparación multimarca de vehículo industrial y de gama ligera, con un amplio recambio.",
    points: [
      "2 fosos",
      "2 juegos de columnas elevadoras",
      "Zona de instalación y verificación de tacógrafos Stoneridge y VDO",
    ],
    photos: [
      { url: exterior.url, alt: "Exterior de la nave multimarca" },
      { url: multimarca.url, alt: "Interior de la nave multimarca" },
      { url: entrada.url, alt: "Entrada principal de Talleres Gaustin" },
    ],
  },
];

function Instalaciones() {
  return (
    <>
      <PageHero eyebrow="Instalaciones" title="Dos naves contiguas, 2.575 m² de taller">
        Una dedicada a Renault Trucks y otra a multimarca, remolques y tacógrafos. Espacio y medios
        para camiones, furgonetas y semirremolques.
      </PageHero>

      {naves.map((nave, index) => (
        <section key={nave.name} className={index % 2 === 1 ? "border-y bg-secondary" : ""}>
          <div className="container-site grid gap-12 py-20 md:grid-cols-2 md:py-24">
            <div>
              <p className="font-display text-7xl font-bold leading-none text-primary">{nave.size}</p>
              <h2 className="mt-4 text-4xl md:text-5xl">{nave.name}</h2>
              <p className="mt-5 text-lg text-muted-foreground">{nave.text}</p>
              <ul className="mt-7 space-y-3">
                {nave.points.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <Check className="mt-1 size-5 shrink-0 text-primary" aria-hidden />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="grid grid-cols-2 content-start gap-4">
              {nave.photos.map((photo, i) => (
                <img
                  key={photo.url}
                  src={photo.url}
                  alt={photo.alt}
                  loading="lazy"
                  className={`w-full rounded-lg object-cover ${i === 0 ? "col-span-2 aspect-[16/9]" : "aspect-[4/3]"}`}
                />
              ))}
            </div>
          </div>
        </section>
      ))}

      <section className="container-site grid gap-10 py-20 md:grid-cols-2 md:py-24">
        <div>
          <p className="eyebrow">Situación</p>
          <h2 className="mt-3 text-4xl md:text-5xl">En plena ruta Barcelona – Zaragoza</h2>
          <p className="mt-5 text-lg text-muted-foreground">
            Estamos en Fraga (Huesca), en la Nacional II, km 437, junto a la autopista AP-2 y con
            acceso directo desde la autovía A-2 por las salidas 436 (Serós – Fraga) y 439 (Fraga
            Este). A 25 km de Lleida.
          </p>
          <a
            href={site.mapsDirections}
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-block font-display text-xl font-semibold uppercase tracking-wider text-primary hover:text-primary-strong"
          >
            Cómo llegar
          </a>
        </div>
        <iframe
          title="Mapa de Talleres Gaustin en Fraga"
          src={site.mapsEmbed}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="h-80 w-full rounded-lg border"
        />
      </section>

      <CtaBand />
    </>
  );
}
