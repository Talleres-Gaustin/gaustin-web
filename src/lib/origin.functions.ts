import { createIsomorphicFn, createServerFn } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";

const getRequestOrigin = createServerFn({ method: "GET" }).handler(() => {
  const req = getRequest();
  const url = new URL(req.url);
  // x-forwarded-host is proxy-sanitized only behind the sandbox's localhost
  // rewrite; elsewhere it is client-spoofable, so trust the request URL.
  const sandboxHost = url.hostname === "localhost" ? req.headers.get("x-forwarded-host") : null;
  return sandboxHost ? `https://${sandboxHost}` : url.origin;
});

/**
 * Route loader giving head() the site origin for absolute link-preview URLs.
 * Never throws: without an origin the preview tags are simply left out.
 */
export const loadSiteOrigin = createIsomorphicFn()
  .server(async () => {
    try {
      return await getRequestOrigin();
    } catch {
      return "";
    }
  })
  .client(async () => window.location.origin);
