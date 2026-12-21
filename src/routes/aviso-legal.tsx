import { Link, createFileRoute } from "@tanstack/react-router";

import { LegalPage, type LegalSection } from "@/components/site/LegalPage";
import { site } from "@/lib/site";

const title = "Aviso legal — Talleres Gaustin";
const description =
  "Datos identificativos de Talleres Gaustin, S.L. y condiciones de uso de esta web.";

export const Route = createFileRoute("/aviso-legal")({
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
  component: AvisoLegal,
});

const sections: LegalSection[] = [
  {
    title: "Titular de la web",
    body: (
      <>
        <p>
          En cumplimiento del artículo 10 de la Ley 34/2002, de Servicios de la Sociedad de la
          Información y de Comercio Electrónico (LSSI-CE), se informa de los datos del titular:
        </p>
        <ul>
          <li>
            <strong>Razón social:</strong> {site.legalName}
          </li>
          <li>
            <strong>CIF:</strong> {site.cif}
          </li>
          <li>
            <strong>Domicilio:</strong> {site.addressLine}, {site.city}
          </li>
          <li>
            <strong>Teléfono:</strong> <a href={site.phoneHref}>{site.phoneDisplay}</a>
          </li>
          <li>
            <strong>Correo electrónico:</strong> <a href={`mailto:${site.email}`}>{site.email}</a>
          </li>
          <li>
            <strong>Actividad:</strong> reparación y mantenimiento de vehículos industriales,
            remolques y tacógrafos
          </li>
        </ul>
      </>
    ),
  },
  {
    title: "Objeto",
    body: (
      <p>
        Esta web informa sobre los servicios de {site.name} y permite pedir cita o información. El
        acceso es gratuito y navegar por ella supone aceptar este aviso legal.
      </p>
    ),
  },
  {
    title: "Condiciones de uso",
    body: (
      <p>
        Te comprometes a usar la web de forma lícita, sin dañar su funcionamiento ni los derechos
        de terceros, y a facilitar datos veraces en el formulario de contacto.
      </p>
    ),
  },
  {
    title: "Precios e información",
    body: (
      <p>
        Los precios, ayudas y plazos que aparecen en la web son orientativos y no constituyen una
        oferta vinculante. El presupuesto definitivo es el que te entregamos en el taller.
      </p>
    ),
  },
  {
    title: "Propiedad intelectual e industrial",
    body: (
      <p>
        Los textos, fotografías, diseño y logotipo de la web pertenecen a {site.legalName} o se
        usan con autorización. No pueden reproducirse sin permiso. Las marcas de terceros que
        aparecen, como Renault Trucks, Leciñena o BPW, pertenecen a sus respectivos titulares.
      </p>
    ),
  },
  {
    title: "Responsabilidad",
    body: (
      <p>
        Procuramos que la información esté actualizada y que la web funcione sin interrupciones,
        pero no podemos garantizarlo en todo momento. No respondemos del contenido de las webs de
        terceros a las que enlazamos.
      </p>
    ),
  },
  {
    title: "Protección de datos y cookies",
    body: (
      <p>
        Consulta la <Link to="/privacidad">política de privacidad</Link> y la{" "}
        <Link to="/cookies">política de cookies</Link>.
      </p>
    ),
  },
  {
    title: "Legislación aplicable",
    body: (
      <p>
        Este aviso legal se rige por la legislación española. Cualquier controversia se someterá a
        los juzgados y tribunales que correspondan conforme a la ley.
      </p>
    ),
  },
];

function AvisoLegal() {
  return <LegalPage title="Aviso legal" sections={sections} />;
}
