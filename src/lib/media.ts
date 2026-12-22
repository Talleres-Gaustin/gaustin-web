/** Photos and documents served from this site's own `public/` folder. */
const photo = (name: string) => `/images/${name}.webp`;

export const photos = {
  hero: photo("hero-taller"),
  fachada: photo("fachada-talleres-gaustin"),
  entrada: photo("entrada-talleres-gaustin"),
  entrega: photo("entrega-renault-t"),
  entrega2: photo("entrega-renault-t-2"),
  foso: photo("foso-taller"),
  furgoneta: photo("furgoneta-asistencia"),
  furgonetaFrontal: photo("furgoneta-asistencia-frontal"),
  furgonetaInterior: photo("furgoneta-asistencia-interior"),
  naveOtrasMarcas: photo("nave-multimarca"),
  naveOtrasMarcasExterior: photo("nave-multimarca-exterior"),
  naveRenault: photo("nave-renault-trucks"),
  recambios: photo("recambios"),
} as const;

export const documents = {
  politicaCalidad: "/documentos/politica-calidad.pdf",
  certificados: "/documentos/certificados-iso-9001-une-66102.pdf",
} as const;

/** 1200x630 crop of the facade photo, used as the link preview on WhatsApp and social networks. */
const shareImagePath = "/images/talleres-gaustin-fachada-1200x630.jpg";

/** Link-preview tags for a route's head(); empty when the site origin is unknown. */
export function shareImageMeta(origin: string | undefined) {
  if (!origin) return [];
  const url = `${origin}${shareImagePath}`;
  return [
    { property: "og:image", content: url },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    { property: "og:image:alt", content: "Fachada de Talleres Gaustin en Fraga" },
    { name: "twitter:image", content: url },
  ];
}
