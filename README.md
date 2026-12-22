# Talleres Gaustin

Web de Talleres Gaustin, S.L., taller oficial Renault Trucks en Fraga (Huesca).

## Contenido

- Los datos de la empresa (teléfono, dirección, menú) están en `src/lib/site.ts`.
- Las fotos están en `public/images/` (formato WebP) y los PDF en `public/documentos/`; sus rutas se listan en `src/lib/media.ts`.
- Las tareas pendientes están en `roadmap.md`.

## Desarrollo

Hace falta Node.js 22 y npm.

```sh
npm i
npm run dev
```

## Despliegue

`netlify.toml` contiene la configuración para Netlify (`npm run build`).
