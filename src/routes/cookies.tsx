import { createFileRoute } from "@tanstack/react-router";

import { openCookieSettings } from "@/components/site/CookieConsent";
import { LegalPage, type LegalSection } from "@/components/site/LegalPage";
import { analyticsNotice, hostingCookieNotice, lovablePrivacyUrl } from "@/lib/legal";

const title = "Política de cookies — Talleres Gaustin";
const description =
  "Qué cookies y tecnologías similares usa la web de Talleres Gaustin, para qué sirven y cómo cambiar tu elección.";

export const Route = createFileRoute("/cookies")({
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
  component: Cookies,
});

const sections: LegalSection[] = [
  {
    title: "Qué es una cookie",
    body: (
      <p>
        Un pequeño archivo que una web guarda en tu navegador para recordar información entre
        visitas. Hay tecnologías parecidas, como el almacenamiento local del navegador, a las que
        se aplican las mismas reglas.
      </p>
    ),
  },
  {
    title: "Necesarias",
    body: (
      <>
        <p>{hostingCookieNotice}</p>
        <p>
          Además, tu respuesta al aviso de cookies se guarda en el almacenamiento local de tu
          navegador para no volver a preguntarte en cada visita.
        </p>
        <p>Estas no requieren tu permiso porque la web no funciona sin ellas.</p>
      </>
    ),
  },
  {
    title: "Analítica",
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
    title: "De terceros",
    body: (
      <>
        <p>
          <strong>Google Maps.</strong> El mapa de nuestra ubicación solo se carga cuando pulsas
          «Ver mapa». A partir de ese momento Google recibe tu dirección IP y puede guardar sus
          propias cookies, que gestiona según la{" "}
          <a href="https://policies.google.com/privacy" target="_blank" rel="noreferrer">
            política de privacidad de Google
          </a>
          . Si no lo cargas, Google Maps no guarda nada.
        </p>
        <p>
          <strong>Google Fonts.</strong> Las tipografías se descargan de los servidores de Google,
          que reciben tu dirección IP al cargarlas.
        </p>
      </>
    ),
  },
  {
    title: "Cómo cambiar tu elección",
    body: (
      <>
        <p>
          Puedes cambiarla cuando quieras desde{" "}
          <button
            type="button"
            onClick={openCookieSettings}
            className="font-medium text-foreground underline underline-offset-4"
          >
            Configuración de cookies
          </button>
          , también disponible al pie de todas las páginas.
        </p>
        <p>
          También puedes borrar o bloquear las cookies desde los ajustes de tu navegador (Chrome,
          Firefox, Safari o Edge), en el apartado de privacidad.
        </p>
      </>
    ),
  },
];

function Cookies() {
  return <LegalPage title="Política de cookies" sections={sections} />;
}
