# ADR-001 · Alcance y principios

- **Autora:** Mayte Moreno ([@maytemorenom](https://github.com/maytemorenom))
- **Fecha:** 8 de diciembre de 2026

## Estado

**Propuesto.** Pasará a **Aceptado** cuando se fusione en `main`.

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

Cada principio dice cómo se comprueba si se cumple.

1. **Todo valor visual sale de un token.**
   Ni los componentes ni las pantallas usan directamente colores de la paleta de Tailwind (`teal-600`, `gray-200`…), valores entre corchetes (`w-[13px]`) ni números sueltos en píxeles, por ejemplo en el tamaño de los iconos.
   *Cómo se comprueba:* una búsqueda en `src/components/` y `src/screens/` de nombres de la paleta de Tailwind, de corchetes y de `size={número}` no devuelve ningún resultado.

2. **Los nombres dicen para qué sirve algo, no cómo se ve.**
   Las variantes y los tokens se llaman por su función (`danger`, `primary`, `surface`) y nunca por su color o forma (`red`, `teal`, `rounded`). Cada variante tiene escrito para qué sirve y cuándo no usarla.
   *Cómo se comprueba:* ninguna variante ni token lleva un nombre de color en su nombre, y cada variante tiene su descripción en el código y en su página Docs de Storybook.

3. **Las pantallas usan componentes, no los copian.**
   Si una pieza aparece en más de una pantalla, o imita el aspecto de un componente que ya existe, se convierte en un componente de `src/components/` o se usa el que ya existe.
   *Cómo se comprueba:* `src/screens/` no repite el mismo grupo de clases en dos sitios, y en la revisión de cada PR no aparecen piezas que imiten un componente existente, como la cabecera copiada de Card en `antes.tsx`.

4. **Cada componente tiene su historia y su fila de estado.**
   Un componente no está terminado hasta que tiene un archivo `.stories.tsx` con todas sus variantes y estados, y una fila en `docs/componentes.md`.
   *Cómo se comprueba:* cada archivo de `src/components/` (salvo `index.ts` y las propias historias) tiene su `.stories.tsx` al lado, y su fila en `docs/componentes.md` con ✅ en la columna Storybook.

5. **Cada componente cumple WCAG 2.2 AA y ningún texto baja de 16 px.**
   Contraste suficiente, uso completo con teclado, foco visible y un nombre para los lectores de pantalla. Por ser una app de salud, el texto mínimo es de 16 px (`text-base`), en lugar del mínimo habitual.
   *Cómo se comprueba:* la revisión automática de accesibilidad en Storybook no da errores en ninguna historia, y ningún componente usa `text-xs` ni `text-sm`.

## Consecuencias

**Lo que ganamos:**

- Cambiar la marca, por ejemplo el color principal, será tocar un token y no buscar líneas por todo el proyecto.
- Quien construya una pantalla, sea una persona o un agente, tendrá reglas claras y comprobables, y se evitará lo que pasó en la prueba sin reglas.
- La app será más fácil de leer y usar para cualquier persona.

**Lo que tenemos que hacer** (trabajo pendiente que sale de esta decisión):

- **Crear los tokens** de color, espaciado, radio, tipografía, tamaño de icono y sombra, y cambiar los cuatro componentes para que los usen (principios 1 y 2).
- **Subir los textos pequeños a 16 px**. Hoy no lo cumplen las etiquetas de Badge (12 y 14 px), el título y la ayuda de Input, el Button pequeño y la descripción de Card, todos de 14 px. Puede que haya que cambiar algunos tamaños de los componentes para que sigan viéndose equilibrados (principio 5).
- **Añadir la revisión de accesibilidad** a Storybook (principio 5).
- **Escribir para qué sirve cada variante** en el código y en Storybook (principio 2).
- **Crear los componentes que faltan**, según la auditoría: cabecera de pantalla, burbuja de mensaje, sugerencia y aviso de carga (principio 3).
- **Unificar los tamaños** entre componentes del mismo tipo, por ejemplo que Button, Input y Badge compartan escala (sección 1 de la auditoría).

**Lo que cuesta:**

- Cada componente nuevo llevará algo más de trabajo, porque tendrá que tener tokens, historia, fila de estado y accesibilidad.
- Algunos tamaños actuales cambiarán, y la app se verá algo distinta.

**Cómo comparar:** la rama [`antes`](https://github.com/maytemorenom/faro/tree/antes) guarda el estado del design system antes de estas reglas. Sirve para comparar en los evals.
