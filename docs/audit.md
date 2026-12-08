# Auditoría del design system Faro

Revisión de los componentes de `src/components/` en el estado actual de `main`: Button, Input, Card y Badge.

Resumen rápido:

- Hay **4 componentes**. Button y Badge tienen variantes y tamaños. Card tiene dos variantes. Input no tiene ni variantes ni tamaños.
- **Todos los colores son colores de la paleta de Tailwind escritos directamente** en cada componente (`bg-teal-600`, `text-red-800`…). No hay colores propios de Faro ni nombres como `primary` a nivel de estilos.
- **No hay colores en hexadecimal** ni valores inventados fuera de la escala de Tailwind (del tipo `w-[13px]`).
- Los únicos números escritos a mano son los **tamaños de los iconos en píxeles**: 8 valores repartidos en los 4 componentes.

---

## 1. Inventario de componentes

| Componente | Archivo | Variantes (`variant`) | Tamaños (`size`) | Estados |
| --- | --- | --- | --- | --- |
| Button | `src/components/Button.tsx` | `primary` (por defecto), `secondary`, `ghost`, `danger` | `sm`, `md` (por defecto), `lg` | hover, pulsado (active), foco con teclado, `disabled`, `loading` |
| Input | `src/components/Input.tsx` | — (no tiene) | — (no tiene) | normal, con ayuda (`hint`), con error (`error`), foco, `disabled` |
| Card | `src/components/Card.tsx` | `outlined` (por defecto), `elevated` | — (no tiene) | — |
| Badge | `src/components/Badge.tsx` | `neutral` (por defecto), `info`, `success`, `warning`, `danger` | `sm`, `md` (por defecto) | — |

Otras opciones de cada componente:

| Componente | Opciones |
| --- | --- |
| Button | `icon`, `iconPosition` (`start` / `end`), `loading`, `fullWidth`, y las de cualquier `<button>` |
| Input | `label` (obligatoria), `hint`, `error`, `icon`, y las de cualquier `<input>` salvo `size` |
| Card | `title`, `description`, `icon`, `footer`, contenido (`children`), y las de cualquier `<div>` salvo `title` |
| Badge | `icon`, y las de cualquier `<span>` |

Todos tienen una historia en Storybook (ver [`componentes.md`](componentes.md)).

**Incoherencias detectadas:**

- Los tamaños no están alineados: Button tiene `sm` / `md` / `lg`, Badge solo `sm` / `md`, e Input y Card no tienen tamaños.
- Button e Input miden 40 px de alto en tamaño `md` (`h-10`), pero Input no tiene versión `sm` ni `lg` para acompañar a un Button de otro tamaño.

---

## 2. Colores, espaciados y radios de Tailwind por componente

### Button

| Tipo | Valores |
| --- | --- |
| Colores | `primary`: `teal-600` (fondo), `teal-700` (hover), `teal-800` (pulsado), `white` (texto) |
| | `secondary`: `white` (fondo), `gray-300` (borde), `gray-900` (texto), `gray-50` (hover), `gray-100` (pulsado) |
| | `ghost`: `transparent` (fondo), `teal-700` (texto), `teal-50` (hover), `teal-100` (pulsado) |
| | `danger`: `red-600` (fondo), `red-700` (hover), `red-800` (pulsado), `white` (texto) |
| | Foco con teclado: contorno `teal-600` |
| Espaciado | `sm`: alto `h-8`, relleno `px-3`, hueco `gap-1.5` |
| | `md`: alto `h-10`, relleno `px-4`, hueco `gap-2` |
| | `lg`: alto `h-12`, relleno `px-6`, hueco `gap-2` |
| | Separación del contorno de foco: `outline-offset-2` |
| Radios | `rounded-full` |
| Texto | `text-sm` / `text-base` / `text-lg` según tamaño, `font-medium` |
| Otros | Desactivado: `opacity-50`. Contorno de foco: `outline-2` |

### Input

| Tipo | Valores |
| --- | --- |
| Colores | Título: `gray-900` |
| | Campo: `white` (fondo), `gray-300` (borde), `gray-900` (texto), `gray-400` (texto de ejemplo) |
| | Icono: `gray-500` |
| | Foco: contorno `teal-600` |
| | Error: borde y contorno `red-500`, mensaje `red-600` |
| | Ayuda: `gray-500` |
| | Desactivado: fondo `gray-100`, texto `gray-500` |
| Espaciado | Entre título, campo y mensaje: `gap-1.5` |
| | Campo: alto `h-10`, relleno `px-3` (`pl-10` si lleva icono) |
| | Icono: `left-3` |
| | Mensaje: `gap-1` entre icono y texto |
| | Contorno de foco: `outline-offset-0` |
| Radios | `rounded-lg` |
| Texto | Título y mensaje: `text-sm`. Campo: `text-base`. Título: `font-medium` |

### Card

