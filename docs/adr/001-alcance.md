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
   *Cómo se comprueba:* en `src/components/` y `src/screens/` no aparecen nombres de la paleta de Tailwind, valores entre corchetes ni `size={número}`.

2. **Los nombres dicen para qué sirve algo, no cómo se ve.**
   Las variantes y los tokens se llaman por su función (`danger`, `primary`, `surface`) y nunca por su color o forma (`red`, `teal`, `rounded`). Cada variante tiene escrito para qué sirve y cuándo no usarla.
   *Cómo se comprueba:* ninguna variante ni token lleva un nombre de color en su nombre, y cada variante tiene su descripción en el código y en su página Docs de Storybook.

3. **Las pantallas usan componentes, no los copian.**
   Si existe un componente para algo, se usa ese componente. Si no existe, no se imita a mano: se aplica la regla de [cuando falta una pieza](#cuando-falta-una-pieza).
   *Cómo se comprueba:* `src/screens/` no repite el mismo grupo de clases en dos sitios, y no hay piezas que imiten un componente existente, como la cabecera copiada de Card en `antes.tsx`.

4. **Cada componente tiene su historia y su fila de estado.**
   Un componente no está terminado hasta que tiene un archivo `.stories.tsx` con todas sus variantes y estados, y una fila en `docs/componentes.md`.
   *Cómo se comprueba:* cada archivo de `src/components/` (salvo `index.ts` y las propias historias) tiene su `.stories.tsx` al lado, y su fila en `docs/componentes.md` con ✅ en la columna Storybook.

5. **Cada componente cumple WCAG 2.2 AA y ningún texto baja de 14 px.**
   Contraste suficiente, uso completo con teclado, foco visible y un nombre para los lectores de pantalla. Por ser una app de salud, el texto mínimo es de 14 px (`text-sm`).
   *Cómo se comprueba:* en Storybook, cada historia tiene contraste suficiente, se puede usar solo con el teclado con el foco siempre visible, y todo lo que se puede pulsar o rellenar tiene un nombre que lee el lector de pantalla. Ningún componente usa `text-xs`.

### Cómo se comprueban

Las comprobaciones se hacen con **revisión manual de cada PR**, siguiendo esta **lista de comprobación**. Una PR no se fusiona hasta que todas las casillas que le afectan están marcadas.

- [ ] **Tokens:** no hay colores de la paleta de Tailwind, valores entre corchetes ni números sueltos en píxeles en `src/components/` ni en `src/screens/` (principio 1).
- [ ] **Nombres:** ninguna variante ni token nuevo lleva un nombre de color o de forma, y cada variante nueva tiene escrito para qué sirve (principio 2).
- [ ] **Sin copias:** las pantallas usan los componentes que existen y no imitan ninguno a mano (principio 3).
- [ ] **Historia y estado:** cada componente nuevo o cambiado tiene su `.stories.tsx` con todas sus variantes y estados, y su fila en `docs/componentes.md` (principio 4).
- [ ] **Accesibilidad:** contraste suficiente, uso con teclado, foco visible y nombre para lectores de pantalla en cada historia (principio 5).
- [ ] **Texto mínimo:** ningún texto baja de 14 px; no aparece `text-xs` en `src/components/` (principio 5).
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

- **Crear los tokens** de color, espaciado, radio, tipografía, tamaño de icono y sombra, y cambiar los cuatro componentes para que los usen (principios 1 y 2).
- **Subir el texto del Badge pequeño a 14 px.** Hoy usa `text-xs`, que son 12 px. Es el único componente que no cumple el mínimo (principio 5).
- **Añadir la lista de comprobación a las PR**, por ejemplo como plantilla de PR en GitHub, para que aparezca sola en cada PR nueva.
- **Escribir para qué sirve cada variante** en el código y en Storybook (principio 2).
- **Crear los componentes que faltan**, según la auditoría: cabecera de pantalla, burbuja de mensaje, sugerencia y aviso de carga (principio 3).
- **Unificar los tamaños** entre componentes del mismo tipo, por ejemplo que Button, Input y Badge compartan escala (sección 1 de la auditoría).

**Lo que cuesta:**

- Cada componente nuevo llevará algo más de trabajo, porque tendrá que tener tokens, historia, fila de estado y accesibilidad.
- La revisión manual depende de que alguien la haga con cuidado en cada PR. Si con el tiempo se queda corta, se podrá automatizar parte de ella en otro ADR.
- Parar cuando falta una pieza hace que algunas tareas tarden más, porque esperan a una decisión. A cambio, no se acumulan piezas improvisadas que luego hay que deshacer.

**Cómo comparar:** la rama [`antes`](https://github.com/maytemorenom/faro/tree/antes) guarda el estado del design system antes de estas reglas. Sirve para comparar en los evals.
