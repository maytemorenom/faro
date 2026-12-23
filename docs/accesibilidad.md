# Accesibilidad en Faro

La accesibilidad engloba muchos criterios (las pautas WCAG 2.2 tienen más de 80). Este design system cubre cuatro: **contraste**, **navegación por teclado**, **nombre accesible** y **lectura con lector de pantalla**. Son las reglas del principio 5 ([ADR-001](adr/001-alcance.md), cambiado por el [ADR-005](adr/005-reglas-de-accesibilidad.md)). Todos los componentes de `src/components/` tienen que cumplirlas.

Faro es una app de salud. La usarán personas de cualquier edad, con poca vista, que no pueden usar el ratón o que usan un lector de pantalla (un programa que lee en voz alta lo que hay en la pantalla), a veces en momentos de preocupación. Estas reglas son para que nadie se quede fuera.

---

## 1. Contraste

**Qué pide:** que todo se distinga bien de su fondo, también para quien ve poco o mira el móvil al sol.

- **Texto:** al menos **4,5:1** con su fondo. Incluye el texto de ejemplo de los campos (placeholder) y la ayuda.
- **Iconos, bordes de los campos y anillo de foco:** al menos **3:1** con lo que tienen al lado. Es lo que dice dónde hay un control.
- **Tamaño del texto:** nunca menos de **14 px**. Un texto muy pequeño cuesta leerlo aunque tenga buen contraste.
- **Lo desactivado no cuenta:** un botón desactivado puede verse más apagado.

> El **contraste** es un número que dice cuánto se diferencian dos colores. Va de 1:1 (el mismo color) a 21:1 (negro sobre blanco). En Storybook, la página **Fundamentos/Semánticos** enseña el contraste de cada texto e icono.

**✅ Correcto:** el texto de ayuda del Input usa `color.text.neutral.subtle` (gris 600) sobre el fondo neutro (gris 50): **7,2:1**. El borde del campo usa `color.border.neutral.strong` (gris 500): **4,6:1**.

**❌ Incorrecto:** el texto de ejemplo en gris 400 sobre gris 50 da **2,5:1** y casi no se lee. Un campo con el borde en gris 200 da **1,2:1**: no se ve dónde empieza ni dónde acaba.

**Checklist**

- [ ] Cada texto tiene al menos 4,5:1 con su fondo, también el texto de ejemplo y la ayuda.
- [ ] Cada icono, borde de campo y anillo de foco tiene al menos 3:1 con lo que tiene al lado.
- [ ] Ningún texto mide menos de 14 px.
- [ ] Los colores salen de tokens que ya tienen el contraste comprobado en **Fundamentos/Semánticos**.
- [ ] `npm run contrast` no da ninguna pareja que no pase ni ningún fondo sin grupo. El informe está en [`docs/contraste.md`](contraste.md), y las reglas, en [`tokens/contrast-pairs.json`](../tokens/contrast-pairs.json).

---

## 2. Navegación por teclado

**Qué pide:** que se pueda usar todo sin ratón, solo con el teclado. Lo necesitan quienes no pueden mover bien las manos y quienes usan un lector de pantalla.

- **Todo lo que se usa con el ratón se usa con el teclado:**
  - **Tab** lleva al siguiente elemento y **Mayúsculas + Tab** al anterior;
  - **Enter** activa un botón o un enlace;
  - **Espacio** activa un botón o marca una casilla;
  - **Esc** cierra lo que se ha abierto encima, como una ventana o un menú.
- **En un orden lógico:** Tab recorre la pantalla en el mismo orden en que se lee, de arriba abajo y de izquierda a derecha.
- **Con el foco visible:** el elemento al que se ha llegado con Tab lleva un **anillo doble**:
  - uno **de color**, separado del elemento por un hueco de 2px;
  - otro **blanco por fuera**, que también rellena ese hueco.

  Así el anillo pasa **3:1 sobre cualquier fondo**. El hueco hace falta para que el anillo de color no se confunda con un botón del mismo color. Sobre un fondo claro destaca el de color (5,1:1 sobre el gris 50). Sobre un fondo oscuro o de color destaca el blanco: sobre el Button primary, el anillo de color solo daría 1:1, pero el blanco da 5,4:1.

**✅ Correcto:** el Button es un `<button>` de verdad, así que se alcanza con Tab y se activa con Enter o Espacio. Al llegar con Tab aparece el anillo doble. Si una ventana se abre encima, Esc la cierra y el foco vuelve al botón que la abrió.

**❌ Incorrecto:**

- Un `<div onClick>` que parece un botón: el ratón lo pulsa, pero Tab se lo salta.
- Quitar el contorno con `outline: none` sin poner otro: nadie sabe dónde está.
- Ordenar a mano con `tabIndex="3"`: el foco salta de un sitio a otro sin sentido.

**Checklist**

- [ ] Todo lo que se pulsa o se rellena se alcanza con Tab.
- [ ] Los botones se activan con Enter y con Espacio; los enlaces, con Enter.
- [ ] Lo que se abre encima se cierra con Esc y el foco vuelve a donde estaba.
- [ ] El orden de Tab sigue el orden de lectura, y no hay ningún `tabIndex` mayor que 0.
- [ ] Al llegar con Tab se ve el anillo doble, de color por dentro y blanco por fuera, con al menos 3:1 sobre el fondo.

---

## 3. Nombre accesible

**Qué pide:** que cada cosa que se puede pulsar o rellenar tenga un nombre. El lector de pantalla lo lee en voz alta para decir qué es, por ejemplo "Guardar, botón" o "Nombre, campo de texto".

El nombre sale, por este orden de preferencia, de:

1. **su texto visible**, como el texto de un botón;
2. **su `label`**, el texto que va encima de un campo;
3. **un `aria-label`**, un nombre que no se ve pero que el lector sí lee. Solo cuando no hay texto visible, como en un botón que solo tiene un icono.

