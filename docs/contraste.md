<!-- Archivo generado por scripts/contrast.mjs a partir de tokens/contrast-pairs.json y tokens/tokens.json. No lo edites a mano: ejecuta npm run contrast. -->

# Contraste de los colores de Faro

Este informe comprueba la regla 1 de [accesibilidad](accesibilidad.md): el texto tiene que tener al menos **4,5:1** con su fondo, y los iconos y los bordes de los controles, al menos **3:1**.

Las parejas no se escriben una a una: salen de las reglas de [`tokens/contrast-pairs.json`](../tokens/contrast-pairs.json). Cada regla dice qué colores van delante (por su nombre) y sobre qué grupo de fondos. Al lado de cada token va, entre paréntesis, el primitivo al que apunta.

## Resumen

- **330 parejas** en 5 reglas.
- **317 pasan** ✅ y **13 no pasan** ❌.

## Grupos de fondos

| Grupo | Para qué | Fondos |
| --- | --- | --- |
| `light` | Fondos claros: llevan encima texto e iconos normales (los que no terminan en inverted). | `neutral`, `neutral.subtle`, `neutral.hover`, `neutral.pressed`, `brand.subtle`, `brand.subtle.pressed`, `info.subtle`, `success.subtle`, `warning.subtle`, `error.subtle` |
| `strong` | Fondos fuertes: llevan encima texto e iconos inverted. | `brand`, `brand.hover`, `brand.pressed`, `info`, `success`, `warning`, `error`, `error.hover`, `error.pressed`, `neutral.inverted` |

**Fuera de los grupos a propósito:**

- `color.background.neutral.strong`: No lleva texto encima: es para rellenos, como una barra de progreso vacía.
- `color.background.neutral.disabled`: Es el fondo de lo desactivado, que no tiene que cumplir el contraste (ADR-001).

## Las que no pasan

| Regla | Delante | Fondo | Contraste | Mínimo |
| --- | --- | --- | --- | --- |
| texto-normal | `text.brand` (brand.700) | `background.neutral.pressed` (gray.200) | **4,33:1** ❌ | 4,50:1 |
| texto-normal | `text.success` (green.700) | `background.neutral.subtle` (gray.100) | **4,49:1** ❌ | 4,50:1 |
| texto-normal | `text.success` (green.700) | `background.neutral.hover` (gray.100) | **4,49:1** ❌ | 4,50:1 |
| texto-normal | `text.success` (green.700) | `background.neutral.pressed` (gray.200) | **3,99:1** ❌ | 4,50:1 |
| texto-normal | `text.success` (green.700) | `background.brand.subtle.pressed` (brand.100) | **4,44:1** ❌ | 4,50:1 |
| texto-normal | `text.warning` (orange.700) | `background.neutral.pressed` (gray.200) | **4,22:1** ❌ | 4,50:1 |
| bordes | `border.success` (green.600) | `background.neutral.subtle` (gray.100) | **2,92:1** ❌ | 3,00:1 |
| bordes | `border.success` (green.600) | `background.neutral.hover` (gray.100) | **2,92:1** ❌ | 3,00:1 |
| bordes | `border.success` (green.600) | `background.neutral.pressed` (gray.200) | **2,60:1** ❌ | 3,00:1 |
| bordes | `border.success` (green.600) | `background.brand.subtle.pressed` (brand.100) | **2,89:1** ❌ | 3,00:1 |
| bordes | `border.success` (green.600) | `background.info.subtle` (blue.50) | **2,96:1** ❌ | 3,00:1 |
| bordes | `border.success` (green.600) | `background.error.subtle` (red.50) | **2,94:1** ❌ | 3,00:1 |
| bordes | `border.warning` (orange.600) | `background.neutral.pressed` (gray.200) | **2,91:1** ❌ | 3,00:1 |

## Regla `texto-normal`

Todo texto que no termina en inverted, sobre los fondos claros. Tipo: texto, mínimo **4,50:1**. 64 de 70 pasan.

