# ADR-004 · La variante ghost del Button

- **Autora:** Mayte Moreno ([@maytemorenom](https://github.com/maytemorenom))
- **Fecha:** 23 de diciembre de 2026
- **Cambia:** el principio 2 del [ADR-001 · Alcance y principios](001-alcance.md), que prohíbe la palabra `ghost` en los nombres.

## Estado

**Aceptado** el 23 de diciembre de 2026.

## Contexto

El principio 2 del ADR-001 dice que los nombres dicen para qué sirve algo, no cómo se ve. Por eso prohíbe palabras de aspecto, entre ellas `ghost`, `outlined` y `elevated`, y deja pendiente cambiar el nombre de esas variantes en Button y Card.

Al crear los tokens de componente, la variante va en el nombre del token, por ejemplo `button.color.text.ghost`. Así que había que decidir ya cómo se llaman esas variantes.

## Decisión

- **`ghost` se queda como nombre de una variante del Button.** Es un tipo de botón conocido: un botón para acciones discretas, sin fondo en reposo. Es una excepción al principio 2, solo para esta palabra y solo como variante del Button.
- **`outlined` y `elevated` siguen prohibidos.** En los tokens de la Card, sus variantes se llaman:
  - **`default`**: la tarjeta normal (hoy `outlined`);
  - **`featured`**: la tarjeta que destaca sobre el resto (hoy `elevated`).
- **El resto del principio 2 no cambia:** ningún otro nombre lleva colores ni palabras de aspecto.

## Consecuencias

- Los tokens del Button usan `ghost`: `button.color.text.ghost`, `button.color.background.ghost.hover`…
- La lista de comprobación de cada PR acepta `ghost` en el Button, y solo ahí.

**Lo que tenemos que hacer:**

- **Cambiar en el código de la Card** `outlined` por `default` y `elevated` por `featured`, con sus historias, cuando se conecten los componentes a sus tokens.
