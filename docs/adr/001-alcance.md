# ADR-001 · Alcance y principios

- **Autora:** Mayte Moreno ([@maytemorenom](https://github.com/maytemorenom))
- **Fecha:** 8 de diciembre de 2026

## Estado

**Aceptado** el 8 de diciembre de 2026. Los principios 1 y 2 están aclarados en el [ADR-002 · Capas de tokens](002-capas-de-tokens.md). El principio 2 está cambiado por el [ADR-004 · La variante ghost del Button](004-variante-ghost.md): `ghost` se permite como variante del Button. El principio 5 está cambiado por el [ADR-005 · Las cuatro reglas de accesibilidad](005-reglas-de-accesibilidad.md): ahora son las cuatro reglas de [`docs/accesibilidad.md`](../accesibilidad.md).

## Contexto

**Faro** es el design system de la app de salud de Faro. Es un portal web en el que cada persona ve su medicación, sus análisis, sus citas, sus notas de consulta, un asistente de IA y un panel de datos y métricas para seguir sus objetivos de revisiones del año.

Lo que tenemos hoy:

- **Una sola marca y una sola plataforma**: web, con React y TypeScript sobre Vite.
- **Componentes propios**, hechos desde cero: Button, Input, Card y Badge, en `src/components/`. No usamos ninguna librería de componentes.
- **Tailwind CSS** para los estilos y **Tabler Icons** para los iconos.
- **Storybook** con una historia por componente, y la tabla de estado en `docs/componentes.md`.

La auditoría ([`docs/audit.md`](../audit.md)) muestra que todavía no hay reglas, y que eso ya se nota:

- **No hay tokens.** Todos los colores son colores de la paleta de Tailwind escritos directamente (`teal-600`, `red-800`…). Cambiar el color principal obliga a tocar 5 líneas en 3 archivos (sección 3).
- **Hay números sueltos.** Los iconos usan 6 tamaños distintos en píxeles, sin escala (sección 3).
- **Hay incoherencias entre componentes.** El rojo de error cambia de tono según el sitio, los radios no siguen una regla y cada componente tiene un juego de tamaños distinto (secciones 1 y 2).
- **Hay nombres que se confunden.** Algunos nombres de props y variantes son fáciles de usar mal (sección 4).
- **En la prueba sin reglas**, la pantalla del asistente (`src/screens/antes.tsx`) usó bien los componentes por dentro, pero escribió a mano 42 clases de Tailwind en 17 líneas. Además, copió la cabecera de Card en vez de usarla y usó variantes por su color y no por su significado, como `info` de Badge para la etiqueta "IA" (sección 5).

La marca todavía no tiene colores, tipografía ni logo definitivos.

Al ser una app de salud, la usarán personas de cualquier edad y con cualquier capacidad visual o motora, a veces en momentos de preocupación. Por eso la claridad y la accesibilidad no son opcionales.

## Decisión

### Alcance

**Dentro de Faro:**

- Los **tokens**: color, espaciado, radio, tipografía, tamaño de icono y sombra.
- Los **componentes** de `src/components/`.
- Sus **historias** en Storybook.
- La **documentación** de `docs/`.

**Fuera de Faro**, al menos por ahora:

- Las pantallas completas de la app. Viven en `src/screens/` y usan Faro, pero no forman parte del design system.
- La lógica de negocio y el agente de IA.
- Las apps móviles nativas.
- El modo oscuro.

**Marca:** hasta que la marca tenga sus colores definidos, el color principal provisional es **teal**. Cuando se defina, se cambiará en un solo sitio: el token del color principal.

### Principios

1. **Todo valor visual sale de un token de Faro.**
   Un token es un valor con nombre definido en el tema de Faro: el bloque `@theme` de `src/index.css`. Los colores, espaciados, radios, tamaños de texto, tamaños de icono y sombras se usan siempre por el nombre de su token. No se usan colores de la paleta de Tailwind (`teal-600`, `gray-200`…), colores escritos como código (`#0F4C5C`, `rgb(…)`), valores entre corchetes (`w-[13px]`) ni números en píxeles, tampoco en el tamaño de los iconos.

2. **Los nombres de variantes y tokens dicen para qué sirven, no cómo se ven.**
   Ningún nombre lleva un color (`red`, `teal`, `gray`, `white`, `rojo`…) ni una palabra de aspecto (`rounded`, `pill`, `outline`, `outlined`, `filled`, `ghost`, `elevated`, `flat`, `shadow`, `light`, `dark`). Los tamaños `sm`, `md` y `lg` sí están permitidos. Cada variante tiene un comentario en el código que dice para qué sirve y cuándo no usarla, y ese texto sale en su página Docs de Storybook.

3. **Las pantallas solo colocan; el aspecto vive en los componentes.**
   En `src/screens/` solo se usan clases para colocar cosas: `flex`, `grid`, alineación (`items-…`, `justify-…`), `gap`, márgenes y rellenos (`m…`, `p…`), anchos y altos (`w-…`, `h-…`, `max-w-…`), `overflow`, posición (`relative`, `absolute`…) y `sr-only`. No se usan clases de color, borde, radio, sombra ni texto (`bg-…`, `text-…`, `border…`, `rounded…`, `shadow…`, `font-…`). Si una pantalla necesita cualquiera de ellas, lo que necesita es un componente; si no existe, se aplica la regla de [cuando falta una pieza](#cuando-falta-una-pieza).

4. **Cada componente tiene su historia y su fila de estado.**
   Cada componente de `src/components/` tiene un archivo `.stories.tsx` al lado. Cada valor de `variant` y de `size`, y cada estado (`disabled`, `loading`, `error`…), aparece en al menos una historia. El componente tiene su fila en `docs/componentes.md` con ✅ en la columna Storybook.

5. **Cada componente se puede leer y usar con teclado y lector de pantalla (WCAG 2.2 AA).**
   Se comprueban estos cinco puntos de WCAG 2.2 AA:
   - **Contraste:** todo texto tiene al menos **4,5:1** con su fondo, incluido el texto de ejemplo de los campos. Los bordes e iconos que señalan un control tienen al menos **3:1**. Lo desactivado no cuenta.
   - **Teclado:** todo lo que se puede pulsar o rellenar se alcanza con la tecla Tab y se activa con Enter (y los botones, también con la barra espaciadora).
   - **Foco visible:** al llegar con Tab, se ve un contorno alrededor del elemento.
   - **Nombre:** todo lo que se puede pulsar o rellenar tiene un nombre que lee el lector de pantalla (su texto, un `label` o un `aria-label`). Los iconos que solo decoran llevan `aria-hidden`.
   - **Texto mínimo de 14 px:** no se usa `text-xs` ni ningún tamaño menor que `text-sm`.

### Cómo se comprueba cada principio

| Principio | Revisando el código | Mirándolo en Storybook |
| --- | --- | --- |
| 1. Todo valor visual sale de un token | En `src/components/` y `src/screens/` no aparece ningún nombre de la paleta de Tailwind seguido de número (`teal-600`), ningún `#`, `rgb(` ni `oklch(`, ningún `[` dentro de una clase y ningún número de píxeles, como `size={18}`. Cada token que se usa está en el `@theme` de `src/index.css`. | — |
| 2. Los nombres dicen para qué sirven | Los valores de `variant` y los nombres de los tokens no contienen ninguna palabra de la lista de colores y aspecto. Cada variante tiene su comentario con para qué sirve y cuándo no usarla. | En la página Docs del componente, cada variante muestra su descripción. |
| 3. Las pantallas solo colocan | En `src/screens/` no aparece ninguna clase que empiece por `bg-`, `text-`, `border`, `rounded`, `shadow` o `font-`. | — |
| 4. Historia y fila de estado | Cada componente tiene su `.stories.tsx` al lado y su fila con ✅ en `docs/componentes.md`. | En el menú de Storybook, el componente tiene una historia para cada valor de `variant` y `size` y para cada estado. |
| 5. Se puede leer y usar | Los controles tienen `label`, texto o `aria-label`. Los iconos decorativos llevan `aria-hidden`. No aparece `text-xs`. | En cada historia: el contraste se mide con el inspector del navegador (muestra la proporción de contraste de cada texto); se recorre con Tab y se activa con Enter o la barra espaciadora, viendo siempre el contorno de foco. |

### Lista de comprobación de cada PR

Las comprobaciones se hacen con **revisión manual de cada PR**, siguiendo esta lista. Una PR no se fusiona hasta que todas las casillas que le afectan están marcadas.

- [ ] **Tokens:** ningún color de la paleta de Tailwind, color en código, valor entre corchetes, número en píxeles ni nombre de la capa primitiva en `src/components/` ni en `src/screens/`; `src/components/` tampoco usa nombres de la capa semántica, y cada token nuevo sigue [`tokens/README.md`](../../tokens/README.md) (principio 1, [ADR-002](002-capas-de-tokens.md) y [ADR-003](003-tokens-de-componente.md)).
- [ ] **Nombres:** ninguna variante ni token nuevo lleva un color o una palabra de aspecto, y cada variante nueva tiene su comentario con para qué sirve y cuándo no usarla (principio 2).
- [ ] **Pantallas:** en `src/screens/` no hay clases de color, borde, radio, sombra ni texto (principio 3).
- [ ] **Historias:** cada valor de `variant` y `size` y cada estado tiene una historia, y el componente tiene su fila en `docs/componentes.md` (principio 4).
- [ ] **Accesibilidad:** se cumplen las checklists de las cuatro reglas de [`docs/accesibilidad.md`](../accesibilidad.md): contraste, navegación por teclado, nombre accesible y lectura con lector de pantalla (principio 5 y [ADR-005](005-reglas-de-accesibilidad.md)).
- [ ] **Sin piezas improvisadas:** la PR no crea a escondidas ningún token, componente o variante que faltaba. Si hacía falta uno, se avisó antes y se decidió crearlo (ver la sección siguiente).

### Cuando falta una pieza

Si para construir algo hace falta una pieza que Faro todavía no tiene (un token, un componente o una variante), quien lo está construyendo, sea una persona o un agente:

1. **Se para.** No construye nada: ni la pieza que falta ni el resto de la tarea.
2. **Avisa.** Explica qué pieza falta, para qué hacía falta y, si puede, qué propondría.
3. **Espera** a que se decida si se crea la pieza, se usa otra que ya existe o se cambia la tarea.

No vale improvisar: no se escriben valores a mano, no se copia el aspecto de otro componente y no se usa una variante solo porque se parece, como pasó en la prueba sin reglas (sección 5 de la auditoría).

## Consecuencias

**Lo que ganamos:**

- Cambiar la marca, por ejemplo el color principal, será tocar un token y no buscar líneas por todo el proyecto.
- Quien construya una pantalla, sea una persona o un agente, tendrá reglas claras y comprobables, y se evitará lo que pasó en la prueba sin reglas.
- La app será más fácil de leer y usar para cualquier persona.
- Cuando falte algo, se sabrá enseguida, en lugar de descubrirlo más tarde en una auditoría.

**Lo que tenemos que hacer** (trabajo pendiente que sale de esta decisión):

- **Crear los tokens** de color, espaciado, radio, tipografía, tamaño de icono y sombra en el `@theme` de `src/index.css`, y cambiar los cuatro componentes para que los usen (principios 1 y 2).
- ~~**Cambiar los nombres de variantes que describen su aspecto:** `outlined` y `elevated` en Card (principio 2).~~ Hecho: ahora son `default` y `featured`. `ghost` en Button se queda, por el [ADR-004](004-variante-ghost.md).
- **Corregir tres contrastes que no llegan al mínimo** (principio 5). Medidos con los colores actuales:
  - texto blanco sobre `teal-600` en el Button `primary`: **3,67:1**, y debe llegar a 4,5:1;
  - texto de ejemplo `gray-400` del Input: **2,60:1**, y debe llegar a 4,5:1;
  - borde `gray-300` del Input: **1,47:1**, y debe llegar a 3:1.
- **Subir el texto del Badge pequeño a 14 px.** Hoy usa `text-xs`, que son 12 px. Es el único componente que no cumple el mínimo (principio 5).
- **Añadir la lista de comprobación a las PR**, por ejemplo como plantilla de PR en GitHub, para que aparezca sola en cada PR nueva.
- **Escribir para qué sirve cada variante y cuándo no usarla** en el código, para que salga en Storybook (principio 2).
- **Crear los componentes que faltan**, según la auditoría: cabecera de pantalla, burbuja de mensaje, sugerencia y aviso de carga (principio 3).
- **Unificar los tamaños** entre componentes del mismo tipo, por ejemplo que Button, Input y Badge compartan escala (sección 1 de la auditoría).

**Lo que cuesta:**

- Cada componente nuevo llevará algo más de trabajo, porque tendrá que tener tokens, historia, fila de estado y accesibilidad.
- La revisión manual depende de que alguien la haga con cuidado en cada PR. Si con el tiempo se queda corta, se podrá automatizar parte de ella en otro ADR.
- Parar cuando falta una pieza hace que algunas tareas tarden más, porque esperan a una decisión. A cambio, no se acumulan piezas improvisadas que luego hay que deshacer.

**Cómo comparar:** la rama [`antes`](https://github.com/maytemorenom/faro/tree/antes) guarda el estado del design system antes de estas reglas. Sirve para comparar en los evals. Por eso `src/screens/antes.tsx`, la prueba sin reglas, no cumple los principios 1 y 3 a propósito, y se deja como está.
