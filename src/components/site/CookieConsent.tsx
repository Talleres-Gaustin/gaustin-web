import { Link, useLocation } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";

import { Switch } from "@/components/ui/switch";
import { needsAnswer, onConsentChange, readChoice, saveChoices, type Purpose } from "@/lib/consent";

const PURPOSES: Purpose[] = ["analytics"];
// On these pages the banner never blocks, so the visitor can read before choosing.
const POLICY_PATHS = ["/privacidad", "/cookies", "/aviso-legal"];
const OPEN_SETTINGS_EVENT = "open-cookie-settings";
const SITE_CONTENT_ID = "site-content";

export function openCookieSettings() {
  window.dispatchEvent(new Event(OPEN_SETTINGS_EVENT));
}

const equalButton =
  "inline-flex h-11 flex-1 items-center justify-center rounded-md border border-foreground bg-background px-4 font-display text-base font-semibold uppercase tracking-wider text-foreground transition-colors hover:bg-muted";

export function CookieConsent() {
  const pathname = useLocation({ select: (location) => location.pathname });
  const [view, setView] = useState<"closed" | "banner" | "settings">("closed");
  const [pending, setPending] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [privacySignal, setPrivacySignal] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let active = true;
    const sync = () => {
      void needsAnswer(PURPOSES).then((needed) => {
        if (!active) return;
        setPending(needed);
        setView((current) => {
          if (needed) return current === "closed" ? "banner" : current;
          return current === "banner" ? "closed" : current;
        });
      });
    };
    const openSettings = () => {
      setAnalytics(readChoice("analytics") === "granted");
      setPrivacySignal(
        (navigator as unknown as { globalPrivacyControl?: boolean }).globalPrivacyControl === true,
      );
      setView("settings");
    };
    sync();
    const unsubscribe = onConsentChange(sync);
    window.addEventListener(OPEN_SETTINGS_EVENT, openSettings);
    return () => {
      active = false;
      unsubscribe();
      window.removeEventListener(OPEN_SETTINGS_EVENT, openSettings);
    };
  }, []);

  const open = view !== "closed";
  const onPolicyPage = POLICY_PATHS.some((path) => pathname.replace(/\/$/, "") === path);
  const blocking = open && !(pending && onPolicyPage);

  // Blocking dialog: the page behind is inert and cannot scroll.
  useEffect(() => {
    if (!blocking) return;
    const content = document.getElementById(SITE_CONTENT_ID);
    const previousOverflow = document.body.style.overflow;
    content?.setAttribute("inert", "");
    document.body.style.overflow = "hidden";
    return () => {
      content?.removeAttribute("inert");
      document.body.style.overflow = previousOverflow;
    };
  }, [blocking]);

  useEffect(() => {
    if (blocking) panelRef.current?.querySelector<HTMLElement>("button, a[href]")?.focus();
  }, [blocking, view]);

  // Plain panel: keep the end of the policy readable above it.
  useEffect(() => {
    if (!open || blocking) return;
    const content = document.getElementById(SITE_CONTENT_ID);
    const panel = panelRef.current;
    if (!content || !panel) return;
    const pad = () => {
      content.style.paddingBottom = `${panel.offsetHeight}px`;
    };
    pad();
    const observer = new ResizeObserver(pad);
    observer.observe(panel);
    return () => {
      observer.disconnect();
      content.style.paddingBottom = "";
    };
  }, [open, blocking, view]);

  if (!open) return null;

  const answer = (choice: "granted" | "denied") => {
    saveChoices({ analytics: choice });
    setPending(false);
    setView("closed");
  };

  const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (!blocking) return;
    if (event.key === "Escape" && !pending) {
      setView("closed");
      return;
    }
    if (event.key !== "Tab") return;
    const items = Array.from(
      event.currentTarget.querySelectorAll<HTMLElement>("button:not([disabled]), a[href]"),
    );
    const first = items[0];
    const last = items.at(-1);
    if (!first || !last) return;
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  const body =
    view === "banner" ? (
      <>
        <h2 id="cookie-consent-title" className="text-3xl">
          Tu privacidad
        </h2>
        <p className="mt-3 text-muted-foreground">
          Contamos las visitas sin identificarte. Si aceptas, también medimos los clics. Esto nos
          ayuda a mejorar la web. Más información en nuestra{" "}
          <Link to="/privacidad" className="font-medium text-foreground underline underline-offset-4">
            política de privacidad
          </Link>{" "}
          y{" "}
          <Link to="/cookies" className="font-medium text-foreground underline underline-offset-4">
            política de cookies
          </Link>
          .
        </p>
        <div className="mt-5 flex flex-col gap-3 sm:flex-row">
          <button type="button" className={equalButton} onClick={() => answer("denied")}>
            Rechazar todo
          </button>
          <button type="button" className={equalButton} onClick={() => answer("granted")}>
            Aceptar todo
          </button>
        </div>
        <button
          type="button"
          onClick={() => {
            setAnalytics(readChoice("analytics") === "granted");
            setView("settings");
          }}
          className="mt-4 text-sm text-muted-foreground underline underline-offset-4 hover:text-foreground"
        >
          Configuración de cookies
        </button>
      </>
    ) : (
      <>
        <h2 id="cookie-consent-title" className="text-3xl">
          Configuración de cookies
        </h2>
        {privacySignal ? (
          <p className="mt-3 text-sm text-muted-foreground">
            Tu navegador envía una señal de privacidad (Global Privacy Control), así que la
            analítica opcional queda desactivada.
          </p>
        ) : null}
        <ul className="mt-4 divide-y border-y">
          <li className="py-4">
            <div className="flex items-center justify-between gap-4">
              <p className="font-semibold">Necesarias</p>
              <p className="text-sm text-muted-foreground">Siempre activas</p>
            </div>
            <p className="mt-1 text-sm text-muted-foreground">
              Hacen que la web funcione y guardan tu elección sobre este aviso.
            </p>
          </li>
          <li className="py-4">
            <div className="flex items-center justify-between gap-4">
              <label htmlFor="consent-analytics" className="font-semibold">
                Analítica, proporcionada por Lovable
              </label>
              <Switch
                id="consent-analytics"
                checked={analytics && !privacySignal}
                disabled={privacySignal}
                onCheckedChange={setAnalytics}
              />
            </div>
            <p className="mt-1 text-sm text-muted-foreground">
              Contamos las visitas sin identificarte. Si la activas, también medimos los clics.
            </p>
          </li>
        </ul>
        <div className="mt-5 flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            className={equalButton}
            onClick={() => answer(analytics && !privacySignal ? "granted" : "denied")}
          >
            Guardar preferencias
          </button>
          <button
            type="button"
            className={equalButton}
            onClick={() => setView(pending ? "banner" : "closed")}
          >
            {pending ? "Volver" : "Cerrar"}
          </button>
        </div>
      </>
    );

  if (!blocking) {
    return (
      <div
        ref={panelRef}
        role="region"
        aria-labelledby="cookie-consent-title"
        className="fixed inset-x-0 bottom-0 z-50 max-h-[80vh] overflow-y-auto border-t bg-card text-card-foreground shadow-lift"
      >
        <div className="container-site max-w-3xl py-5">{body}</div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/70 p-4">
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="cookie-consent-title"
        onKeyDown={onKeyDown}
        className="max-h-full w-full max-w-lg overflow-y-auto rounded-lg border bg-card p-6 text-card-foreground shadow-lift"
      >
        {body}
      </div>
    </div>
  );
}