| Delante | Fondo | Contraste | |
| --- | --- | --- | --- |
| `text.neutral` (gray.900) | `background.neutral` (gray.50) | 16,98:1 | ✅ |
| `text.neutral` (gray.900) | `background.neutral.subtle` (gray.100) | 16,13:1 | ✅ |
| `text.neutral` (gray.900) | `background.neutral.hover` (gray.100) | 16,13:1 | ✅ |
| `text.neutral` (gray.900) | `background.neutral.pressed` (gray.200) | 14,33:1 | ✅ |
| `text.neutral` (gray.900) | `background.brand.subtle` (brand.50) | 17,20:1 | ✅ |
| `text.neutral` (gray.900) | `background.brand.subtle.pressed` (brand.100) | 15,94:1 | ✅ |
| `text.neutral` (gray.900) | `background.info.subtle` (blue.50) | 16,31:1 | ✅ |
| `text.neutral` (gray.900) | `background.success.subtle` (green.50) | 16,95:1 | ✅ |
| `text.neutral` (gray.900) | `background.warning.subtle` (orange.50) | 16,71:1 | ✅ |
| `text.neutral` (gray.900) | `background.error.subtle` (red.50) | 16,22:1 | ✅ |
| `text.neutral.subtle` (gray.600) | `background.neutral` (gray.50) | 7,23:1 | ✅ |
| `text.neutral.subtle` (gray.600) | `background.neutral.subtle` (gray.100) | 6,87:1 | ✅ |
| `text.neutral.subtle` (gray.600) | `background.neutral.hover` (gray.100) | 6,87:1 | ✅ |
| `text.neutral.subtle` (gray.600) | `background.neutral.pressed` (gray.200) | 6,10:1 | ✅ |
| `text.neutral.subtle` (gray.600) | `background.brand.subtle` (brand.50) | 7,33:1 | ✅ |
| `text.neutral.subtle` (gray.600) | `background.brand.subtle.pressed` (brand.100) | 6,79:1 | ✅ |
| `text.neutral.subtle` (gray.600) | `background.info.subtle` (blue.50) | 6,94:1 | ✅ |
| `text.neutral.subtle` (gray.600) | `background.success.subtle` (green.50) | 7,22:1 | ✅ |
| `text.neutral.subtle` (gray.600) | `background.warning.subtle` (orange.50) | 7,12:1 | ✅ |
| `text.neutral.subtle` (gray.600) | `background.error.subtle` (red.50) | 6,91:1 | ✅ |
| `text.brand` (brand.700) | `background.neutral` (gray.50) | 5,13:1 | ✅ |
| `text.brand` (brand.700) | `background.neutral.subtle` (gray.100) | 4,87:1 | ✅ |
| `text.brand` (brand.700) | `background.neutral.hover` (gray.100) | 4,87:1 | ✅ |
| `text.brand` (brand.700) | `background.neutral.pressed` (gray.200) | 4,33:1 | ❌ |
| `text.brand` (brand.700) | `background.brand.subtle` (brand.50) | 5,20:1 | ✅ |
| `text.brand` (brand.700) | `background.brand.subtle.pressed` (brand.100) | 4,82:1 | ✅ |
| `text.brand` (brand.700) | `background.info.subtle` (blue.50) | 4,93:1 | ✅ |
| `text.brand` (brand.700) | `background.success.subtle` (green.50) | 5,12:1 | ✅ |
| `text.brand` (brand.700) | `background.warning.subtle` (orange.50) | 5,05:1 | ✅ |
| `text.brand` (brand.700) | `background.error.subtle` (red.50) | 4,90:1 | ✅ |
| `text.info` (blue.700) | `background.neutral` (gray.50) | 6,54:1 | ✅ |
| `text.info` (blue.700) | `background.neutral.subtle` (gray.100) | 6,21:1 | ✅ |
| `text.info` (blue.700) | `background.neutral.hover` (gray.100) | 6,21:1 | ✅ |
| `text.info` (blue.700) | `background.neutral.pressed` (gray.200) | 5,52:1 | ✅ |
| `text.info` (blue.700) | `background.brand.subtle` (brand.50) | 6,62:1 | ✅ |
| `text.info` (blue.700) | `background.brand.subtle.pressed` (brand.100) | 6,14:1 | ✅ |
| `text.info` (blue.700) | `background.info.subtle` (blue.50) | 6,28:1 | ✅ |
| `text.info` (blue.700) | `background.success.subtle` (green.50) | 6,53:1 | ✅ |
| `text.info` (blue.700) | `background.warning.subtle` (orange.50) | 6,44:1 | ✅ |
| `text.info` (blue.700) | `background.error.subtle` (red.50) | 6,25:1 | ✅ |
| `text.success` (green.700) | `background.neutral` (gray.50) | 4,73:1 | ✅ |
| `text.success` (green.700) | `background.neutral.subtle` (gray.100) | 4,49:1 | ❌ |
| `text.success` (green.700) | `background.neutral.hover` (gray.100) | 4,49:1 | ❌ |
| `text.success` (green.700) | `background.neutral.pressed` (gray.200) | 3,99:1 | ❌ |
| `text.success` (green.700) | `background.brand.subtle` (brand.50) | 4,79:1 | ✅ |
| `text.success` (green.700) | `background.brand.subtle.pressed` (brand.100) | 4,44:1 | ❌ |
| `text.success` (green.700) | `background.info.subtle` (blue.50) | 4,54:1 | ✅ |
| `text.success` (green.700) | `background.success.subtle` (green.50) | 4,72:1 | ✅ |
| `text.success` (green.700) | `background.warning.subtle` (orange.50) | 4,66:1 | ✅ |
| `text.success` (green.700) | `background.error.subtle` (red.50) | 4,52:1 | ✅ |
| `text.warning` (orange.700) | `background.neutral` (gray.50) | 5,00:1 | ✅ |
| `text.warning` (orange.700) | `background.neutral.subtle` (gray.100) | 4,75:1 | ✅ |
| `text.warning` (orange.700) | `background.neutral.hover` (gray.100) | 4,75:1 | ✅ |
| `text.warning` (orange.700) | `background.neutral.pressed` (gray.200) | 4,22:1 | ❌ |
| `text.warning` (orange.700) | `background.brand.subtle` (brand.50) | 5,06:1 | ✅ |
| `text.warning` (orange.700) | `background.brand.subtle.pressed` (brand.100) | 4,69:1 | ✅ |
| `text.warning` (orange.700) | `background.info.subtle` (blue.50) | 4,80:1 | ✅ |
| `text.warning` (orange.700) | `background.success.subtle` (green.50) | 4,99:1 | ✅ |
| `text.warning` (orange.700) | `background.warning.subtle` (orange.50) | 4,92:1 | ✅ |
| `text.warning` (orange.700) | `background.error.subtle` (red.50) | 4,77:1 | ✅ |
| `text.error` (red.700) | `background.neutral` (gray.50) | 6,14:1 | ✅ |
| `text.error` (red.700) | `background.neutral.subtle` (gray.100) | 5,83:1 | ✅ |
| `text.error` (red.700) | `background.neutral.hover` (gray.100) | 5,83:1 | ✅ |
| `text.error` (red.700) | `background.neutral.pressed` (gray.200) | 5,19:1 | ✅ |
| `text.error` (red.700) | `background.brand.subtle` (brand.50) | 6,22:1 | ✅ |
| `text.error` (red.700) | `background.brand.subtle.pressed` (brand.100) | 5,77:1 | ✅ |
| `text.error` (red.700) | `background.info.subtle` (blue.50) | 5,90:1 | ✅ |
| `text.error` (red.700) | `background.success.subtle` (green.50) | 6,13:1 | ✅ |
| `text.error` (red.700) | `background.warning.subtle` (orange.50) | 6,05:1 | ✅ |
| `text.error` (red.700) | `background.error.subtle` (red.50) | 5,87:1 | ✅ |

