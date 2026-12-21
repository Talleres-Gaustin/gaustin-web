import { Link, createFileRoute } from "@tanstack/react-router";

import { LegalPage, type LegalSection } from "@/components/site/LegalPage";
import { analyticsNotice, hostingCookieNotice, lovablePrivacyUrl } from "@/lib/legal";
import { site } from "@/lib/site";

const title = "Política de privacidad — Talleres Gaustin";
const description =
  "Cómo trata Talleres Gaustin los datos personales que nos envías desde esta web y qué derechos tienes.";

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

const sections: LegalSection[] = [
  {
    title: "Responsable del tratamiento",
    body: (
      <p>
        {site.legalName}, CIF {site.cif}. {site.addressLine}, {site.city}. Teléfono{" "}
        <a href={site.phoneHref}>{site.phoneDisplay}</a>. Correo{" "}
        <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>
    ),
  },
  {
    title: "Qué datos recogemos",
    body: (
      <p>
        Los que nos facilitas en el formulario de contacto: nombre, teléfono, correo electrónico,
        empresa, servicio de interés y mensaje.
      </p>
    ),
  },
  {
    title: "Para qué los usamos",
    body: (
      <p>
        Únicamente para responder a tu solicitud y gestionar la cita, el presupuesto o el servicio
        que nos pides. No los usamos para enviarte publicidad ni tomamos decisiones automatizadas
        con ellos.
      </p>
    ),
  },
  {
    title: "Base legal",
    body: (
      <p>
        Tu consentimiento, que das al marcar la casilla y enviar el formulario (art. 6.1.a del
        RGPD), y la aplicación de medidas precontractuales a petición tuya (art. 6.1.b del RGPD).
        Puedes retirar tu consentimiento en cualquier momento.
      </p>
    ),
  },
  {
    title: "Cuánto tiempo los conservamos",
    body: (
      <p>
        Mientras sea necesario para atender tu solicitud y, después, durante los plazos que exija
        la ley. Si te conviertes en cliente, durante la relación comercial y los plazos legales
        aplicables.
      </p>
    ),
  },
  {
    title: "A quién se comunican",
    body: (
      <p>
        No cedemos tus datos a terceros, salvo obligación legal. Acceden a ellos, como encargados
        del tratamiento y solo para prestarnos servicio, los proveedores que alojan esta web y su
        base de datos y que nos envían el aviso de tu mensaje por correo.
      </p>
    ),
  },
  {
    title: "Tus derechos",
    body: (
      <>
        <p>
          Puedes pedir el acceso, la rectificación o la supresión de tus datos, la limitación del
          tratamiento, oponerte a él y solicitar su portabilidad escribiendo a{" "}
          <a href={`mailto:${site.email}`}>{site.email}</a> o a nuestra dirección postal, indicando
          qué derecho quieres ejercer.
        </p>
        <p>
          Si crees que no hemos atendido bien tu solicitud, puedes presentar una reclamación ante
          la Agencia Española de Protección de Datos (
          <a href="https://www.aepd.es" target="_blank" rel="noreferrer">
            www.aepd.es
          </a>
          ).
        </p>
      </>
    ),
  },
  {
    title: "Medición de visitas",
    body: (
      <>
        {analyticsNotice.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <p>
          La <a href={lovablePrivacyUrl}>política de privacidad de Lovable</a> explica cómo trata
          estos datos.
        </p>
      </>
    ),
  },
  {
    title: "Servicios de terceros",
    body: (
      <>
        <p>{hostingCookieNotice}</p>
        <p>
          <strong>Google Maps.</strong> El mapa solo se carga cuando pulsas «Ver mapa». A partir
          de ese momento Google recibe tu dirección IP y puede guardar sus propias cookies.
        </p>
        <p>
          <strong>Google Fonts.</strong> Las tipografías de la web se descargan de los servidores
          de Google, que reciben tu dirección IP al cargarlas.
        </p>
        <p>
          Más detalle en nuestra <Link to="/cookies">política de cookies</Link>.
        </p>
      </>
    ),
  },
];

function Privacidad() {
  return <LegalPage title="Política de privacidad" sections={sections} />;
}
