# AGENTS.md

Manual para cualquier agente que trabaje en este repositorio. Léelo antes de cada tarea.

## Qué es

**Faro** es el design system de una app de salud personal. En la app, cada persona entra en su portal y ve:

- sus recetas y la medicación que tiene que tomar;
- los análisis y chequeos que se ha hecho en el año;
- sus citas (por ejemplo, con el dentista).

Además, puede grabar sus consultas y tomar notas, hablar con un agente de IA sobre cómo se siente y ponerse objetivos anuales de revisiones (vista, dientes, medicina general). Lo sigue todo en un panel de datos y métricas.

Faro reúne las bases visuales (colores, tipografía, espaciados, iconos), los componentes y los patrones con los que se construye esa app. Más contexto en el [README](README.md).

## Tecnología

- **React con TypeScript**: todos los componentes se escriben en TypeScript (`.tsx`).
- **Vite**: para arrancar y compilar el proyecto.
- **Tailwind CSS**: para los estilos.
- **Tabler Icons**: para los iconos. No uses otras librerías de iconos.
- **Ninguna librería de componentes**: los componentes los creamos desde cero. No instales librerías como Material UI, Chakra, Ant Design, shadcn/ui, Radix u otras parecidas.

## Cómo trabajamos

- **En español**: el código puede usar nombres en inglés, pero las explicaciones, los mensajes de commit y las descripciones de PR van en español.
- **Siempre en una rama con PR**: nunca subas cambios directamente a `main`. Crea una rama, haz los cambios ahí y abre una pull request.
- **Explica los cambios sin jerga**: en la PR y en tus respuestas, cuenta qué has cambiado y por qué con palabras sencillas, para que se entienda sin saber programar.
- **Si cambias `package.json`, actualiza `package-lock.json` en la misma PR**: ejecuta `npm install` para que los dos archivos vayan siempre a la par.

## Decisiones

Las decisiones del design system viven en `docs/adr/`, una por archivo (ADR = registro de decisión).

- **Léelas antes de proponer cualquier cambio** que afecte al alcance de Faro o a sus principios.
- **Nunca contradigas un ADR sin escribir antes uno nuevo** que explique qué cambia y por qué. Si una tarea choca con un ADR, para y avisa en lugar de hacerla.
- **Cada ADR nuevo se apunta en la lista de abajo en la misma PR** en la que se crea.

ADR actuales:

- [ADR-001 · Alcance y principios](docs/adr/001-alcance.md): qué entra y qué no en Faro, los 5 principios, cómo se comprueban y qué hacer cuando falta una pieza.
- [ADR-002 · Capas de tokens](docs/adr/002-capas-de-tokens.md): tokens primitivos (por cómo son) y semánticos (por para qué sirven). Cambiado por el ADR-003.
- [ADR-003 · Tokens de componente](docs/adr/003-tokens-de-componente.md): tres niveles (primitive, semantic y component), cada uno solo apunta al de abajo; los componentes solo usan sus tokens de componente. El manual está en [`tokens/README.md`](tokens/README.md).
- [ADR-004 · La variante ghost del Button](docs/adr/004-variante-ghost.md): `ghost` se permite como variante del Button, como excepción al principio 2; las variantes de la Card se llaman `default` y `featured` en sus tokens.
- [ADR-005 · Las cuatro reglas de accesibilidad](docs/adr/005-reglas-de-accesibilidad.md): el principio 5 son cuatro reglas (contraste, teclado con foco doble, nombre accesible y lector de pantalla), explicadas en [`docs/accesibilidad.md`](docs/accesibilidad.md).