## Regla `texto-inverted`

Todo texto que termina en inverted, sobre los fondos fuertes. Tipo: texto, mínimo **4,50:1**. 60 de 60 pasan.

| Delante | Fondo | Contraste | |
| --- | --- | --- | --- |
| `text.neutral.inverted` (gray.50) | `background.brand` (brand.700) | 5,13:1 | ✅ |
| `text.neutral.inverted` (gray.50) | `background.brand.hover` (brand.800) | 7,09:1 | ✅ |
| `text.neutral.inverted` (gray.50) | `background.brand.pressed` (brand.900) | 8,93:1 | ✅ |
| `text.neutral.inverted` (gray.50) | `background.info` (blue.700) | 6,54:1 | ✅ |
| `text.neutral.inverted` (gray.50) | `background.success` (green.700) | 4,73:1 | ✅ |
| `text.neutral.inverted` (gray.50) | `background.warning` (orange.700) | 5,00:1 | ✅ |
| `text.neutral.inverted` (gray.50) | `background.error` (red.700) | 6,14:1 | ✅ |
| `text.neutral.inverted` (gray.50) | `background.error.hover` (red.800) | 8,00:1 | ✅ |
| `text.neutral.inverted` (gray.50) | `background.error.pressed` (red.900) | 9,59:1 | ✅ |
| `text.neutral.inverted` (gray.50) | `background.neutral.inverted` (gray.900) | 16,98:1 | ✅ |
| `text.brand.inverted` (brand.50) | `background.brand` (brand.700) | 5,20:1 | ✅ |
| `text.brand.inverted` (brand.50) | `background.brand.hover` (brand.800) | 7,18:1 | ✅ |
| `text.brand.inverted` (brand.50) | `background.brand.pressed` (brand.900) | 9,05:1 | ✅ |
| `text.brand.inverted` (brand.50) | `background.info` (blue.700) | 6,62:1 | ✅ |
| `text.brand.inverted` (brand.50) | `background.success` (green.700) | 4,79:1 | ✅ |
| `text.brand.inverted` (brand.50) | `background.warning` (orange.700) | 5,06:1 | ✅ |
| `text.brand.inverted` (brand.50) | `background.error` (red.700) | 6,22:1 | ✅ |
| `text.brand.inverted` (brand.50) | `background.error.hover` (red.800) | 8,10:1 | ✅ |
| `text.brand.inverted` (brand.50) | `background.error.pressed` (red.900) | 9,72:1 | ✅ |
| `text.brand.inverted` (brand.50) | `background.neutral.inverted` (gray.900) | 17,20:1 | ✅ |
| `text.info.inverted` (blue.50) | `background.brand` (brand.700) | 4,93:1 | ✅ |
| `text.info.inverted` (blue.50) | `background.brand.hover` (brand.800) | 6,81:1 | ✅ |
| `text.info.inverted` (blue.50) | `background.brand.pressed` (brand.900) | 8,58:1 | ✅ |
| `text.info.inverted` (blue.50) | `background.info` (blue.700) | 6,28:1 | ✅ |
| `text.info.inverted` (blue.50) | `background.success` (green.700) | 4,54:1 | ✅ |
| `text.info.inverted` (blue.50) | `background.warning` (orange.700) | 4,80:1 | ✅ |
| `text.info.inverted` (blue.50) | `background.error` (red.700) | 5,90:1 | ✅ |
| `text.info.inverted` (blue.50) | `background.error.hover` (red.800) | 7,68:1 | ✅ |
| `text.info.inverted` (blue.50) | `background.error.pressed` (red.900) | 9,21:1 | ✅ |
| `text.info.inverted` (blue.50) | `background.neutral.inverted` (gray.900) | 16,31:1 | ✅ |
| `text.success.inverted` (green.50) | `background.brand` (brand.700) | 5,12:1 | ✅ |
| `text.success.inverted` (green.50) | `background.brand.hover` (brand.800) | 7,08:1 | ✅ |
| `text.success.inverted` (green.50) | `background.brand.pressed` (brand.900) | 8,92:1 | ✅ |
| `text.success.inverted` (green.50) | `background.info` (blue.700) | 6,53:1 | ✅ |
| `text.success.inverted` (green.50) | `background.success` (green.700) | 4,72:1 | ✅ |
| `text.success.inverted` (green.50) | `background.warning` (orange.700) | 4,99:1 | ✅ |
| `text.success.inverted` (green.50) | `background.error` (red.700) | 6,13:1 | ✅ |
| `text.success.inverted` (green.50) | `background.error.hover` (red.800) | 7,98:1 | ✅ |
| `text.success.inverted` (green.50) | `background.error.pressed` (red.900) | 9,58:1 | ✅ |
| `text.success.inverted` (green.50) | `background.neutral.inverted` (gray.900) | 16,95:1 | ✅ |
| `text.warning.inverted` (orange.50) | `background.brand` (brand.700) | 5,05:1 | ✅ |
| `text.warning.inverted` (orange.50) | `background.brand.hover` (brand.800) | 6,98:1 | ✅ |
| `text.warning.inverted` (orange.50) | `background.brand.pressed` (brand.900) | 8,79:1 | ✅ |
| `text.warning.inverted` (orange.50) | `background.info` (blue.700) | 6,44:1 | ✅ |
| `text.warning.inverted` (orange.50) | `background.success` (green.700) | 4,66:1 | ✅ |
| `text.warning.inverted` (orange.50) | `background.warning` (orange.700) | 4,92:1 | ✅ |
| `text.warning.inverted` (orange.50) | `background.error` (red.700) | 6,05:1 | ✅ |
| `text.warning.inverted` (orange.50) | `background.error.hover` (red.800) | 7,87:1 | ✅ |
| `text.warning.inverted` (orange.50) | `background.error.pressed` (red.900) | 9,44:1 | ✅ |
| `text.warning.inverted` (orange.50) | `background.neutral.inverted` (gray.900) | 16,71:1 | ✅ |
| `text.error.inverted` (red.50) | `background.brand` (brand.700) | 4,90:1 | ✅ |
| `text.error.inverted` (red.50) | `background.brand.hover` (brand.800) | 6,77:1 | ✅ |
| `text.error.inverted` (red.50) | `background.brand.pressed` (brand.900) | 8,54:1 | ✅ |
| `text.error.inverted` (red.50) | `background.info` (blue.700) | 6,25:1 | ✅ |
| `text.error.inverted` (red.50) | `background.success` (green.700) | 4,52:1 | ✅ |
| `text.error.inverted` (red.50) | `background.warning` (orange.700) | 4,77:1 | ✅ |
| `text.error.inverted` (red.50) | `background.error` (red.700) | 5,87:1 | ✅ |
| `text.error.inverted` (red.50) | `background.error.hover` (red.800) | 7,64:1 | ✅ |
| `text.error.inverted` (red.50) | `background.error.pressed` (red.900) | 9,16:1 | ✅ |
| `text.error.inverted` (red.50) | `background.neutral.inverted` (gray.900) | 16,22:1 | ✅ |

