<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules

- Site content (phone, address, nav, service list) lives in `src/lib/site.ts`; pages read it from there. Why: one place to update business details.
- The contact form writes through the `submitContact` server function, which stores with the public key under the insert-only policy on `contact_submissions`, then calls `notifyOwner`; no private key is needed to store. Why: the form must also work on Netlify, where Lovable's private keys do not exist.
- `netlify.toml` configures the Netlify deploy and proxies nothing to Lovable. Why: the site must run complete on its own hosting.
- Photos (WebP) live in `public/images/` and PDFs in `public/documentos/`, with their paths listed in `src/lib/media.ts`; do not add `lovable-assets` pointers for site media. Why: the owner wants every file served by the site's own hosting.
- Link-preview images go through `shareImageMeta` with the origin from the `loadSiteOrigin` route loader, on leaf routes only. Why: previews need absolute URLs and the final domain is not fixed in code.
- Visitor consent is read and saved only through `src/lib/consent.ts` (banner in `CookieConsent.tsx`, defaults script first in `__root.tsx` head scripts); Google Maps loads only through `MapEmbed`. Why: one stored answer per purpose and no third-party cookies before the visitor asks.
