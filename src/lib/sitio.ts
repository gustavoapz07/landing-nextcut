// Datos que se cambian sin tocar el diseño.

// WhatsApp de NextCut, con código de país y sin signos (+504 8975-9031).
export const WHATSAPP = "50489759031";

export function enlaceWhatsApp(mensaje = "Hola, quiero NextCut para mi barbería.") {
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mensaje)}`;
}

/** Foto de Unsplash recortada por su CDN al ancho pedido. */
export function foto(id: string, ancho: number, alto?: number) {
  const parametros = new URLSearchParams({
    auto: "format",
    fit: "crop",
    q: "70",
    w: String(ancho),
  });
  if (alto) parametros.set("h", String(alto));
  return `https://images.unsplash.com/photo-${id}?${parametros}`;
}

export function srcset(id: string, anchos: number[], proporcion?: number) {
  return anchos
    .map((w) => `${foto(id, w, proporcion ? Math.round(w * proporcion) : undefined)} ${w}w`)
    .join(", ");
}

export const FOTOS = {
  hero: "1605497788044-5a32c7078486",
  rizos: "1567894340315-735d7c361db0",
  degradado: "1593702275687-f8b402bf1fb5",
  sombrero: "1635273051937-a0ddef9573b6",
  local: "1585747860715-2ba37e788b70",
} as const;

// Planes por barbería, no por barbero (ADR-023 en el repo de NextCut). Cada punto existe en la app
// y se puede mostrar en una demo. Fila ordena la espera; Barbería suma la TV y los números del día.
export const PLANES = [
  {
    nombre: "Prueba",
    usd: 0,
    periodo: "30 días",
    nota: "Todo lo de Barbería, sin tarjeta.",
    incluye: [
      "Fila en línea y QR para la puerta",
      "Avisos al celular del cliente",
      "Panel para cada barbero",
      "Pantalla de TV y números del día",
    ],
    foto: FOTOS.rizos,
  },
  {
    nombre: "Fila",
    usd: 12.99,
    periodo: "USD al mes",
    nota: "Para que nadie se vaya por no saber cuánto falta.",
    incluye: [
      "Fila en línea desde un QR o un enlace, sin descargar nada",
      "Estimado de espera según tus servicios",
      "Aviso al celular cuando falta poco y cuando le toca",
      "Panel con cuenta propia para cada barbero, sin límite",
      "Horario que abre y cierra la fila en línea solo",
      "Pausa de la fila en línea, a mano o sola si se llena",
    ],
    foto: FOTOS.degradado,
  },
  {
    nombre: "Barbería",
    usd: 29.99,
    periodo: "USD al mes",
    nota: "La fila y los números del negocio.",
    destacado: true,
    incluye: [
      "Todo lo de Fila",
      "Pantalla de TV para el local",
      "Clientes atendidos y lo cobrado por barbero",
      "Espera promedio y cuántos se fueron sin cortarse",
      "Horas pico del día",
    ],
    foto: FOTOS.sombrero,
  },
] as const;

/** Precio en USD como se muestra: "$12.99", o "Gratis" si es 0. */
export const precioUsd = (usd: number) => (usd === 0 ? "Gratis" : `$${usd.toFixed(2)}`);

// Aproximado en la moneda del visitante. Se cobra en USD; esto solo orienta. Las tasas son fijas
// (cuánto vale 1 USD) y hay que revisarlas cada tanto. El país sale de la zona horaria del
// navegador, sin pedir permisos ni llamar a otro servicio. Quien usa USD (El Salvador, Panamá,
// Ecuador, Estados Unidos) o no está en la lista ve solo el precio en USD.
export const MONEDAS: Record<string, { idioma: string; simbolo: string; tasa: number; nombre: string }> = {
  HN: { idioma: "es-HN", simbolo: "L", tasa: 26.3, nombre: "lempiras" },
  GT: { idioma: "es-GT", simbolo: "Q", tasa: 7.7, nombre: "quetzales" },
  NI: { idioma: "es-NI", simbolo: "C$", tasa: 36.8, nombre: "córdobas" },
  CR: { idioma: "es-CR", simbolo: "₡", tasa: 505, nombre: "colones" },
  MX: { idioma: "es-MX", simbolo: "MX$", tasa: 18.5, nombre: "pesos mexicanos" },
  DO: { idioma: "es-DO", simbolo: "RD$", tasa: 62, nombre: "pesos dominicanos" },
  CO: { idioma: "es-CO", simbolo: "COL$", tasa: 4000, nombre: "pesos colombianos" },
  PE: { idioma: "es-PE", simbolo: "S/", tasa: 3.75, nombre: "soles" },
  CL: { idioma: "es-CL", simbolo: "CLP$", tasa: 940, nombre: "pesos chilenos" },
};

// Zona horaria del navegador → país, solo para los países de MONEDAS.
export const ZONAS: Record<string, string> = {
  "America/Tegucigalpa": "HN",
  "America/Guatemala": "GT",
  "America/Managua": "NI",
  "America/Costa_Rica": "CR",
  "America/Mexico_City": "MX",
  "America/Monterrey": "MX",
  "America/Merida": "MX",
  "America/Cancun": "MX",
  "America/Chihuahua": "MX",
  "America/Ciudad_Juarez": "MX",
  "America/Hermosillo": "MX",
  "America/Mazatlan": "MX",
  "America/Tijuana": "MX",
  "America/Bahia_Banderas": "MX",
  "America/Matamoros": "MX",
  "America/Ojinaga": "MX",
  "America/Santo_Domingo": "DO",
  "America/Bogota": "CO",
  "America/Lima": "PE",
  "America/Santiago": "CL",
  "America/Punta_Arenas": "CL",
};

/** Monto local redondeado hacia arriba a un número limpio, para no prometer de menos. */
export function aproximado(usd: number, tasa: number) {
  const monto = usd * tasa;
  const paso = monto >= 10000 ? 1000 : monto >= 1000 ? 50 : monto >= 100 ? 10 : 1;
  return Math.ceil(monto / paso) * paso;
}

/** "L 790", "MX$ 560", con separador de miles. */
export const montoLocal = (moneda: { idioma: string; simbolo: string }, monto: number) =>
  `${moneda.simbolo} ${new Intl.NumberFormat(moneda.idioma, { maximumFractionDigits: 0, useGrouping: "always" }).format(monto)}`;

/** País del visitante según su zona horaria, o null. Solo en el navegador. */
export function monedaDelVisitante() {
  try {
    const pais = ZONAS[Intl.DateTimeFormat().resolvedOptions().timeZone];
    return pais ? MONEDAS[pais] : null;
  } catch {
    return null;
  }
}

// App de NextCut en producción (fila, panel y aviso de privacidad de los clientes).
export const APP = "https://nextcut-produccion.gustavoapz07.workers.dev";

// Fecha de la última versión de las páginas legales.
export const LEGAL_ACTUALIZADO = "10 de noviembre de 2026";