## Regla `bordes`

Los bordes que señalan un control o el foco, sobre los fondos claros. color.border.neutral es decorativo (separa zonas) y no cuenta. Tipo: icono o borde, mínimo **3,00:1**. 63 de 70 pasan.

| Delante | Fondo | Contraste | |
| --- | --- | --- | --- |
| `border.neutral.strong` (gray.500) | `background.neutral` (gray.50) | 4,63:1 | ✅ |
| `border.neutral.strong` (gray.500) | `background.neutral.subtle` (gray.100) | 4,39:1 | ✅ |
| `border.neutral.strong` (gray.500) | `background.neutral.hover` (gray.100) | 4,39:1 | ✅ |
| `border.neutral.strong` (gray.500) | `background.neutral.pressed` (gray.200) | 3,91:1 | ✅ |
| `border.neutral.strong` (gray.500) | `background.brand.subtle` (brand.50) | 4,69:1 | ✅ |
| `border.neutral.strong` (gray.500) | `background.brand.subtle.pressed` (brand.100) | 4,35:1 | ✅ |
| `border.neutral.strong` (gray.500) | `background.info.subtle` (blue.50) | 4,44:1 | ✅ |
| `border.neutral.strong` (gray.500) | `background.success.subtle` (green.50) | 4,62:1 | ✅ |
| `border.neutral.strong` (gray.500) | `background.warning.subtle` (orange.50) | 4,56:1 | ✅ |
| `border.neutral.strong` (gray.500) | `background.error.subtle` (red.50) | 4,42:1 | ✅ |
| `border.brand` (brand.700) | `background.neutral` (gray.50) | 5,13:1 | ✅ |
| `border.brand` (brand.700) | `background.neutral.subtle` (gray.100) | 4,87:1 | ✅ |
| `border.brand` (brand.700) | `background.neutral.hover` (gray.100) | 4,87:1 | ✅ |
| `border.brand` (brand.700) | `background.neutral.pressed` (gray.200) | 4,33:1 | ✅ |
| `border.brand` (brand.700) | `background.brand.subtle` (brand.50) | 5,20:1 | ✅ |
| `border.brand` (brand.700) | `background.brand.subtle.pressed` (brand.100) | 4,82:1 | ✅ |
| `border.brand` (brand.700) | `background.info.subtle` (blue.50) | 4,93:1 | ✅ |
| `border.brand` (brand.700) | `background.success.subtle` (green.50) | 5,12:1 | ✅ |
| `border.brand` (brand.700) | `background.warning.subtle` (orange.50) | 5,05:1 | ✅ |
| `border.brand` (brand.700) | `background.error.subtle` (red.50) | 4,90:1 | ✅ |
| `border.info` (blue.600) | `background.neutral` (gray.50) | 5,02:1 | ✅ |
| `border.info` (blue.600) | `background.neutral.subtle` (gray.100) | 4,77:1 | ✅ |
| `border.info` (blue.600) | `background.neutral.hover` (gray.100) | 4,77:1 | ✅ |
| `border.info` (blue.600) | `background.neutral.pressed` (gray.200) | 4,24:1 | ✅ |
| `border.info` (blue.600) | `background.brand.subtle` (brand.50) | 5,09:1 | ✅ |
| `border.info` (blue.600) | `background.brand.subtle.pressed` (brand.100) | 4,71:1 | ✅ |
| `border.info` (blue.600) | `background.info.subtle` (blue.50) | 4,82:1 | ✅ |
| `border.info` (blue.600) | `background.success.subtle` (green.50) | 5,01:1 | ✅ |
| `border.info` (blue.600) | `background.warning.subtle` (orange.50) | 4,94:1 | ✅ |
| `border.info` (blue.600) | `background.error.subtle` (red.50) | 4,80:1 | ✅ |
| `border.success` (green.600) | `background.neutral` (gray.50) | 3,08:1 | ✅ |
| `border.success` (green.600) | `background.neutral.subtle` (gray.100) | 2,92:1 | ❌ |
| `border.success` (green.600) | `background.neutral.hover` (gray.100) | 2,92:1 | ❌ |
| `border.success` (green.600) | `background.neutral.pressed` (gray.200) | 2,60:1 | ❌ |
| `border.success` (green.600) | `background.brand.subtle` (brand.50) | 3,12:1 | ✅ |
| `border.success` (green.600) | `background.brand.subtle.pressed` (brand.100) | 2,89:1 | ❌ |
| `border.success` (green.600) | `background.info.subtle` (blue.50) | 2,96:1 | ❌ |
| `border.success` (green.600) | `background.success.subtle` (green.50) | 3,08:1 | ✅ |
| `border.success` (green.600) | `background.warning.subtle` (orange.50) | 3,03:1 | ✅ |
| `border.success` (green.600) | `background.error.subtle` (red.50) | 2,94:1 | ❌ |
| `border.warning` (orange.600) | `background.neutral` (gray.50) | 3,44:1 | ✅ |
| `border.warning` (orange.600) | `background.neutral.subtle` (gray.100) | 3,27:1 | ✅ |
| `border.warning` (orange.600) | `background.neutral.hover` (gray.100) | 3,27:1 | ✅ |
| `border.warning` (orange.600) | `background.neutral.pressed` (gray.200) | 2,91:1 | ❌ |
| `border.warning` (orange.600) | `background.brand.subtle` (brand.50) | 3,49:1 | ✅ |
| `border.warning` (orange.600) | `background.brand.subtle.pressed` (brand.100) | 3,23:1 | ✅ |
| `border.warning` (orange.600) | `background.info.subtle` (blue.50) | 3,31:1 | ✅ |
| `border.warning` (orange.600) | `background.success.subtle` (green.50) | 3,44:1 | ✅ |
| `border.warning` (orange.600) | `background.warning.subtle` (orange.50) | 3,39:1 | ✅ |
| `border.warning` (orange.600) | `background.error.subtle` (red.50) | 3,29:1 | ✅ |
| `border.error` (red.600) | `background.neutral` (gray.50) | 4,56:1 | ✅ |
| `border.error` (red.600) | `background.neutral.subtle` (gray.100) | 4,33:1 | ✅ |
| `border.error` (red.600) | `background.neutral.hover` (gray.100) | 4,33:1 | ✅ |
| `border.error` (red.600) | `background.neutral.pressed` (gray.200) | 3,85:1 | ✅ |
| `border.error` (red.600) | `background.brand.subtle` (brand.50) | 4,62:1 | ✅ |
| `border.error` (red.600) | `background.brand.subtle.pressed` (brand.100) | 4,29:1 | ✅ |
| `border.error` (red.600) | `background.info.subtle` (blue.50) | 4,38:1 | ✅ |
| `border.error` (red.600) | `background.success.subtle` (green.50) | 4,56:1 | ✅ |
| `border.error` (red.600) | `background.warning.subtle` (orange.50) | 4,49:1 | ✅ |
| `border.error` (red.600) | `background.error.subtle` (red.50) | 4,36:1 | ✅ |
| `border.focus` (brand.700) | `background.neutral` (gray.50) | 5,13:1 | ✅ |
| `border.focus` (brand.700) | `background.neutral.subtle` (gray.100) | 4,87:1 | ✅ |
| `border.focus` (brand.700) | `background.neutral.hover` (gray.100) | 4,87:1 | ✅ |
| `border.focus` (brand.700) | `background.neutral.pressed` (gray.200) | 4,33:1 | ✅ |
| `border.focus` (brand.700) | `background.brand.subtle` (brand.50) | 5,20:1 | ✅ |
| `border.focus` (brand.700) | `background.brand.subtle.pressed` (brand.100) | 4,82:1 | ✅ |
| `border.focus` (brand.700) | `background.info.subtle` (blue.50) | 4,93:1 | ✅ |
| `border.focus` (brand.700) | `background.success.subtle` (green.50) | 5,12:1 | ✅ |
| `border.focus` (brand.700) | `background.warning.subtle` (orange.50) | 5,05:1 | ✅ |
| `border.focus` (brand.700) | `background.error.subtle` (red.50) | 4,90:1 | ✅ |

