import { createFileRoute } from "@tanstack/react-router";
import { FileText } from "lucide-react";

import { CtaBand } from "@/components/site/CtaBand";
import { PageHero } from "@/components/site/PageHero";
import { documents, shareImageMeta } from "@/lib/media";
import { loadSiteOrigin } from "@/lib/origin.functions";

const title = "Calidad certificada ISO 9001 y UNE 66102 — Talleres Gaustin";
const description =
  "Talleres Gaustin trabaja bajo las certificaciones UNE-EN ISO 9001:2015 y UNE 66102. Consulta nuestra política de calidad y los certificados.";

export const Route = createFileRoute("/calidad")({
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
  component: Calidad,
});

const docs = [
  { name: "Política de Calidad", detail: "Documento PDF", url: documents.politicaCalidad },
  {
    name: "Certificados ISO 2025-2028",
    detail: "UNE-EN ISO 9001:2015 y UNE 66102 · PDF",
    url: documents.certificados,
  },
];

function Calidad() {
  return (
    <>
      <PageHero eyebrow="Certificado y política de calidad" title="Calidad que se puede comprobar">
        Nuestro objetivo es ofrecer la máxima calidad y servicio a todos nuestros clientes: personal
        técnico formado, instalaciones en mejora continua y utillaje actualizado.
      </PageHero>

      <section className="container-site grid gap-12 py-20 md:grid-cols-2 md:py-24">
        <div>
          <p className="eyebrow">Certificaciones</p>
          <h2 className="mt-3 text-4xl md:text-5xl">UNE-EN ISO 9001:2015 y UNE 66102</h2>
          <p className="mt-5 text-lg text-muted-foreground">
            Trabajamos bajo un sistema de gestión de calidad certificado, que avala tanto la
            reparación de vehículos industriales como nuestra actividad como centro técnico de
            tacógrafos.
          </p>
        </div>
        <ul className="space-y-4">
          {docs.map((doc) => (
            <li key={doc.name}>
              <a
                href={doc.url}
                target="_blank"
                rel="noreferrer"
                className="group grid grid-cols-[auto_minmax(0,1fr)] items-center gap-5 rounded-lg border bg-card p-6 transition-colors hover:border-primary"
              >
                <FileText className="size-10 text-primary" strokeWidth={1.5} aria-hidden />
                <span>
                  <span className="block font-display text-2xl font-semibold uppercase tracking-wide group-hover:text-primary">
                    {doc.name}
                  </span>
                  <span className="text-sm text-muted-foreground">{doc.detail}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <CtaBand />
    </>
  );
}
