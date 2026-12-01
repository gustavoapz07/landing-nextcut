// Los turnos de ejemplo del hero, compartidos por el HTML inicial y la animación.
const CLIENTES = [
  "Luis R.", "Mario P.", "José A.", "Kevin D.", "Carlos M.", "Ana P.", "Erick S.", "Marcos T.",
  "Iván C.", "Rafa G.", "Josué M.", "Allan B.", "Nelson F.", "Dani H.", "Pedro V.", "Óscar L.",
];

/** El que está en la silla y el turno del cliente al cargar: A-14 va tercero. */
export const EN_SILLA = 11;
export const TU_INICIAL = 14;

/** Cuánto falta según cuántos van antes, como rango, igual que en la app (ADR-012). */
export const ESTIMADO = ["≈ 5–10 min", "≈ 15–20 min", "≈ 25–35 min", "≈ 40–50 min"];

export function turnoHero(n: number) {
  const nombre = CLIENTES[(n - 10) % CLIENTES.length];
  const corto = nombre.split(" ")[0];
  // Después de A-99 vuelve a A-01.
  const visible = ((n - 1) % 99) + 1;
  return { n, nombre, corto, inicial: corto[0], turno: `A-${String(visible).padStart(2, "0")}` };
}