| Tipo | Valores |
| --- | --- |
| Colores | Tarjeta: `white` (fondo), `gray-200` (borde en `outlined`) |
| | Caja del icono: `teal-50` (fondo), `teal-700` (icono) |
| | Título: `gray-900`. Descripción: `gray-600`. Contenido: `gray-700` |
| | Línea del pie: `gray-100` |
| Espaciado | Tarjeta: relleno `p-6`, hueco `gap-4` |
| | Cabecera: `gap-3`. Caja del icono: `size-10` |
| | Pie: `gap-2`, `pt-4` |
| Radios | Tarjeta: `rounded-xl`. Caja del icono: `rounded-lg` |
| Texto | Título: `text-lg font-semibold`. Descripción: `text-sm`. Contenido: `text-base` |
| Sombra | `elevated`: `shadow-md` |

### Badge

| Tipo | Valores |
| --- | --- |
| Colores | `neutral`: `gray-100` (fondo), `gray-700` (texto) |
| | `info`: `sky-100`, `sky-800` |
| | `success`: `green-100`, `green-800` |
| | `warning`: `amber-100`, `amber-800` |
| | `danger`: `red-100`, `red-800` |
| Espaciado | `sm`: `px-2`, `py-0.5`, `gap-1` |
| | `md`: `px-2.5`, `py-1`, `gap-1.5` |
| Radios | `rounded-full` |
| Texto | `sm`: `text-xs`. `md`: `text-sm`. `font-medium` |

### Resumen de todo lo que se usa

| Tipo | Valores usados en total |
| --- | --- |
| Colores | **teal** 50, 100, 600, 700, 800 · **gray** 50, 100, 200, 300, 400, 500, 600, 700, 900 · **red** 100, 500, 600, 700, 800 · **sky** 100, 800 · **green** 100, 800 · **amber** 100, 800 · `white` · `transparent` |
| Espaciados | 0.5, 1, 1.5, 2, 2.5, 3, 4, 6, 8, 10, 12 (de la escala de Tailwind) |
| Radios | `rounded-lg`, `rounded-xl`, `rounded-full` |
| Tamaños de texto | `text-xs`, `text-sm`, `text-base`, `text-lg` |
| Sombras | `shadow-md` |

**Incoherencias detectadas:**

- **El rojo de error no es el mismo en todos los sitios**: el borde del Input con error es `red-500`, el mensaje de error es `red-600`, el Button `danger` es `red-600` y el Badge `danger` usa `red-100` / `red-800`.
- **El color de foco (`teal-600`) se repite** en Button e Input. Si cambia, hay que cambiarlo en los dos.
- **Los radios no siguen una regla común**: Button y Badge son `rounded-full`, Input y la caja del icono de Card son `rounded-lg`, y Card es `rounded-xl`.
- **Cuatro grises distintos para el texto**: `gray-900` (títulos y texto del campo), `gray-700` (contenido de Card, Badge `neutral`), `gray-600` (descripción de Card) y `gray-500` (ayuda, icono del Input).

---

## 3. Valores escritos a mano dentro de los componentes

### Colores en hexadecimal

**Ninguno.** No hay colores como `#0F4C5C` dentro de `src/components/`.

### Valores en píxeles

Son todos tamaños de icono, escritos como números sueltos:

| Archivo y línea | Valor | Para qué |
| --- | --- | --- |
| `src/components/Button.tsx:36` | `16`, `18`, `20` | Tamaño del icono en Button `sm`, `md` y `lg` |
| `src/components/Input.tsx:37` | `18` | Tamaño del icono dentro del campo |
| `src/components/Input.tsx:63` | `16` | Tamaño del icono del mensaje de error |
| `src/components/Card.tsx:40` | `22` | Tamaño del icono de la cabecera |
| `src/components/Badge.tsx:47` | `12`, `14` | Tamaño del icono en Badge `sm` y `md` |

Hay 6 tamaños de icono distintos (12, 14, 16, 18, 20 y 22 px) sin una escala común.

### Valores entre corchetes (fuera de la escala de Tailwind)

**Ninguno.** No hay clases del tipo `w-[13px]` o `bg-[#fff]`.

### Colores de Tailwind escritos directamente

Todos los colores de los componentes están escritos con su nombre de Tailwind:

