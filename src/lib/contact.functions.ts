import { createServerFn } from "@tanstack/react-start";
import { notifyOwner } from "@lovable.dev/email-js";

import { contactSchema } from "./contact.schema";

export const submitContact = createServerFn({ method: "POST" })
  .inputValidator((d) => contactSchema.parse(d))
  .handler(async ({ data }) => {
    const { name, phone, email, company, service, message, trap } = data;
    const id = crypto.randomUUID();
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin
      .from("contact_submissions")
      .insert({ id, name, phone, email, company, service, message });
    if (error) {
      console.error("contact_submissions insert failed", error.message);
      return { ok: false as const };
    }
    if (trap) return { ok: true as const }; // a bot: stored, not emailed

    const text = [
      `Nombre: ${name}`,
      `Teléfono: ${phone}`,
      `Correo: ${email ?? "—"}`,
      `Empresa: ${company ?? "—"}`,
      `Servicio: ${service ?? "—"}`,
      "",
      message,
    ].join("\n");
    const result = await notifyOwner(
      {
        subject: "Nueva solicitud desde la web de Talleres Gaustin",
        text,
        ...(email ? { replyTo: email } : {}),
      },
      { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `contact-${id}` },
    );
    console.log("owner notification", JSON.stringify(result));
    return { ok: true as const };
  });
