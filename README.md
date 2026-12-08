# Faro

**Faro** es el design system de una app de salud personal: un portal donde cada persona tiene a mano todo lo relacionado con su salud y puede cuidarla a lo largo del año.

> Estado: 🌱 **en fase inicial**. Estamos montando la base del proyecto. Todavía no hay componentes publicados.

---

## La app

Cada persona entra en su portal y encuentra, en un solo sitio:

- **Recetas y medicación**: qué tiene recetado y qué tiene que tomar.
- **Análisis y chequeos**: las pruebas que se ha hecho durante el año y sus resultados.
- **Citas**: sus próximas consultas, por ejemplo con el dentista o el médico de cabecera.
- **Consultas grabadas y notas**: puede grabar lo que le dicen en consulta y tomar sus propias notas para no olvidar nada.
- **Agente de IA**: puede hablar con un asistente sobre cómo se siente.
- **Objetivos anuales de revisiones**: puede ponerse metas para el año (vista, dientes, medicina general) y ver cuánto le falta.
- **Panel de datos y métricas**: un resumen visual para seguir su salud y sus objetivos de un vistazo.

## Qué es Faro

Faro es el **design system** de esta app: el conjunto de piezas, reglas y criterios con los que se construye su interfaz. Incluye:

- **Fundamentos** (*tokens*): colores, tipografía, espaciados, bordes, sombras e iconos.
- **Componentes**: botones, formularios, tarjetas, listas, avisos y el resto de piezas de la interfaz.
- **Patrones**: combinaciones de componentes para resolver casos concretos de la app, como una tarjeta de medicación o una cita.
- **Documentación**: cómo y cuándo usar cada pieza, con ejemplos que se pueden probar.

El nombre viene de la idea de un faro: una luz fija que orienta. Queremos que la app transmita **calma, claridad y confianza** a quien la usa, sobre todo cuando se trata de su salud.

### Principios

- **Claridad ante todo**: la información de salud tiene que entenderse a la primera.
- **Accesible para todo el mundo**: buen contraste, textos legibles, uso con teclado y lector de pantalla (objetivo: WCAG 2.2 AA).
- **Tono cercano y tranquilo**: sin alarmismo, sin jerga médica innecesaria.
- **Coherencia**: una misma pieza se ve y funciona igual en toda la app.

## Para quién es

- **Diseño**: para diseñar pantallas nuevas con piezas ya definidas y consistentes.
- **Desarrollo**: para construir la interfaz con componentes React listos para usar.
- **Producto y contenido**: para tener una referencia común de cómo se ve y se comporta la app.

Y, en último término, para las **personas que usan la app**, que reciben una experiencia clara y coherente.

## Qué vamos a construir

| Fase | Qué incluye |
| --- | --- |
| 1. Base | Proyecto con React, Vite y Storybook. Estructura de carpetas y convenciones. |
| 2. Fundamentos | Tokens de color, tipografía, espaciado e iconografía. |
| 3. Componentes básicos | Botón, campo de texto, selector, casilla, etiqueta, tarjeta, aviso, modal. |
| 4. Componentes de la app | Tarjeta de medicación, resultado de análisis, cita, nota, grabación, mensaje del chat con el agente, objetivo anual. |
| 5. Datos y métricas | Gráficas, indicadores de progreso y piezas del panel. |
| 6. Documentación | Guías de uso, accesibilidad y tono en Storybook. |

## Estado

| Área | Estado |
| --- | --- |
| Entorno de trabajo (Git, Node.js) | ✅ Listo |
| Proyecto React + Vite + Storybook | ⏳ Pendiente |
| Fundamentos (*tokens*) | ⏳ Pendiente |
| Componentes | ⏳ Pendiente |
| Documentación | ⏳ Pendiente |

## Tecnología

- [React](https://react.dev/): para construir los componentes.
- [Vite](https://vite.dev/): para arrancar y compilar el proyecto.
- [Storybook](https://storybook.js.org/): para ver, probar y documentar cada componente por separado.

### Requisitos

- [Git](https://git-scm.com/)
- [Node.js](https://nodejs.org/) versión LTS, 22.12 o superior (incluye npm)

Para comprobar que los tienes:

```bash
git --version
```

```bash
node --version
```

Las instrucciones para instalar y arrancar el proyecto se añadirán aquí cuando esté creado.