| Archivo y línea | Colores | Qué pinta |
| --- | --- | --- |
| `src/components/Button.tsx:23` | `teal-600`, `white`, `teal-700`, `teal-800` | Variante `primary` |
| `src/components/Button.tsx:25` | `gray-300`, `white`, `gray-900`, `gray-50`, `gray-100` | Variante `secondary` |
| `src/components/Button.tsx:26` | `transparent`, `teal-700`, `teal-50`, `teal-100` | Variante `ghost` |
| `src/components/Button.tsx:27` | `red-600`, `white`, `red-700`, `red-800` | Variante `danger` |
| `src/components/Button.tsx:65` | `teal-600` | Contorno de foco |
| `src/components/Input.tsx:31` | `gray-900` | Título |
| `src/components/Input.tsx:39` | `gray-500` | Icono |
| `src/components/Input.tsx:47` | `white`, `gray-900`, `gray-400` | Fondo, texto y texto de ejemplo del campo |
| `src/components/Input.tsx:49` | `gray-100`, `gray-500` | Campo desactivado |
| `src/components/Input.tsx:51` | `red-500` | Borde y contorno con error |
| `src/components/Input.tsx:52` | `gray-300`, `teal-600` | Borde normal y contorno de foco |
| `src/components/Input.tsx:61` | `red-600`, `gray-500` | Mensaje de error y de ayuda |
| `src/components/Card.tsx:30` | `white` | Fondo de la tarjeta |
| `src/components/Card.tsx:31` | `gray-200` | Borde (`outlined`) |
| `src/components/Card.tsx:39` | `teal-50`, `teal-700` | Caja del icono |
| `src/components/Card.tsx:44` | `gray-900` | Título |
| `src/components/Card.tsx:45` | `gray-600` | Descripción |
| `src/components/Card.tsx:49` | `gray-700` | Contenido |
| `src/components/Card.tsx:51` | `gray-100` | Línea del pie |
| `src/components/Badge.tsx:17` | `gray-100`, `gray-700` | Variante `neutral` |
| `src/components/Badge.tsx:18` | `sky-100`, `sky-800` | Variante `info` |
| `src/components/Badge.tsx:19` | `green-100`, `green-800` | Variante `success` |
| `src/components/Badge.tsx:20` | `amber-100`, `amber-800` | Variante `warning` |
| `src/components/Badge.tsx:21` | `red-100`, `red-800` | Variante `danger` |

Esto quiere decir que, para cambiar por ejemplo el color principal de teal a otro, hay que tocar **5 líneas en 3 archivos**: `Button.tsx:23`, `Button.tsx:26`, `Button.tsx:65`, `Input.tsx:52` y `Card.tsx:39` (más los tonos de hover y pulsado dentro de esas mismas líneas).

Fuera de los componentes, las historias de Storybook también fijan anchos para enseñarlos: `w-80` en `src/components/Input.stories.tsx:14` y `w-96` en `src/components/Card.stories.tsx:16`. No afectan a los componentes.

---

## 4. Nombres de props y variantes que un agente no adivinaría

| Componente | Lo que hay | Lo que un agente podría escribir por error |
| --- | --- | --- |
| Todos | `icon` recibe **el icono sin abrir y cerrar**: `icon={IconPlus}` | `icon={<IconPlus />}`, `leftIcon`, `startIcon` |
| Todos | Se importan desde `./components` (archivo `index.ts`) | Rutas como `@/components/ui/button` |
| Button | `variant="secondary"` es el botón **blanco con borde** | `variant="outline"` u `outlined` |
| Button | `variant="ghost"` es el botón **sin fondo** | `variant="link"`, `text` o `tertiary` |
| Button | `variant="danger"` | `destructive`, `error`, `red` |
| Button | `iconPosition="start"` / `"end"` | `"left"` / `"right"` |
| Button | `loading` | `isLoading`, `busy` |
| Button | `fullWidth` | `block`, `wide`, `w-full` en `className` |
| Button | Por defecto es `type="button"`: **no envía formularios** salvo que se ponga `type="submit"` | Dar por hecho que envía el formulario |
| Input | `label` es **obligatorio** | Omitirlo o usar solo `placeholder` |
| Input | `hint` | `helperText`, `description`, `helper` |
| Input | `error` es **un texto**, no sí/no: `error="Escribe un número"` | `error={true}`, `invalid`, `hasError` |
| Input | **No tiene `size`** (se ha quitado a propósito) | `size="sm"` |
| Input | `className` se aplica al **bloque entero** (título + campo + mensaje), no al campo | Usar `className` para cambiar el estilo del campo |
| Card | `variant="outlined"` / `"elevated"` | `bordered`, `shadow`, `flat`, `raised` |
| Card | `title` es **el título visible** de la tarjeta (se pinta como `<h3>`), no el texto que sale al pasar el ratón | Usar `title` como `tooltip`, o `heading`, `header` |
| Card | `description` | `subtitle`, `subheading` |
| Card | `footer` recibe contenido libre, como botones | `actions`, `buttons` |
| Card | **No tiene `size`** y el título siempre es `<h3>` | `size`, `headingLevel` |
| Badge | `variant="neutral"` es el gris por defecto | `default`, `gray`, `secondary` |
| Badge | `variant="info"` / `"success"` / `"warning"` / `"danger"` | `primary`, `error`, `blue`, `green`… |
| Badge | Solo tamaños `sm` y `md`, **no `lg`** | `size="lg"` |
| Button y Badge | Comparten `danger`, pero **Button no tiene `success`, `warning` ni `info`**, y **Badge no tiene `primary`, `secondary` ni `ghost`** | Usar en uno las variantes del otro |

**En las historias de Storybook:** se agrupan bajo `Componentes/…` (por ejemplo `Componentes/Button`), y los nombres de las historias están en español, alguno con ñ (`Tamaños`, `ConIcono`, `IconoAlFinal`, `AnchoCompleto`).
