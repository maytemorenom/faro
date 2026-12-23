# Cómo se construye un token en Faro

Este es el manual de los tokens de Faro. Cualquier token nuevo tiene que seguirlo. Las decisiones que hay detrás están en el [ADR-002 · Capas de tokens](../docs/adr/002-capas-de-tokens.md) y en el [ADR-003 · Tokens de componente](../docs/adr/003-tokens-de-componente.md).

Un **token** es un valor de diseño con nombre: un color, un espaciado, un radio, un tamaño de texto… Todos viven en un solo archivo, [`tokens.json`](tokens.json).

---

## 1. Los tres niveles

Los tokens se organizan en tres niveles. Cada uno es un grupo de primer nivel en `tokens.json`.

| Nivel | Grupo en `tokens.json` | Para qué sirve | Cómo se nombra | Su `$value` es… |
| --- | --- | --- | --- | --- |
| **Primitivo** | `primitive` | Guarda todos los valores disponibles: la paleta, las escalas… | Por **cómo es** el valor: `color.brand.700`, `spacing.400` | **Un valor de verdad**, por ejemplo un color o una medida |
| **Semántico** | `semantic` | Dice **para qué** se usa un valor en todo el design system | Por **para qué sirve**, con la [fórmula de color](#2-cómo-se-nombran-los-tokens-de-color): `color.background.primary` | **Un alias a un primitivo** |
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
| `role` | Qué significa | `neutral`, `primary` (la marca y la acción principal), `danger` (error o acción peligrosa), `warning` (aviso), `success` (todo bien), `info` (información) | Sí |
| `modifier` | Cuánto destaca | `subtle` (suave), `strong` (fuerte), `inverse` (para ir encima de un fondo fuerte). Sin modificador es el normal. | No |
| `state` | En qué momento | `hover` (con el ratón encima), `active` (pulsado), `focus` (con el foco del teclado), `disabled` (desactivado). Sin estado es el de reposo. | No |

**Reglas:**

- Todo en **minúsculas** y en **inglés**. Si una parte necesita dos palabras, se unen con un guion (`-`), nunca con un punto, porque el punto separa las partes.
- Las partes van **siempre en este orden**.
- Si no hace falta, se quita `modifier` o `state`, pero nunca se cambia el orden. Como las listas de modificadores y de estados no comparten ninguna palabra, siempre se sabe cuál es cuál: en `color.background.primary.hover`, `hover` es un estado.
- **No se inventan valores** fuera de las listas. Si hace falta uno nuevo (otro `role`, otro `state`…), se añade primero a esta tabla en su propia PR.
- Ningún nombre semántico lleva un color ni una palabra de aspecto (`red`, `teal`, `rounded`…), como pide el principio 2 del ADR-001.

**Ejemplos:**

| Token | Para qué sirve |
| --- | --- |
| `color.background.primary` | Fondo de la acción principal |
| `color.background.primary.hover` | Ese mismo fondo con el ratón encima |
| `color.background.neutral.subtle` | Fondo suave para separar zonas |
| `color.text.neutral` | Texto normal |
| `color.text.neutral.subtle` | Texto secundario, como una ayuda |
| `color.text.neutral.inverse` | Texto encima de un fondo fuerte, como el de un botón principal |
| `color.text.danger` | Texto de error |
| `color.border.neutral` | Borde normal de un campo |
| `color.border.danger` | Borde de un campo con error |
| `color.icon.success` | Icono que confirma que algo ha ido bien |

### Los primitivos y los de componente

- **Primitivos de color:** `color.[escala].[paso]`, por ejemplo `color.gray.500` o `color.brand.700`. Se nombran por cómo son (ADR-002).
- **De componente:** `[componente].` delante de la fórmula, y en `role` va la **variante** del componente. Por ejemplo, `button.color.background.primary.hover` es el fondo del Button `primary` con el ratón encima.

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

### Los alias se escriben `{ruta.del.token}`

Un alias es un `$value` que apunta a otro token en lugar de llevar un valor. Se escribe con la **ruta completa** del token entre llaves, **empezando por su nivel**:

```json
"semantic": {
  "color": {
    "$type": "color",
    "background": {
      "primary": {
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
          "$value": "{semantic.color.background.primary}",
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
7. **Revisa la lista de comprobación de la PR** del [ADR-001](../docs/adr/001-alcance.md#lista-de-comprobación-de-cada-pr).

---

## Estado actual

- **Primitivos:** creados en `tokens.json`. Tienen `$description` en cada grupo, pero **todavía no en cada token**. Se añadirá cuando se vuelva a tocar el archivo.
- **Semánticos:** todavía no existen.
- **De componente:** todavía no existen.