## Regla `iconos-normales`

Todo icono que no termina en inverted, sobre los fondos claros. Tipo: icono o borde, mínimo **3,00:1**. 70 de 70 pasan.

| Delante | Fondo | Contraste | |
| --- | --- | --- | --- |
| `icon.neutral` (gray.900) | `background.neutral` (gray.50) | 16,98:1 | ✅ |
| `icon.neutral` (gray.900) | `background.neutral.subtle` (gray.100) | 16,13:1 | ✅ |
| `icon.neutral` (gray.900) | `background.neutral.hover` (gray.100) | 16,13:1 | ✅ |
| `icon.neutral` (gray.900) | `background.neutral.pressed` (gray.200) | 14,33:1 | ✅ |
| `icon.neutral` (gray.900) | `background.brand.subtle` (brand.50) | 17,20:1 | ✅ |
| `icon.neutral` (gray.900) | `background.brand.subtle.pressed` (brand.100) | 15,94:1 | ✅ |
| `icon.neutral` (gray.900) | `background.info.subtle` (blue.50) | 16,31:1 | ✅ |
| `icon.neutral` (gray.900) | `background.success.subtle` (green.50) | 16,95:1 | ✅ |
| `icon.neutral` (gray.900) | `background.warning.subtle` (orange.50) | 16,71:1 | ✅ |
| `icon.neutral` (gray.900) | `background.error.subtle` (red.50) | 16,22:1 | ✅ |
| `icon.neutral.subtle` (gray.600) | `background.neutral` (gray.50) | 7,23:1 | ✅ |
| `icon.neutral.subtle` (gray.600) | `background.neutral.subtle` (gray.100) | 6,87:1 | ✅ |
| `icon.neutral.subtle` (gray.600) | `background.neutral.hover` (gray.100) | 6,87:1 | ✅ |
| `icon.neutral.subtle` (gray.600) | `background.neutral.pressed` (gray.200) | 6,10:1 | ✅ |
| `icon.neutral.subtle` (gray.600) | `background.brand.subtle` (brand.50) | 7,33:1 | ✅ |
| `icon.neutral.subtle` (gray.600) | `background.brand.subtle.pressed` (brand.100) | 6,79:1 | ✅ |
| `icon.neutral.subtle` (gray.600) | `background.info.subtle` (blue.50) | 6,94:1 | ✅ |
| `icon.neutral.subtle` (gray.600) | `background.success.subtle` (green.50) | 7,22:1 | ✅ |
| `icon.neutral.subtle` (gray.600) | `background.warning.subtle` (orange.50) | 7,12:1 | ✅ |
| `icon.neutral.subtle` (gray.600) | `background.error.subtle` (red.50) | 6,91:1 | ✅ |
| `icon.brand` (brand.700) | `background.neutral` (gray.50) | 5,13:1 | ✅ |
| `icon.brand` (brand.700) | `background.neutral.subtle` (gray.100) | 4,87:1 | ✅ |
| `icon.brand` (brand.700) | `background.neutral.hover` (gray.100) | 4,87:1 | ✅ |
| `icon.brand` (brand.700) | `background.neutral.pressed` (gray.200) | 4,33:1 | ✅ |
| `icon.brand` (brand.700) | `background.brand.subtle` (brand.50) | 5,20:1 | ✅ |
| `icon.brand` (brand.700) | `background.brand.subtle.pressed` (brand.100) | 4,82:1 | ✅ |
| `icon.brand` (brand.700) | `background.info.subtle` (blue.50) | 4,93:1 | ✅ |
| `icon.brand` (brand.700) | `background.success.subtle` (green.50) | 5,12:1 | ✅ |
| `icon.brand` (brand.700) | `background.warning.subtle` (orange.50) | 5,05:1 | ✅ |
| `icon.brand` (brand.700) | `background.error.subtle` (red.50) | 4,90:1 | ✅ |
| `icon.info` (blue.700) | `background.neutral` (gray.50) | 6,54:1 | ✅ |
| `icon.info` (blue.700) | `background.neutral.subtle` (gray.100) | 6,21:1 | ✅ |
| `icon.info` (blue.700) | `background.neutral.hover` (gray.100) | 6,21:1 | ✅ |
| `icon.info` (blue.700) | `background.neutral.pressed` (gray.200) | 5,52:1 | ✅ |
| `icon.info` (blue.700) | `background.brand.subtle` (brand.50) | 6,62:1 | ✅ |
| `icon.info` (blue.700) | `background.brand.subtle.pressed` (brand.100) | 6,14:1 | ✅ |
| `icon.info` (blue.700) | `background.info.subtle` (blue.50) | 6,28:1 | ✅ |
| `icon.info` (blue.700) | `background.success.subtle` (green.50) | 6,53:1 | ✅ |
| `icon.info` (blue.700) | `background.warning.subtle` (orange.50) | 6,44:1 | ✅ |
| `icon.info` (blue.700) | `background.error.subtle` (red.50) | 6,25:1 | ✅ |
| `icon.success` (green.700) | `background.neutral` (gray.50) | 4,73:1 | ✅ |
| `icon.success` (green.700) | `background.neutral.subtle` (gray.100) | 4,49:1 | ✅ |
| `icon.success` (green.700) | `background.neutral.hover` (gray.100) | 4,49:1 | ✅ |
| `icon.success` (green.700) | `background.neutral.pressed` (gray.200) | 3,99:1 | ✅ |
| `icon.success` (green.700) | `background.brand.subtle` (brand.50) | 4,79:1 | ✅ |
| `icon.success` (green.700) | `background.brand.subtle.pressed` (brand.100) | 4,44:1 | ✅ |
| `icon.success` (green.700) | `background.info.subtle` (blue.50) | 4,54:1 | ✅ |
| `icon.success` (green.700) | `background.success.subtle` (green.50) | 4,72:1 | ✅ |
| `icon.success` (green.700) | `background.warning.subtle` (orange.50) | 4,66:1 | ✅ |
| `icon.success` (green.700) | `background.error.subtle` (red.50) | 4,52:1 | ✅ |
| `icon.warning` (orange.700) | `background.neutral` (gray.50) | 5,00:1 | ✅ |
| `icon.warning` (orange.700) | `background.neutral.subtle` (gray.100) | 4,75:1 | ✅ |
| `icon.warning` (orange.700) | `background.neutral.hover` (gray.100) | 4,75:1 | ✅ |
| `icon.warning` (orange.700) | `background.neutral.pressed` (gray.200) | 4,22:1 | ✅ |
| `icon.warning` (orange.700) | `background.brand.subtle` (brand.50) | 5,06:1 | ✅ |
| `icon.warning` (orange.700) | `background.brand.subtle.pressed` (brand.100) | 4,69:1 | ✅ |
| `icon.warning` (orange.700) | `background.info.subtle` (blue.50) | 4,80:1 | ✅ |
| `icon.warning` (orange.700) | `background.success.subtle` (green.50) | 4,99:1 | ✅ |
| `icon.warning` (orange.700) | `background.warning.subtle` (orange.50) | 4,92:1 | ✅ |
| `icon.warning` (orange.700) | `background.error.subtle` (red.50) | 4,77:1 | ✅ |
| `icon.error` (red.700) | `background.neutral` (gray.50) | 6,14:1 | ✅ |
| `icon.error` (red.700) | `background.neutral.subtle` (gray.100) | 5,83:1 | ✅ |
| `icon.error` (red.700) | `background.neutral.hover` (gray.100) | 5,83:1 | ✅ |
| `icon.error` (red.700) | `background.neutral.pressed` (gray.200) | 5,19:1 | ✅ |
| `icon.error` (red.700) | `background.brand.subtle` (brand.50) | 6,22:1 | ✅ |
| `icon.error` (red.700) | `background.brand.subtle.pressed` (brand.100) | 5,77:1 | ✅ |
| `icon.error` (red.700) | `background.info.subtle` (blue.50) | 5,90:1 | ✅ |
| `icon.error` (red.700) | `background.success.subtle` (green.50) | 6,13:1 | ✅ |
| `icon.error` (red.700) | `background.warning.subtle` (orange.50) | 6,05:1 | ✅ |
| `icon.error` (red.700) | `background.error.subtle` (red.50) | 5,87:1 | ✅ |

