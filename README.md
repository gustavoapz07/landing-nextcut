# NextCut · Landing

Página de venta de [NextCut](../NextCut), la fila virtual para barberías. Vive en un repo aparte de la app.

- **Stack:** Astro 7 + Tailwind 4, salida estática. Sin React. El movimiento (pantalla de carga, hero, fila fijada con el scroll, TV en vivo, scroll suave) está en `src/scripts/animaciones.ts` con GSAP + ScrollTrigger y Lenis. Con «reducir movimiento» no se anima nada.
- **Identidad:** la de la app (ADR-018): monocromo con ladrillo y marino, Big Shoulders Display y Bricolage Grotesque, logo del boleto.
- **Hero:** la tira de boletos avanza hacia la silla y el celular muestra el turno en vivo (la pantalla de `Turno.tsx` de la app). Datos de ejemplo en `src/lib/hero.ts`; movimiento en `filaHero()`, con botón de pausa. La silla se generó en Magnific (`public/img/silla.webp`); prompt y créditos en `fuente/Prompts_imagenes.md`.
- **Fotos:** Unsplash, servidas desde su CDN (`foto()` en `src/lib/sitio.ts`).
- **Publicación:** Cloudflare Pages, proyecto `landing-nextcut`, conectado a este repo de GitHub. Cada push a `main` se compila con `npm run build` (Node 24, por `.node-version`) y publica `dist/`. Los push a otras ramas dan una vista previa.

## Antes de publicar

- El WhatsApp (+504 8975-9031) está en `WHATSAPP` (`src/lib/sitio.ts`).
- Confirmar si los precios incluyen ISV y que los términos los revise un abogado.
- Confirmar los precios de `PLANES` (son una propuesta: Prueba gratis 30 días, Fila L 390, Barbería L 690).

## Comandos

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # sale en dist/
```

## Secciones

1. Hero: titular y oferta, el turno en vivo en el celular, la silla y la tira de boletos que avanza.
2. El problema: el «ahorita vuelvo» del sábado, con la fila fijada que avanza con el scroll.
3. Cómo funciona: tres pasos con pantallas de ejemplo.
4. Del otro lado del mostrador: barbero, dueño y TV.
5. Calculadora: cuánto se queda en la puerta al mes, con los números del dueño.
6. Precios: comparación con apps de citas y los tres planes.
7. Preguntas frecuentes y cierre con WhatsApp.

## Páginas legales

- `/privacidad`: qué recoge la landing (nada propio; Cloudflare, Unsplash y WhatsApp) y enlace al aviso de la fila en la app.
- `/terminos`: términos del servicio para las barberías.
- Las dos usan `components/PaginaLegal.astro` (sin pantalla de carga) y la fecha `LEGAL_ACTUALIZADO` de `src/lib/sitio.ts`. Si cambian los plazos o lo que guarda la app, se cambian junto con `features/legal/Privacidad.tsx` de la app (ADR-022).
