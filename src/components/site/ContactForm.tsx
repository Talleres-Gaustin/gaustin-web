import { useMutation } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { CheckCircle2, Loader2 } from "lucide-react";
import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { submitContact } from "@/lib/contact.functions";
import { contactSchema } from "@/lib/contact.schema";
import { serviceOptions, site } from "@/lib/site";

type Errors = Partial<Record<"name" | "phone" | "email" | "message" | "consent", string>>;

const empty = { name: "", phone: "", email: "", company: "", service: "", message: "", trap: "" };

export function ContactForm({ defaultService = "" }: { defaultService?: string }) {
  const [values, setValues] = useState({ ...empty, service: defaultService });
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [failed, setFailed] = useState(false);
  const [done, setDone] = useState(false);

  const send = useServerFn(submitContact);
  const mutation = useMutation({
    mutationFn: send,
    onSuccess: (result) => {
      if (result.ok) setDone(true);
      else setFailed(true);
    },
    onError: () => setFailed(true),
  });

  const set = (key: keyof typeof empty) => (value: string) =>
    setValues((prev) => ({ ...prev, [key]: value }));

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (mutation.isPending) return;
    setFailed(false);
    const parsed = contactSchema.safeParse(values);
    const next: Errors = {};
    if (!parsed.success) {
      for (const issue of parsed.error.issues) {
        const field = issue.path[0];
        if (field === "name" || field === "phone" || field === "email" || field === "message") {
          next[field] ??= issue.message;
        }
      }
    }
    if (!consent) next.consent = "Necesitamos tu conformidad para poder contactarte";
    setErrors(next);
    if (Object.keys(next).length > 0) return;
    mutation.mutate({ data: values });
  }

  if (done) {
    return (
      <div className="rounded-lg border bg-card p-8 text-center shadow-lift" role="status">
        <CheckCircle2 className="mx-auto size-12 text-primary" aria-hidden />
        <h3 className="mt-4 text-3xl">Solicitud recibida</h3>
        <p className="mt-3 text-muted-foreground">
          Gracias, {values.name.trim().split(" ")[0]}. Hemos guardado tus datos y te llamaremos al{" "}
          {values.phone}. Si es urgente, llámanos al{" "}
          <a href={site.phoneHref} className="font-semibold text-primary">
            {site.phoneDisplay}
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="rounded-lg border bg-card p-6 shadow-lift md:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="cf-name" label="Nombre *" error={errors.name}>
          <Input
            id="cf-name"
            autoComplete="name"
            value={values.name}
            onChange={(e) => set("name")(e.target.value)}
            aria-invalid={Boolean(errors.name)}
            className="h-11"
          />
        </Field>
        <Field id="cf-phone" label="Teléfono *" error={errors.phone}>
          <Input
            id="cf-phone"
            type="tel"
            autoComplete="tel"
            value={values.phone}
            onChange={(e) => set("phone")(e.target.value)}
            aria-invalid={Boolean(errors.phone)}
            className="h-11"
          />
        </Field>
        <Field id="cf-email" label="Correo electrónico" error={errors.email}>
          <Input
            id="cf-email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={(e) => set("email")(e.target.value)}
            aria-invalid={Boolean(errors.email)}
            className="h-11"
          />
        </Field>
        <Field id="cf-company" label="Empresa">
          <Input
            id="cf-company"
            autoComplete="organization"
            value={values.company}
            onChange={(e) => set("company")(e.target.value)}
            className="h-11"
          />
        </Field>
        <div className="sm:col-span-2">
          <Field id="cf-service" label="¿Qué necesitas?">
            <Select value={values.service} onValueChange={set("service")}>
              <SelectTrigger id="cf-service" className="h-11 w-full">
                <SelectValue placeholder="Elige un servicio" />
              </SelectTrigger>
              <SelectContent>
                {serviceOptions.map((option) => (
                  <SelectItem key={option} value={option}>
                    {option}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Field>
        </div>
        <div className="sm:col-span-2">
          <Field id="cf-message" label="Mensaje *" error={errors.message}>
            <Textarea
              id="cf-message"
              rows={4}
              placeholder="Vehículo, matrícula, avería o servicio que necesitas…"
              value={values.message}
              onChange={(e) => set("message")(e.target.value)}
              aria-invalid={Boolean(errors.message)}
            />
          </Field>
        </div>
      </div>

      {/* Hidden from people; bots fill it. */}
      <div className="hidden" aria-hidden>
        <label htmlFor="cf-web">Web</label>
        <input
          id="cf-web"
          tabIndex={-1}
          autoComplete="off"
          value={values.trap}
          onChange={(e) => set("trap")(e.target.value)}
        />
      </div>

      <div className="mt-5 flex items-start gap-3">
        <Checkbox
          id="cf-consent"
          checked={consent}
          onCheckedChange={(v) => setConsent(v === true)}
          aria-invalid={Boolean(errors.consent)}
          className="mt-1"
        />
        <div>
          <Label htmlFor="cf-consent" className="font-normal leading-snug text-muted-foreground">
            <span>
              Acepto que Talleres Gaustin use estos datos para responder a mi solicitud. Ver{" "}
              <Link to="/privacidad" className="text-primary underline underline-offset-2">
                privacidad
              </Link>
              .
            </span>
          </Label>
          {errors.consent ? <p className="mt-1 text-sm text-destructive">{errors.consent}</p> : null}
        </div>
      </div>

      {failed ? (
        <p className="mt-5 rounded-md bg-accent p-3 text-sm text-accent-foreground" role="alert">
          No hemos podido enviar tu solicitud. Inténtalo de nuevo o llámanos al {site.phoneDisplay}.
        </p>
      ) : null}

      <Button
        type="submit"
        disabled={mutation.isPending}
        className="mt-6 h-12 w-full font-display text-lg uppercase tracking-wider"
      >
        {mutation.isPending ? (
          <>
            <Loader2 className="animate-spin" aria-hidden /> Enviando…
          </>
        ) : (
          "Enviar solicitud"
        )}
      </Button>
    </form>
  );
}

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string | undefined;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      {children}
      {error ? <p className="text-sm text-destructive">{error}</p> : null}
    </div>
  );
}
