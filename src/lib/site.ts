export const site = {
  name: "Talleres Gaustin",
  legalName: "Talleres Gaustin, S.L.",
  cif: "B22020291",
  domain: "talleresgaustin.com",
  phoneDisplay: "974 470 735",
  phoneHref: "tel:+34974470735",
  email: "administracion@talleresgaustin.com",
  addressLine: "Ctra. N-II, km 437",
  city: "22520 Fraga (Huesca)",
  mapsEmbed: "https://www.google.com/maps?q=Talleres+Gaustin+Fraga+Huesca&output=embed",
  mapsDirections:
    "https://www.google.com/maps/dir/?api=1&destination=Talleres+Gaustin+Fraga+Huesca",
  facebook: "https://www.facebook.com/Talleres-Gaustin-2136002200030664/",
} as const;

export const navItems = [
  { to: "/servicios", label: "Servicios" },
  { to: "/tacografos", label: "Tacógrafos" },
  { to: "/instalaciones", label: "Instalaciones" },
  { to: "/calidad", label: "Calidad" },
  { to: "/contacto", label: "Contacto" },
] as const;

export const serviceOptions = [
  "Reparación Renault Trucks",
  "Reparación multimarca",
  "Tacógrafo",
  "Remolque o semirremolque",
  "Asistencia en carretera",
  "Pre-ITV y diagnosis",
  "Otra consulta",
] as const;
