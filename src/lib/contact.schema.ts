import { z } from "zod";

const optionalText = (max: number) =>
  z
    .string()
    .trim()
    .max(max, "Texto demasiado largo")
    .transform((v) => (v === "" ? null : v));

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Indica tu nombre").max(120, "Nombre demasiado largo"),
  phone: z
    .string()
    .trim()
    .regex(/^[+\d][\d\s().-]{7,19}$/, "Indica un teléfono válido"),
  email: z
    .string()
    .trim()
    .max(200, "Correo demasiado largo")
    .refine((v) => v === "" || z.email().safeParse(v).success, "Indica un correo válido")
    .transform((v) => (v === "" ? null : v)),
  company: optionalText(160),
  service: optionalText(80),
  message: z
    .string()
    .trim()
    .min(5, "Cuéntanos brevemente qué necesitas")
    .max(2000, "Mensaje demasiado largo"),
  // Hidden field: people leave it empty, bots fill it.
  trap: z.string().max(200),
});

export type ContactInput = z.input<typeof contactSchema>;
