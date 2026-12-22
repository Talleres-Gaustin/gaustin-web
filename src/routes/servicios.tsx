import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";

import entrega2 from "@/assets/entrega-renault-t-2.jpg.asset.json";
import entrega from "@/assets/entrega-renault-t.jpg.asset.json";
import foso from "@/assets/foso-taller.jpg.asset.json";
import frontal from "@/assets/furgoneta-asistencia-frontal.jpg.asset.json";
import interior from "@/assets/furgoneta-asistencia-interior.jpg.asset.json";
import furgoneta from "@/assets/furgoneta-asistencia.jpg.asset.json";
import multimarca from "@/assets/nave-multimarca.jpg.asset.json";
import { CtaBand } from "@/components/site/CtaBand";
import { PageHero } from "@/components/site/PageHero";

const title = "Servicios — Talleres Gaustin, taller oficial Renault Trucks en Fraga";
const description =
  "Taller oficial Renault Trucks, reparación de otras marcas, remolques Leciñena y BPW, diagnosis WABCO, tacógrafos y asistencia en carretera en Fraga (Huesca).";

export const Route = createFileRoute("/servicios")({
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
  component: Servicios,
});

type Photo = { url: string; alt: string };

const blocks: {
  id: string;
  eyebrow: string;
  title: string;
  paragraphs: string[];
  points: string[];
  photos: Photo[];
}[] = [
  {
    id: "renault-trucks",
    eyebrow: "Taller oficial de la marca",
    title: "Taller oficial Renault Trucks",
    paragraphs: [
      "Talleres Gaustin es taller oficial de la Red Renault Trucks España (Punto de Servicio de la marca). Por sus instalaciones y su ubicación junto a la A-2 y la AP-2, es una parada de referencia dentro de la red.",
      "La formación continua y la renovación de equipos nos permiten ofrecer un servicio con las máximas garantías, superando los controles de calidad de la marca.",
    ],
    points: [
      "Nave de 1.250 m² dedicada a Renault Trucks",
      "Gamas T, T High, K, C, D, D Wide y Master",
      "Recambio y maquinaria específicos de la marca",
    ],
    photos: [
      { url: entrega.url, alt: "Renault Trucks Gama T entregado en las instalaciones" },
      { url: entrega2.url, alt: "Cabeza tractora Renault Trucks en el taller" },
    ],
  },
  {
    id: "multimarca",
    eyebrow: "Todas las marcas",
    title: "Otras marcas y remolques",
    paragraphs: [
      "Somos taller oficial Leciñena y BPW, con todas las garantías en la reparación de remolques y semirremolques.",
      "Como servicio WABCO contamos con la herramienta de diagnosis Wabco Easy, que garantiza fiabilidad en las reparaciones de todo tipo de vehículos industriales.",
    ],
    points: [
      "Vehículo industrial y gama ligera de cualquier marca",
      "Remolques y semirremolques: Leciñena y BPW",
      "Sustitución de lunas parabrisas",
      "Estación pre-ITV, frenómetro y comprobador de holguras",
    ],
    photos: [
      { url: multimarca.url, alt: "Interior de la nave multimarca" },
      { url: foso.url, alt: "Zona de fosos y frenómetro del taller" },
    ],
  },
  {
    id: "asistencia",
    eyebrow: "Fuera del taller",
    title: "Asistencia en carretera",
    paragraphs: [
      "Para cualquier intervención fuera de las instalaciones disponemos de dos vehículos de asistencia equipados al completo.",
      "Están preparados para solucionar las averías que obligan a tener paralizado el vehículo, sin posibilidad de llegar al taller reparador.",
    ],
    points: [
      "Dos unidades con herramienta y generador a bordo",
      "Intervención en el punto de la avería",
    ],
    photos: [
      { url: furgoneta.url, alt: "Furgoneta de asistencia en carretera" },
      { url: frontal.url, alt: "Vista frontal del vehículo de asistencia" },
      { url: interior.url, alt: "Interior equipado del vehículo de asistencia" },
    ],
  },
];

function Servicios() {
  return (
    <>
      <PageHero eyebrow="Servicios" title="Mecánica industrial con garantía de marca">
        Camiones, furgonetas, remolques y tacógrafos. Un solo taller para mantener tu flota en
        marcha.
      </PageHero>

      {blocks.map((block, index) => (
        <section key={block.id} id={block.id} className={index % 2 === 1 ? "border-y bg-secondary" : ""}>
          <div className="container-site grid gap-12 py-20 md:grid-cols-2 md:py-24">
            <div>
              <p className="eyebrow">{block.eyebrow}</p>
              <h2 className="mt-3 text-4xl md:text-5xl">{block.title}</h2>
              {block.paragraphs.map((p) => (
                <p key={p} className="mt-5 text-lg text-muted-foreground">
                  {p}
                </p>
              ))}
              <ul className="mt-7 space-y-3">
                {block.points.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <Check className="mt-1 size-5 shrink-0 text-primary" aria-hidden />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="grid grid-cols-2 content-start gap-4">
              {block.photos.map((photo, i) => (
                <img
                  key={photo.url}
                  src={photo.url}
                  alt={photo.alt}
                  loading="lazy"
                  className={`aspect-[4/3] w-full rounded-lg object-cover ${
                    block.photos.length === 3 && i === 0 ? "col-span-2" : ""
                  }`}
                />
              ))}
            </div>
          </div>
        </section>
      ))}

      <section className="container-site py-20">
        <div className="flex flex-col gap-6 rounded-lg bg-ink p-8 text-ink-foreground md:flex-row md:items-center md:justify-between md:p-12">
          <div>
            <p className="eyebrow">Tacógrafos</p>
            <h2 className="mt-3 text-4xl md:text-5xl">Analógico, digital e inteligente</h2>
            <p className="mt-3 max-w-xl text-ink-muted">
              Servicio autorizado Stoneridge y VDO: revisiones periódicas, sustituciones y descargas.
            </p>
          </div>
          <Link
            to="/tacografos"
            className="inline-flex shrink-0 items-center gap-2 font-display text-xl font-semibold uppercase tracking-wider text-primary hover:text-ink-foreground"
          >
            Ver servicio de tacógrafos <ArrowRight className="size-5" aria-hidden />
          </Link>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