**✅ Correcto:**

```tsx
<Button>Guardar cita</Button>                       // nombre: "Guardar cita"
<Input label="Nombre" />                            // nombre: "Nombre"
<button aria-label="Cerrar"><IconX aria-hidden /></button> // nombre: "Cerrar"
```

**❌ Incorrecto:**

```tsx
<button><IconX /></button>          // sin nombre: el lector solo dice "botón"
<input placeholder="Nombre" />      // el texto de ejemplo desaparece al escribir y no es un nombre
<Button>Pulsa aquí</Button>         // tiene nombre, pero no dice qué hace
```

**Checklist**

- [ ] Cada botón, enlace y campo tiene un nombre: su texto, su `label` o un `aria-label`.
- [ ] Los botones que solo tienen un icono llevan `aria-label`.
- [ ] El nombre dice qué hace o qué hay que escribir, sin necesidad de ver lo que hay alrededor.
- [ ] Ningún campo usa el texto de ejemplo como único nombre.

---

## 4. Lectura con lector de pantalla

**Qué pide:** que quien no ve la pantalla entienda cómo está organizada y no se pierda nada importante.

- **Los encabezados van en orden:** un `h1` por pantalla con su título, después `h2` para las secciones y `h3` dentro de ellas, sin saltarse ningún nivel. Mucha gente con lector de pantalla salta de encabezado en encabezado para encontrar lo que busca, como quien ojea un índice.
- **Lo que tiene significado tiene texto alternativo:** un icono o una imagen que da información lleva un texto que dice lo mismo (`alt` en las imágenes y `aria-label` o un texto que lo acompañe en los iconos).
- **Lo decorativo se oculta:** un icono que solo adorna, o que va junto a un texto que ya lo dice, lleva `aria-hidden`. Así el lector no lo lee dos veces ni dice cosas sin sentido. Las imágenes decorativas llevan `alt=""`.

**✅ Correcto:**

- La pantalla "Mis citas" tiene un `h1` "Mis citas" y un `h2` "Próximas".
- Dentro, cada Card tiene su título en un `h3`.
- El icono de la Card lleva `aria-hidden`, porque el título ya dice qué es.
- Una gráfica del panel lleva `alt="Análisis de glucosa de 2026: todos dentro del rango normal"`.

**❌ Incorrecto:**

- Pasar de `h1` a `h3` porque el `h3` "se ve más pequeño". El tamaño lo dan los tokens de tipografía, no el nivel del encabezado.
- Un icono de aviso rojo junto a una cita, sin texto: quien no ve no sabe que hay un aviso.
- Una foto decorativa con `alt="imagen"`: el lector dice "imagen" y no aporta nada.

> **Ojo con la Card:** su título siempre es un `h3`. La pantalla que la use tiene que tener antes un `h1` y un `h2`.

**Checklist**

- [ ] Cada pantalla tiene un solo `h1`, y los encabezados siguen el orden `h1` → `h2` → `h3` sin saltos.
- [ ] El nivel del encabezado se elige por el orden, no por su tamaño.
- [ ] Cada icono o imagen con significado tiene un texto que dice lo mismo.
- [ ] Cada icono decorativo lleva `aria-hidden`, y cada imagen decorativa, `alt=""`.

---

## Cómo está Faro hoy

- **Anillo de foco doble:** Button e Input ya lo tienen. Usan el contorno de color `color.border.focus` y el anillo blanco `focus-ring.halo`. En Storybook, **Fundamentos/Semánticos → Anillo de foco** lo enseña sobre varios fondos con su contraste.
- Lo demás se revisa en cada PR con estas checklists.

---

## Lo que este design system no cubre

Estos criterios también son de accesibilidad, pero Faro todavía no los cubre. No quiere decir que no importen: no hay reglas ni comprobaciones para ellos, y cada pantalla tiene que tenerlos en cuenta por su cuenta.

| Criterio | Qué es |
| --- | --- |
| **Zona táctil mínima** | Lo que se pulsa tiene un tamaño suficiente para acertar con el dedo, aunque se vea pequeño (WCAG pide al menos 24 × 24 px). |
| **No depender solo del color** | La información no se da solo con un color. Por ejemplo, un error no se marca solo en rojo: lleva también un icono o un texto. |
| **Texto ampliable al 200 %** | Si alguien agranda el texto al doble, todo se sigue leyendo y no se corta ni se monta nada. |
| **Pantallas estrechas sin scroll horizontal** | En una pantalla de 320 px de ancho, o con el zoom al 400 %, el contenido se recoloca y solo hay que desplazarse hacia abajo, nunca de lado. |
| **Movimiento reducido** | Si la persona ha pedido en su dispositivo que haya menos animaciones, se quitan o se suavizan. Las animaciones pueden marear. |
| **Tiempo suficiente** | Nada se cierra ni se borra por tardar. Si hay un tiempo límite, se avisa y se puede ampliar. |
| **Subtítulos y transcripciones** | Los vídeos llevan subtítulos, y el audio, su texto escrito. Por ejemplo, las consultas grabadas. |
| **Idioma de la página** | La página dice en qué idioma está (`lang="es"`), para que el lector de pantalla pronuncie bien. |
| **Lenguaje sencillo** | Los textos usan palabras claras y frases cortas, sin jerga médica cuando no hace falta. |
| **Sin destellos** | Nada parpadea más de 3 veces por segundo. Los destellos pueden provocar crisis en personas con epilepsia. |
| **Ayuda con los errores** | Cuando algo está mal, se dice qué falla y cómo arreglarlo, por ejemplo "Escribe un número, como 500". En lo importante se puede revisar o deshacer antes de enviar. |
