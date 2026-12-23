# Cómo se construye un token en Faro

Este es el manual de los tokens de Faro. Cualquier token nuevo tiene que seguirlo. Las decisiones que hay detrás están en el [ADR-002 · Capas de tokens](../docs/adr/002-capas-de-tokens.md) y en el [ADR-003 · Tokens de componente](../docs/adr/003-tokens-de-componente.md).

Un **token** es un valor de diseño con nombre: un color, un espaciado, un radio, un tamaño de texto… Todos viven en un solo archivo, [`tokens.json`](tokens.json).

---

## 1. Los tres niveles

Los tokens se organizan en tres niveles. Cada uno es un grupo de primer nivel en `tokens.json`.

| Nivel | Grupo en `tokens.json` | Para qué sirve | Cómo se nombra | Su `$value` es… |
| --- | --- | --- | --- | --- |
| **Primitivo** | `primitive` | Guarda todos los valores disponibles: la paleta, las escalas… | Por **cómo es** el valor: `color.brand.700`, `spacing.400` | **Un valor de verdad**, por ejemplo un color o una medida |
| **Semántico** | `semantic` | Dice **para qué** se usa un valor en todo el design system | Por **para qué sirve**, con la [fórmula de color](#2-cómo-se-nombran-los-tokens-de-color): `color.background.brand` | **Un alias a un primitivo** |
| **De componente** | `component` | Dice qué valor usa **una parte concreta de un componente** | Por **componente** y luego por para qué sirve: `button.color.background.primary` | **Un alias a un semántico** |

### Cada nivel solo apunta al de abajo

```
component  ──alias──▶  semantic  ──alias──▶  primitive  ──▶  valor
```

- Un token **primitivo** tiene siempre un valor de verdad. **Nunca** es un alias.
- Un token **semántico** es siempre un alias a un **primitivo**. **Nunca** lleva un valor de verdad ni apunta a otro semántico o a uno de componente.
- Un token **de componente** es siempre un alias a un **semántico**. **Nunca** lleva un valor de verdad ni apunta directamente a un primitivo.
- **No se salta ningún nivel.** Si un token de componente necesita un valor que ningún semántico tiene, falta un semántico: se aplica la regla de [cuando falta una pieza](../docs/adr/001-alcance.md#cuando-falta-una-pieza), es decir, se para y se avisa.

### Quién usa cada nivel

- **El código de un componente** (`src/components/`) solo usa **sus tokens de componente**.
- **Los tokens de componente** solo usan **tokens semánticos**.
- **Los tokens semánticos** solo usan **tokens primitivos**.
- **Las pantallas** (`src/screens/`) no usan tokens de aspecto: solo colocan componentes (principio 3 del ADR-001).

---

## 2. Cómo se nombran los tokens de color

Los tokens **semánticos** de color siguen esta fórmula:

```
[category].[element].[role].[modifier].[state]
```

| Parte | Qué dice | Valores permitidos | ¿Obligatoria? |
| --- | --- | --- | --- |
| `category` | Qué tipo de token es | `color` | Sí |
| `element` | Qué parte pinta | `background` (fondo), `text` (texto), `border` (borde), `icon` (icono) | Sí |
| `role` | Qué significa | `neutral`, `brand` (la marca y la acción principal), `info` (información), `success` (todo bien), `warning` (aviso), `error` (error o acción peligrosa). Solo en `border`: `focus` (el contorno que aparece al llegar con el teclado). | Sí |
| `modifier` | Cuánto destaca | `subtle` (suave), `strong` (fuerte), `inverted` (invertido: un fondo oscuro, o un texto o icono que va encima de un fondo fuerte). Sin modificador es el normal. | No |
| `state` | En qué momento | `hover` (con el ratón encima), `pressed` (pulsado), `focus` (con el foco del teclado), `disabled` (desactivado). Sin estado es el de reposo. | No |

**Reglas:**

- Todo en **minúsculas** y en **inglés**. Si una parte necesita dos palabras, se unen con un guion (`-`), nunca con un punto, porque el punto separa las partes.
- Las partes van **siempre en este orden**.
- Si no hace falta, se quita `modifier` o `state`, pero nunca se cambia el orden. Como las listas de modificadores y de estados no comparten ninguna palabra, siempre se sabe cuál es cuál: en `color.background.brand.hover`, `hover` es un estado.
- `focus` aparece como role y como estado, pero nunca se confunde porque va en sitios distintos: en tercera posición es el role (`color.border.focus`, el contorno de foco) y al final es un estado.
- **No se inventan valores** fuera de las listas. Si hace falta uno nuevo (otro `role`, otro `state`…), se añade primero a esta tabla en su propia PR.
- Ningún nombre semántico lleva un color ni una palabra de aspecto (`red`, `teal`, `rounded`…), como pide el principio 2 del ADR-001.

**Ejemplos:**

| Token | Para qué sirve |
| --- | --- |
| `color.background.brand` | Fondo de la acción principal |
| `color.background.brand.hover` | Ese mismo fondo con el ratón encima |
| `color.background.neutral.subtle` | Fondo suave para separar zonas |
| `color.text.neutral` | Texto normal |
| `color.text.neutral.subtle` | Texto secundario, como una ayuda |
| `color.text.brand.inverted` | Texto encima del fondo de la marca, como el de un botón principal |
| `color.text.error` | Texto de error |
| `color.border.neutral.strong` | Borde de un campo |
| `color.border.error` | Borde de un campo con error |
| `color.border.focus` | Contorno de foco |
| `color.icon.success` | Icono que confirma que algo ha ido bien |

### Los primitivos y los de componente

- **Primitivos de color:** `color.[escala].[paso]`, por ejemplo `color.gray.500` o `color.brand.700`. Se nombran por cómo son (ADR-002). Un color suelto, sin escala, va sin paso: `color.white`.
- **De componente:** `[componente].` delante de la fórmula, y en `role` va la **variante** del componente. Por ejemplo, `button.color.background.primary.hover` es el fondo del Button `primary` con el ratón encima. Más detalles en [Cómo se nombran los tokens de componente](#cómo-se-nombran-los-tokens-de-componente).

### Los demás tokens semánticos

| Grupo | Cómo se nombra | Ejemplo |
| --- | --- | --- |
| `typography` | `typography.[estilo].[propiedad]`. Estilos: `display`, `heading`, `title`, `title-sm`, `body`, `label`, `label-md`, `label-lg`, `caption`. Propiedades: `font-size`, `line-height`, `font-weight`. | `typography.body.line-height` |
| `space` | Por tallas: `none`, `2xs`, `xs`, `sm`, `md`, `lg`, `xl`, `2xl`, `3xl`, `4xl`. Una talla intermedia se nombra con las dos que la rodean: `xs-sm` (6px), `sm-md` (10px), `2xl-3xl` (40px). | `space.md` |
| `size` | `size.control.[talla]` para la altura de los controles, `size.icon.[talla]` para los iconos y `size.icon-frame` para el recuadro de un icono destacado | `size.icon.md` |
| `radius` | Por tallas: `none`, `sm`, `md`, `lg`, `xl`, `full` | `radius.lg` |
| `border-width` | Por uso: `default`, `strong`, `focus` | `border-width.focus` |
| `outline-offset` | Separación del contorno de foco, por tallas: `none`, `sm` | `outline-offset.sm` |
| `focus-ring` | El anillo blanco del foco doble (ADR-005): `halo` | `focus-ring.halo` |
| `elevation` | Por tallas: `sm`, `md`, `lg` | `elevation.md` |

- **`line-height` es siempre un alias** a la escala `primitive.line-height`, nunca una proporción como `1.5`.
- **No hay tokens de layout**, como anchos de pantalla o columnas. La altura de un control o el tamaño de un icono no son layout: van en `size`.

### Cómo se nombran los tokens de componente

Un token de componente sigue el **mismo orden que los semánticos**, con el componente delante:

```
[componente].[parte].[grupo].[…lo mismo que en el semántico…]
```

| Parte del nombre | Qué es | Ejemplo |
| --- | --- | --- |
| `componente` | El componente, en minúsculas | `button`, `input`, `card`, `badge` |
| `parte` (opcional) | Una pieza del componente. Sin parte, es el componente entero. | `label`, `hint`, `title`, `footer`, `icon-frame` |
| `grupo` | El mismo grupo que en los semánticos | `color`, `typography`, `space`, `size`, `radius`, `border-width`, `outline-offset`, `elevation` |

- **En color**, después del grupo va la fórmula `[element].[role].[modifier].[state]`:
  - en `role` va la **variante** del componente cuando el valor cambia con ella: `button.color.background.danger.hover`;
  - si el componente no tiene variantes, o el valor es igual en todas, en `role` va el **role semántico**: `input.color.border.error`, `card.title.color.text.neutral`.
- **En los demás grupos**, después del grupo va para qué sirve y, si cambia con el tamaño, la talla del componente al final: `button.space.padding-x.md`, `button.size.height.lg`, `button.typography.sm.font-size`.
- **Si un grupo tiene un solo token**, ese token va en `$root` y se llama como el grupo: `button.radius`.
- **Las variantes se nombran por para qué sirven**, nunca por su aspecto (principio 2 del ADR-001). La única excepción es `ghost` en el Button ([ADR-004](../docs/adr/004-variante-ghost.md)). Las de la Card son `default` y `featured`.

---

## 3. El formato: DTCG

`tokens.json` usa el formato estándar de tokens de diseño, **DTCG** (Design Tokens Community Group).

### Cada token lleva `$value` y `$description`

```json
"700": {
  "$value": { "colorSpace": "oklch", "components": [0.5152, 0.0905, 185.733], "hex": "#00786f" },
  "$description": "Paso 700 de la marca. Es el color de partida de la escala."
}
```

- `$value`: el valor, o un alias.
- `$description`: para qué sirve el token, en español y en una frase. Es obligatorio en **todos** los tokens, también en los primitivos.

### El `$type` va en el grupo

El tipo se escribe **una vez, en el grupo** que reúne los tokens del mismo tipo. Los tokens de dentro lo heredan y no lo repiten.

```json
"spacing": {
  "$type": "dimension",
  "$description": "Escala de espaciado. 100 son 4px.",
  "400": {
    "$value": { "value": 1, "unit": "rem" },
    "$description": "16px. Espacio estándar entre elementos."
  }
}
```

Tipos que usamos y cómo se escribe su valor:

| `$type` | Para qué | Cómo se escribe `$value` |
| --- | --- | --- |
| `color` | Colores | `{ "colorSpace": "oklch", "components": [L, C, H], "hex": "#rrggbb" }`. Si lleva transparencia, se añade `"alpha"`. |
| `dimension` | Medidas: espaciado, radio, bordes, tamaños de texto, interlineado, sombras, breakpoints | `{ "value": 1, "unit": "rem" }` o `{ "value": 2, "unit": "px" }` |
| `fontFamily` | Tipografías | Lista de nombres: `["Atkinson Hyperlegible", "sans-serif"]` |
| `fontWeight` | Pesos de texto | Número: `400` |
| `shadow` | Sombras | `{ "color", "offsetX", "offsetY", "blur", "spread" }`, cada parte con un alias a `primitive.shadow` |

### Excepción: los estilos de texto

Cada estilo de `typography` (por ejemplo `typography.body`) reúne tres tipos de valor: un tamaño (`dimension`), un interlineado (`dimension`) y un peso (`fontWeight`). Como un grupo solo puede tener un `$type`, **en estos estilos cada token lleva su propio `$type`**:

```json
"body": {
  "$description": "Texto normal de lectura.",
  "font-size":   { "$type": "dimension",  "$value": "{primitive.font-size.base}",  "$description": "Tamaño del estilo body." },
  "line-height": { "$type": "dimension",  "$value": "{primitive.line-height.600}", "$description": "Interlineado del estilo body." },
  "font-weight": { "$type": "fontWeight", "$value": "{primitive.font-weight.400}", "$description": "Peso del estilo body." }
}
```

### Un nombre que es token y grupo a la vez: `$root`

A veces un nombre es un token y además tiene otros debajo. Por ejemplo, `color.background.neutral` es un token, y también existe `color.background.neutral.subtle`. En DTCG un token no puede contener otros, así que el token del propio grupo se guarda en la clave reservada **`$root`**:

```json
"neutral": {
  "$root":  { "$value": "{primitive.color.gray.50}",  "$description": "Fondo general." },
  "subtle": { "$value": "{primitive.color.gray.100}", "$description": "Fondo suave." }
}
```

El token se sigue llamando `color.background.neutral`. En un alias se escribe con `$root`: `{semantic.color.background.neutral.$root}`.

### Las sombras se montan con piezas

Una sombra (`$type: shadow`) tiene cinco partes, y cada parte es un alias a una pieza de `primitive.shadow`:

```json
"sm": {
  "$value": {
    "color":   "{primitive.shadow.color.10}",
    "offsetX": "{primitive.shadow.offset.0}",
    "offsetY": "{primitive.shadow.offset.100}",
    "blur":    "{primitive.shadow.blur.200}",
    "spread":  "{primitive.shadow.offset.0}"
  },
  "$description": "Sombra suave para tarjetas."
}
```

### Los alias se escriben `{ruta.del.token}`

Un alias es un `$value` que apunta a otro token en lugar de llevar un valor. Se escribe con la **ruta completa** del token entre llaves, **empezando por su nivel**:

```json
"semantic": {
  "color": {
    "$type": "color",
    "background": {
      "brand": {
        "$value": "{primitive.color.brand.700}",
        "$description": "Fondo de la acción principal."
      }
    }
  }
},
"component": {
  "button": {
    "color": {
      "$type": "color",
      "background": {
        "primary": {
          "$value": "{semantic.color.background.brand}",
          "$description": "Fondo del Button primary."
        }
      }
    }
  }
}
```

- La ruta usa los mismos nombres que el archivo, separados por puntos.
- Un alias apunta a **un token**, nunca a un grupo.
- El token al que apunta tiene que existir y ser **del nivel de justo debajo**.

---

## 4. Cómo añadir un token nuevo

1. **Decide el nivel.** ¿Es un valor nuevo (primitivo), un uso nuevo en todo el design system (semántico) o una parte de un componente (de componente)?
2. **Comprueba que el nivel de abajo tiene lo que necesitas.** Si no lo tiene, para y avisa: no lo crees de paso.
3. **Ponle nombre:**
   - si es de color y semántico, con la fórmula `[category].[element].[role].[modifier].[state]`;
   - si es de componente, con el nombre del componente delante.
4. **Colócalo en su grupo**, que ya tiene el `$type`. Si el grupo no existe, créalo con su `$type` y su `$description`.
5. **Escribe su `$value`:**
   - si es primitivo, un valor de verdad;
   - si es semántico o de componente, un alias `{ruta.del.token}` al nivel de abajo.
6. **Escribe su `$description`.**
7. **Ejecuta `npm run tokens`** para generar `src/styles/tokens.css`, `src/styles/theme.css` y `docs/tokens.md`. El script avisa si algo no cumple las reglas. Con `npm run tokens -- --check` solo comprueba que los archivos están al día, sin escribirlos.
8. **Si es un color semántico, ejecuta `npm run contrast`.** Un texto, icono o borde nuevo entra solo en su regla por su nombre. Un fondo nuevo hay que añadirlo a su grupo de [`contrast-pairs.json`](contrast-pairs.json): `light` si lleva texto normal o `strong` si lleva texto `inverted`. El informe sale en [`docs/contraste.md`](../docs/contraste.md).
9. **Revisa la lista de comprobación de la PR** del [ADR-001](../docs/adr/001-alcance.md#lista-de-comprobación-de-cada-pr).

---

## Estado actual

- **Primitivos:** creados en `tokens.json`. Tienen `$description` en cada grupo, pero **todavía no en cada token**. Se añadirá cuando se vuelva a tocar el archivo.
- **Semánticos:** creados en `tokens.json`, todos con `$description` y todos alias a primitivos. Se ven en Storybook, en **Fundamentos/Semánticos**.
- **De componente:** creados en `tokens.json` para Button, Input, Card y Badge, todos con `$description` y todos alias a semánticos. Se ven en Storybook, al final de **Fundamentos/Semánticos**. Los cuatro componentes ya los usan, con sus clases de Tailwind (ver [`docs/tokens.md`](../docs/tokens.md)).
