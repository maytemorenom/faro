# ADR-002 · Capas de tokens

- **Autora:** Mayte Moreno ([@maytemorenom](https://github.com/maytemorenom))
- **Fecha:** 23 de diciembre de 2026
- **Aclara:** [ADR-001 · Alcance y principios](001-alcance.md), principios 1 y 2.

## Estado

**Aceptado** el 23 de diciembre de 2026. **Cambiado por el [ADR-003 · Tokens de componente](003-tokens-de-componente.md):** ahora hay tres niveles, y los componentes usan sus tokens de componente en lugar de los semánticos.

## Contexto

Vamos a crear los tokens de Faro en `tokens/tokens.json`, en el formato estándar de tokens de diseño (DTCG). Empezamos por los **primitivos**: todos los valores disponibles, copiados de Tailwind, más la escala de la marca y su tipografía.

Esos valores se nombran por cómo son: `color.blue.500`, `color.red.600` o `spacing.400`. Pero el ADR-001 dice:

- **Principio 1:** un token es un valor definido en el `@theme` de `src/index.css`. Los tokens primitivos viven en `tokens/tokens.json`.
- **Principio 2:** ningún nombre de token lleva un color (`red`, `blue`…). Los primitivos de color lo llevan por fuerza.

Hacen falta las dos cosas: valores con nombre de color para poder elegir entre ellos, y nombres por función para que los componentes digan para qué usan cada valor.

## Decisión

### Dos capas de tokens

| Capa | Para qué sirve | Cómo se nombra | Quién la usa |
| --- | --- | --- | --- |
| **Primitiva** | Guarda todos los valores disponibles: la paleta de color, las escalas de espaciado y radio, los tamaños de texto… | Por **cómo es** el valor: un color y un paso (`color.brand.700`) o un número de escala (`spacing.400`) | **Solo la capa semántica.** Ningún componente ni pantalla la usa directamente. |
| **Semántica** | Dice para qué se usa cada valor | Por **para qué sirve** (`color.action.primary`, `color.text.danger`, `space.inset.card`) | Los componentes. Cada token semántico apunta a un primitivo. |

En este ADR solo se crea la capa primitiva. La capa semántica se decidirá en un ADR propio.

### Cómo se aplican los principios del ADR-001

- **Principio 1 (todo valor visual sale de un token):** la fuente de todos los tokens es `tokens/tokens.json`. Los tokens que usan los componentes son los **semánticos**, y se llevarán al `@theme` de `src/index.css` a partir de ese archivo. Hasta que eso pase, la comprobación del ADR-001 sigue igual.
- **Principio 2 (los nombres dicen para qué sirven):** se aplica a la **capa semántica** y a las variantes de los componentes. La capa primitiva puede llevar nombres de color y de escala, porque su trabajo es justo describir el valor.
- **Nueva comprobación:** en `src/components/` y `src/screens/` no aparece ningún nombre de la capa primitiva. Se añade a la casilla **Tokens** de la lista de comprobación de cada PR.

### Escalas de la capa primitiva

- **Color:** el gris de Faro es **gray**. También se incluyen blue, red, orange y green, del 50 al 950, copiados tal cual de Tailwind. A ellos se suma la escala de la **marca** (`brand`), generada a partir de **#00786F**, que es su paso 700.
- **Espaciado, radio e interlineado:** escala numérica en la que 100 son 4 px. Por ejemplo, `spacing.400` son 16 px.
- **Grosor de borde:** los nombres de Tailwind, en píxeles: `1` es 1 px.
- **Tipografía:** las familias `sans` y `mono`. La familia `sans` es **Atkinson Hyperlegible**, la tipografía de la marca. También hay tallas de texto (`xs` a `5xl`) y pesos (`400` a `700`).
- **Sombra:** solo por piezas (desplazamiento, desenfoque y color). Las sombras completas se montarán en la capa semántica.
- **Breakpoints:** del 100 (640 px) al 500 (1536 px).
- **No hay animaciones.**

## Consecuencias

**Lo que ganamos:**

- Cambiar la marca será cambiar los primitivos de `brand`. Los tokens semánticos y los componentes no cambian.
- Los nombres de los componentes y de la capa semántica seguirán diciendo para qué sirve cada cosa, como pide el ADR-001.
- `tokens/tokens.json` usa un formato estándar, así que lo pueden leer otras herramientas de diseño.

**Lo que tenemos que hacer:**

- **Definir la capa semántica** en un ADR propio y añadirla a `tokens/tokens.json`.
- **Llevar los tokens semánticos al `@theme` de `src/index.css`** y cambiar los componentes para que los usen.
- **Cargar la tipografía Atkinson Hyperlegible** en la app y en Storybook. Hasta entonces, se ve la siguiente fuente de la lista.
- **Elegir los pasos de la marca que cumplen el contraste** del ADR-001 (4,5:1 para textos). Por ejemplo, el texto blanco sobre `brand.700` da 5,36:1 y sí cumple.

**Lo que cuesta:**

- Habrá dos sitios que mirar, primitivos y semánticos, en lugar de uno.
- Mientras no exista la capa semántica, los componentes siguen usando los colores de Tailwind escritos a mano.
