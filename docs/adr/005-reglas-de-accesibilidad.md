# ADR-005 · Las cuatro reglas de accesibilidad

- **Autora:** Mayte Moreno ([@maytemorenom](https://github.com/maytemorenom))
- **Fecha:** 23 de diciembre de 2026
- **Cambia:** el principio 5 del [ADR-001 · Alcance y principios](001-alcance.md), que tenía cinco puntos de accesibilidad.

## Estado

**Aceptado** el 23 de diciembre de 2026.

## Contexto

El principio 5 del ADR-001 pedía cinco puntos de WCAG 2.2 AA: contraste, teclado, foco visible, nombre y texto mínimo de 14 px. Se quedaba corto en tres cosas:

- **El foco visible** no tenía un mínimo de contraste. Un contorno del color de la marca se ve sobre un fondo claro (5,1:1), pero desaparece sobre el Button primary (1:1) o el danger (1,2:1).
- **El teclado** no hablaba de la tecla Esc ni del orden en que Tab recorre la pantalla.
- **El lector de pantalla** solo se cubría con el nombre de los controles. Faltaban el orden de los encabezados y el texto alternativo de imágenes e iconos con significado.

## Decisión

El principio 5 pasa a ser **cuatro reglas**, explicadas con ejemplos y checklists en [`docs/accesibilidad.md`](../accesibilidad.md):

1. **Contraste:**
   - texto: 4,5:1;
   - iconos, bordes de campos y anillo de foco: 3:1;
   - el texto mínimo de 14 px se queda dentro de esta regla.
2. **Navegación por teclado:**
   - todo se usa con Tab, Enter, Espacio o Esc;
   - en un orden lógico;
   - con el foco visible: un **anillo doble**, uno de color y otro blanco por fuera, para que pase 3:1 sobre cualquier fondo.
3. **Nombre accesible:** cada componente interactivo tiene un nombre que lee el lector de pantalla: su texto, su `label` o un `aria-label`.
4. **Lectura con lector de pantalla:**
   - los encabezados van en orden (`h1`, `h2`, `h3`);
   - cada icono o imagen con significado tiene texto alternativo;
   - los decorativos se ocultan.

**`docs/accesibilidad.md` es la fuente** de estas reglas. También tiene la tabla de lo que este design system no cubre.

## Consecuencias

- La lista de comprobación de cada PR del ADR-001 usa las checklists de `docs/accesibilidad.md`.
- Al seguir estas reglas, las pantallas también tienen trabajo: ordenar sus encabezados y dar texto alternativo a sus imágenes.

**Hecho:**

- **El anillo de foco doble**, en Button e Input:
  - el primitivo `color.white` (blanco puro);
  - el semántico `focus-ring.halo`, un anillo blanco de 6px;
  - el contorno de color de 2px va separado 2px del elemento, y el blanco rellena ese hueco y asoma por fuera.

  El hueco hace falta: sin él, el contorno de color se funde con el Button primary y el blanco con la página, y el foco no se ve.
