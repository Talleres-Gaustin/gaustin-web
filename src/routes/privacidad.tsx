import { createFileRoute } from "@tanstack/react-router";

import { PageHero } from "@/components/site/PageHero";
import { site } from "@/lib/site";

const title = "Privacidad — Talleres Gaustin";
const description =
  "Cómo trata Talleres Gaustin los datos que nos envías a través del formulario de contacto de esta web.";

export const Route = createFileRoute("/privacidad")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Privacidad,
});

const sections = [
  {
    title: "Responsable",
    text: `${site.legalName}, ${site.addressLine}, ${site.city}. Correo: ${site.email}.`,
  },
  {
    title: "Qué datos recogemos",
    text: "Los que nos facilitas en el formulario de contacto: nombre, teléfono, correo electrónico, empresa, servicio de interés y mensaje.",
  },
  {
    title: "Para qué los usamos",
    text: "Únicamente para responder a tu solicitud y gestionar la cita o el servicio que nos pides.",
  },
  {
    title: "Tus derechos",
    text: `Puedes solicitar el acceso, la rectificación o la supresión de tus datos escribiendo a ${site.email}.`,
  },
  {
    title: "Mapa",
    text: "Las páginas con mapa cargan contenido de Google Maps, que puede usar sus propias cookies.",
  },
];

function Privacidad() {
  return (
    <>
      <PageHero eyebrow="Información legal" title="Privacidad" />
      <section className="container-site py-16 md:py-20">
        <dl className="max-w-3xl space-y-8">
          {sections.map((section) => (
            <div key={section.title}>
              <dt>
                <h2 className="text-3xl">{section.title}</h2>
              </dt>
              <dd className="mt-3 text-lg text-muted-foreground">{section.text}</dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  );
}