## Regla `iconos-inverted`

Todo icono que termina en inverted, sobre los fondos fuertes. Tipo: icono o borde, mínimo **3,00:1**. 60 de 60 pasan.

| Delante | Fondo | Contraste | |
| --- | --- | --- | --- |
| `icon.neutral.inverted` (gray.50) | `background.brand` (brand.700) | 5,13:1 | ✅ |
| `icon.neutral.inverted` (gray.50) | `background.brand.hover` (brand.800) | 7,09:1 | ✅ |
| `icon.neutral.inverted` (gray.50) | `background.brand.pressed` (brand.900) | 8,93:1 | ✅ |
| `icon.neutral.inverted` (gray.50) | `background.info` (blue.700) | 6,54:1 | ✅ |
| `icon.neutral.inverted` (gray.50) | `background.success` (green.700) | 4,73:1 | ✅ |
| `icon.neutral.inverted` (gray.50) | `background.warning` (orange.700) | 5,00:1 | ✅ |
| `icon.neutral.inverted` (gray.50) | `background.error` (red.700) | 6,14:1 | ✅ |
| `icon.neutral.inverted` (gray.50) | `background.error.hover` (red.800) | 8,00:1 | ✅ |
| `icon.neutral.inverted` (gray.50) | `background.error.pressed` (red.900) | 9,59:1 | ✅ |
| `icon.neutral.inverted` (gray.50) | `background.neutral.inverted` (gray.900) | 16,98:1 | ✅ |
| `icon.brand.inverted` (brand.50) | `background.brand` (brand.700) | 5,20:1 | ✅ |
| `icon.brand.inverted` (brand.50) | `background.brand.hover` (brand.800) | 7,18:1 | ✅ |
| `icon.brand.inverted` (brand.50) | `background.brand.pressed` (brand.900) | 9,05:1 | ✅ |
| `icon.brand.inverted` (brand.50) | `background.info` (blue.700) | 6,62:1 | ✅ |
| `icon.brand.inverted` (brand.50) | `background.success` (green.700) | 4,79:1 | ✅ |
| `icon.brand.inverted` (brand.50) | `background.warning` (orange.700) | 5,06:1 | ✅ |
| `icon.brand.inverted` (brand.50) | `background.error` (red.700) | 6,22:1 | ✅ |
| `icon.brand.inverted` (brand.50) | `background.error.hover` (red.800) | 8,10:1 | ✅ |
| `icon.brand.inverted` (brand.50) | `background.error.pressed` (red.900) | 9,72:1 | ✅ |
| `icon.brand.inverted` (brand.50) | `background.neutral.inverted` (gray.900) | 17,20:1 | ✅ |
| `icon.info.inverted` (blue.50) | `background.brand` (brand.700) | 4,93:1 | ✅ |
| `icon.info.inverted` (blue.50) | `background.brand.hover` (brand.800) | 6,81:1 | ✅ |
| `icon.info.inverted` (blue.50) | `background.brand.pressed` (brand.900) | 8,58:1 | ✅ |
| `icon.info.inverted` (blue.50) | `background.info` (blue.700) | 6,28:1 | ✅ |
| `icon.info.inverted` (blue.50) | `background.success` (green.700) | 4,54:1 | ✅ |
| `icon.info.inverted` (blue.50) | `background.warning` (orange.700) | 4,80:1 | ✅ |
| `icon.info.inverted` (blue.50) | `background.error` (red.700) | 5,90:1 | ✅ |
| `icon.info.inverted` (blue.50) | `background.error.hover` (red.800) | 7,68:1 | ✅ |
| `icon.info.inverted` (blue.50) | `background.error.pressed` (red.900) | 9,21:1 | ✅ |
| `icon.info.inverted` (blue.50) | `background.neutral.inverted` (gray.900) | 16,31:1 | ✅ |
| `icon.success.inverted` (green.50) | `background.brand` (brand.700) | 5,12:1 | ✅ |
| `icon.success.inverted` (green.50) | `background.brand.hover` (brand.800) | 7,08:1 | ✅ |
| `icon.success.inverted` (green.50) | `background.brand.pressed` (brand.900) | 8,92:1 | ✅ |
| `icon.success.inverted` (green.50) | `background.info` (blue.700) | 6,53:1 | ✅ |
| `icon.success.inverted` (green.50) | `background.success` (green.700) | 4,72:1 | ✅ |
| `icon.success.inverted` (green.50) | `background.warning` (orange.700) | 4,99:1 | ✅ |
| `icon.success.inverted` (green.50) | `background.error` (red.700) | 6,13:1 | ✅ |
| `icon.success.inverted` (green.50) | `background.error.hover` (red.800) | 7,98:1 | ✅ |
| `icon.success.inverted` (green.50) | `background.error.pressed` (red.900) | 9,58:1 | ✅ |
| `icon.success.inverted` (green.50) | `background.neutral.inverted` (gray.900) | 16,95:1 | ✅ |
| `icon.warning.inverted` (orange.50) | `background.brand` (brand.700) | 5,05:1 | ✅ |
| `icon.warning.inverted` (orange.50) | `background.brand.hover` (brand.800) | 6,98:1 | ✅ |
| `icon.warning.inverted` (orange.50) | `background.brand.pressed` (brand.900) | 8,79:1 | ✅ |
| `icon.warning.inverted` (orange.50) | `background.info` (blue.700) | 6,44:1 | ✅ |
| `icon.warning.inverted` (orange.50) | `background.success` (green.700) | 4,66:1 | ✅ |
| `icon.warning.inverted` (orange.50) | `background.warning` (orange.700) | 4,92:1 | ✅ |
| `icon.warning.inverted` (orange.50) | `background.error` (red.700) | 6,05:1 | ✅ |
| `icon.warning.inverted` (orange.50) | `background.error.hover` (red.800) | 7,87:1 | ✅ |
| `icon.warning.inverted` (orange.50) | `background.error.pressed` (red.900) | 9,44:1 | ✅ |
| `icon.warning.inverted` (orange.50) | `background.neutral.inverted` (gray.900) | 16,71:1 | ✅ |
| `icon.error.inverted` (red.50) | `background.brand` (brand.700) | 4,90:1 | ✅ |
| `icon.error.inverted` (red.50) | `background.brand.hover` (brand.800) | 6,77:1 | ✅ |
| `icon.error.inverted` (red.50) | `background.brand.pressed` (brand.900) | 8,54:1 | ✅ |
| `icon.error.inverted` (red.50) | `background.info` (blue.700) | 6,25:1 | ✅ |
| `icon.error.inverted` (red.50) | `background.success` (green.700) | 4,52:1 | ✅ |
| `icon.error.inverted` (red.50) | `background.warning` (orange.700) | 4,77:1 | ✅ |
| `icon.error.inverted` (red.50) | `background.error` (red.700) | 5,87:1 | ✅ |
| `icon.error.inverted` (red.50) | `background.error.hover` (red.800) | 7,64:1 | ✅ |
| `icon.error.inverted` (red.50) | `background.error.pressed` (red.900) | 9,16:1 | ✅ |
| `icon.error.inverted` (red.50) | `background.neutral.inverted` (gray.900) | 16,22:1 | ✅ |
