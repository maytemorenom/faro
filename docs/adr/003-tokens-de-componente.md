# ADR-003 · Tokens de componente

- **Autora:** Mayte Moreno ([@maytemorenom](https://github.com/maytemorenom))
- **Fecha:** 23 de diciembre de 2026
- **Cambia:** [ADR-002 · Capas de tokens](002-capas-de-tokens.md), que tenía dos capas y decía que los componentes usan los tokens semánticos.

## Estado

**Aceptado** el 23 de diciembre de 2026.

## Contexto

El ADR-002 creó dos capas de tokens:
- la **primitiva**, con los valores nombrados por cómo son;
- la **semántica**, nombrada por para qué sirve cada valor.

También decía que **los componentes usan directamente los tokens semánticos**.

Con eso, si queremos cambiar solo una parte de un componente, por ejemplo el fondo del Button `primary` con el ratón encima, hay que tocar un token semántico. Y ese cambio afecta a todos los componentes que lo usan. Tampoco queda escrito qué tokens usa cada componente.

Además, hacía falta un manual común para construir cualquier token, con la misma estructura, los mismos nombres y el mismo formato.

## Decisión

### Tres niveles

Se añade un tercer nivel, **de componente**:

| Nivel | Grupo en `tokens.json` | Su valor es… |
| --- | --- | --- |
| Primitivo | `primitive` | Un valor de verdad |
| Semántico | `semantic` | Un alias a un primitivo |
| De componente | `component` | Un alias a un semántico |

- **Cada nivel solo apunta al de justo debajo** con un alias. No se salta ningún nivel.
- **El código de cada componente solo usa sus tokens de componente.** Esto sustituye a lo que decía el ADR-002: los componentes ya no usan directamente los semánticos.

### Nombres de color

Los tokens semánticos de color se nombran con la fórmula **`[category].[element].[role].[modifier].[state]`**, con las listas de valores permitidos del manual. Los de componente llevan el nombre del componente delante, y en `role` su variante.

Esto sustituye a los ejemplos del ADR-002 que no seguían la fórmula, como `color.action.primary`.

### Formato

Se mantiene el formato DTCG:
- cada token lleva `$value` y `$description`;
- el `$type` va en su grupo;
- los alias se escriben `{ruta.del.token}`.

### El manual

Todo lo anterior está explicado paso a paso en **[`tokens/README.md`](../../tokens/README.md)**, que es la referencia para crear cualquier token nuevo.

### Nueva comprobación

En la casilla **Tokens** de la lista de comprobación de cada PR (ADR-001) se añade lo siguiente:
- `src/components/` no usa ningún nombre de las capas primitiva ni semántica;
- cada token nuevo sigue el manual.

## Consecuencias

**Lo que ganamos:**

- Se puede ajustar una parte de un componente sin cambiar el resto del design system.
- Cada componente tiene escrita la lista de tokens que usa, en `tokens.json`.
- Cualquier persona o agente puede crear un token nuevo siguiendo el mismo manual.

**Lo que tenemos que hacer:**

- **Crear la capa semántica** siguiendo la fórmula.
- **Crear los tokens de componente** de Button, Input, Card y Badge.
- **Añadir un `$description` a cada token primitivo.** Hoy solo lo tienen los grupos.
- **Llevar los tokens de componente al `@theme` de `src/index.css`** y cambiar los componentes para que los usen.

**Lo que cuesta:**

- Hay tres niveles que mantener en lugar de dos, y cada valor nuevo puede necesitar tres tokens.
- Para cambiar algo, hay que saber en qué nivel tocarlo.
