<!-- Archivo generado por scripts/build-tokens.mjs a partir de tokens/tokens.json. No lo edites a mano: cambia tokens.json y ejecuta npm run tokens. -->

# Tokens y clases de Tailwind

Cada token semántico y de componente tiene una clase de Tailwind. La clase es **la utilidad de Tailwind** (`bg-`, `text-`, `p-`, `rounded-`…) **más el nombre del token**. Los primitivos no tienen clase: solo los usan los semánticos.

Los estilos de texto son una sola clase `text-…` que pone a la vez el tamaño, el interlineado y el peso.

Todos los tokens tienen además su variable CSS en `src/styles/tokens.css`.

## Semánticos · Color

| Token | Clase de Tailwind | Variable CSS |
| --- | --- | --- |
| `color.background.neutral` | `bg-background-neutral` | `--semantic-color-background-neutral` |
| `color.background.neutral.subtle` | `bg-background-neutral-subtle` | `--semantic-color-background-neutral-subtle` |
| `color.background.neutral.strong` | `bg-background-neutral-strong` | `--semantic-color-background-neutral-strong` |
| `color.background.neutral.inverted` | `bg-background-neutral-inverted` | `--semantic-color-background-neutral-inverted` |
| `color.background.neutral.hover` | `bg-background-neutral-hover` | `--semantic-color-background-neutral-hover` |
| `color.background.neutral.pressed` | `bg-background-neutral-pressed` | `--semantic-color-background-neutral-pressed` |
| `color.background.neutral.disabled` | `bg-background-neutral-disabled` | `--semantic-color-background-neutral-disabled` |
| `color.background.brand` | `bg-background-brand` | `--semantic-color-background-brand` |
| `color.background.brand.subtle` | `bg-background-brand-subtle` | `--semantic-color-background-brand-subtle` |
| `color.background.brand.subtle.pressed` | `bg-background-brand-subtle-pressed` | `--semantic-color-background-brand-subtle-pressed` |
| `color.background.brand.hover` | `bg-background-brand-hover` | `--semantic-color-background-brand-hover` |
| `color.background.brand.pressed` | `bg-background-brand-pressed` | `--semantic-color-background-brand-pressed` |
| `color.background.info` | `bg-background-info` | `--semantic-color-background-info` |
| `color.background.info.subtle` | `bg-background-info-subtle` | `--semantic-color-background-info-subtle` |
| `color.background.success` | `bg-background-success` | `--semantic-color-background-success` |
| `color.background.success.subtle` | `bg-background-success-subtle` | `--semantic-color-background-success-subtle` |
| `color.background.warning` | `bg-background-warning` | `--semantic-color-background-warning` |
| `color.background.warning.subtle` | `bg-background-warning-subtle` | `--semantic-color-background-warning-subtle` |
| `color.background.error` | `bg-background-error` | `--semantic-color-background-error` |
| `color.background.error.subtle` | `bg-background-error-subtle` | `--semantic-color-background-error-subtle` |
| `color.background.error.hover` | `bg-background-error-hover` | `--semantic-color-background-error-hover` |
| `color.background.error.pressed` | `bg-background-error-pressed` | `--semantic-color-background-error-pressed` |
| `color.text.neutral` | `text-text-neutral` | `--semantic-color-text-neutral` |
| `color.text.neutral.subtle` | `text-text-neutral-subtle` | `--semantic-color-text-neutral-subtle` |
| `color.text.neutral.inverted` | `text-text-neutral-inverted` | `--semantic-color-text-neutral-inverted` |
| `color.text.neutral.disabled` | `text-text-neutral-disabled` | `--semantic-color-text-neutral-disabled` |
| `color.text.brand` | `text-text-brand` | `--semantic-color-text-brand` |
| `color.text.brand.inverted` | `text-text-brand-inverted` | `--semantic-color-text-brand-inverted` |
| `color.text.info` | `text-text-info` | `--semantic-color-text-info` |
| `color.text.info.inverted` | `text-text-info-inverted` | `--semantic-color-text-info-inverted` |
| `color.text.success` | `text-text-success` | `--semantic-color-text-success` |
| `color.text.success.inverted` | `text-text-success-inverted` | `--semantic-color-text-success-inverted` |
| `color.text.warning` | `text-text-warning` | `--semantic-color-text-warning` |
| `color.text.warning.inverted` | `text-text-warning-inverted` | `--semantic-color-text-warning-inverted` |
| `color.text.error` | `text-text-error` | `--semantic-color-text-error` |
| `color.text.error.inverted` | `text-text-error-inverted` | `--semantic-color-text-error-inverted` |
| `color.icon.neutral` | `text-icon-neutral` | `--semantic-color-icon-neutral` |
| `color.icon.neutral.subtle` | `text-icon-neutral-subtle` | `--semantic-color-icon-neutral-subtle` |
| `color.icon.neutral.inverted` | `text-icon-neutral-inverted` | `--semantic-color-icon-neutral-inverted` |
| `color.icon.neutral.disabled` | `text-icon-neutral-disabled` | `--semantic-color-icon-neutral-disabled` |
| `color.icon.brand` | `text-icon-brand` | `--semantic-color-icon-brand` |
| `color.icon.brand.inverted` | `text-icon-brand-inverted` | `--semantic-color-icon-brand-inverted` |
| `color.icon.info` | `text-icon-info` | `--semantic-color-icon-info` |
| `color.icon.info.inverted` | `text-icon-info-inverted` | `--semantic-color-icon-info-inverted` |
| `color.icon.success` | `text-icon-success` | `--semantic-color-icon-success` |
| `color.icon.success.inverted` | `text-icon-success-inverted` | `--semantic-color-icon-success-inverted` |
| `color.icon.warning` | `text-icon-warning` | `--semantic-color-icon-warning` |
| `color.icon.warning.inverted` | `text-icon-warning-inverted` | `--semantic-color-icon-warning-inverted` |
| `color.icon.error` | `text-icon-error` | `--semantic-color-icon-error` |
| `color.icon.error.inverted` | `text-icon-error-inverted` | `--semantic-color-icon-error-inverted` |
| `color.border.neutral` | `border-border-neutral` | `--semantic-color-border-neutral` |
| `color.border.neutral.strong` | `border-border-neutral-strong` | `--semantic-color-border-neutral-strong` |
| `color.border.brand` | `border-border-brand` | `--semantic-color-border-brand` |
| `color.border.info` | `border-border-info` | `--semantic-color-border-info` |
| `color.border.success` | `border-border-success` | `--semantic-color-border-success` |
| `color.border.warning` | `border-border-warning` | `--semantic-color-border-warning` |
| `color.border.error` | `border-border-error` | `--semantic-color-border-error` |
| `color.border.focus` | `outline-border-focus` | `--semantic-color-border-focus` |

## Semánticos · Tipografía

| Token | Clase de Tailwind | Variable CSS |
| --- | --- | --- |
| `typography.display` | `text-display` | `--semantic-typography-display-*` |
| `typography.heading` | `text-heading` | `--semantic-typography-heading-*` |
| `typography.title` | `text-title` | `--semantic-typography-title-*` |
| `typography.title-sm` | `text-title-sm` | `--semantic-typography-title-sm-*` |
| `typography.body` | `text-body` | `--semantic-typography-body-*` |
| `typography.label` | `text-label` | `--semantic-typography-label-*` |
| `typography.label-md` | `text-label-md` | `--semantic-typography-label-md-*` |
| `typography.label-lg` | `text-label-lg` | `--semantic-typography-label-lg-*` |
| `typography.caption` | `text-caption` | `--semantic-typography-caption-*` |

## Semánticos · Espacio

| Token | Clase de Tailwind | Variable CSS |
| --- | --- | --- |
| `space.none` | `p-space-none`, `gap-space-none` | `--semantic-space-none` |
| `space.2xs` | `p-space-2xs`, `gap-space-2xs` | `--semantic-space-2xs` |
| `space.xs` | `p-space-xs`, `gap-space-xs` | `--semantic-space-xs` |
| `space.xs-sm` | `p-space-xs-sm`, `gap-space-xs-sm` | `--semantic-space-xs-sm` |
| `space.sm` | `p-space-sm`, `gap-space-sm` | `--semantic-space-sm` |
| `space.sm-md` | `p-space-sm-md`, `gap-space-sm-md` | `--semantic-space-sm-md` |
| `space.md` | `p-space-md`, `gap-space-md` | `--semantic-space-md` |
| `space.lg` | `p-space-lg`, `gap-space-lg` | `--semantic-space-lg` |
| `space.xl` | `p-space-xl`, `gap-space-xl` | `--semantic-space-xl` |
| `space.2xl` | `p-space-2xl`, `gap-space-2xl` | `--semantic-space-2xl` |
| `space.2xl-3xl` | `p-space-2xl-3xl`, `gap-space-2xl-3xl` | `--semantic-space-2xl-3xl` |
| `space.3xl` | `p-space-3xl`, `gap-space-3xl` | `--semantic-space-3xl` |
| `space.4xl` | `p-space-4xl`, `gap-space-4xl` | `--semantic-space-4xl` |

## Semánticos · Tamaño

| Token | Clase de Tailwind | Variable CSS |
| --- | --- | --- |
| `size.control.sm` | `h-size-control-sm` | `--semantic-size-control-sm` |
| `size.control.md` | `h-size-control-md` | `--semantic-size-control-md` |
| `size.control.lg` | `h-size-control-lg` | `--semantic-size-control-lg` |
| `size.icon.2xs` | `size-size-icon-2xs` | `--semantic-size-icon-2xs` |
| `size.icon.xs` | `size-size-icon-xs` | `--semantic-size-icon-xs` |
| `size.icon.sm` | `size-size-icon-sm` | `--semantic-size-icon-sm` |
| `size.icon.md` | `size-size-icon-md` | `--semantic-size-icon-md` |
| `size.icon.lg` | `size-size-icon-lg` | `--semantic-size-icon-lg` |
| `size.icon.xl` | `size-size-icon-xl` | `--semantic-size-icon-xl` |
| `size.icon-frame` | `size-size-icon-frame` | `--semantic-size-icon-frame` |

## Semánticos · Radio

| Token | Clase de Tailwind | Variable CSS |
| --- | --- | --- |
| `radius.none` | `rounded-radius-none` | `--semantic-radius-none` |
| `radius.sm` | `rounded-radius-sm` | `--semantic-radius-sm` |
| `radius.md` | `rounded-radius-md` | `--semantic-radius-md` |
| `radius.lg` | `rounded-radius-lg` | `--semantic-radius-lg` |
| `radius.xl` | `rounded-radius-xl` | `--semantic-radius-xl` |
| `radius.full` | `rounded-radius-full` | `--semantic-radius-full` |

## Semánticos · Grosor de borde

| Token | Clase de Tailwind | Variable CSS |
| --- | --- | --- |
| `border-width.default` | `border-width-default` | `--semantic-border-width-default` |
| `border-width.strong` | `border-width-strong` | `--semantic-border-width-strong` |
| `border-width.focus` | `outline-width-focus` | `--semantic-border-width-focus` |

## Semánticos · Separación del foco

| Token | Clase de Tailwind | Variable CSS |
| --- | --- | --- |
| `outline-offset.none` | `outline-offset-none` | `--semantic-outline-offset-none` |
| `outline-offset.sm` | `outline-offset-sm` | `--semantic-outline-offset-sm` |

## Semánticos · Anillo de foco

| Token | Clase de Tailwind | Variable CSS |
| --- | --- | --- |
| `focus-ring.halo` | `shadow-focus-ring-halo` | `--semantic-focus-ring-halo` |

## Semánticos · Elevación

| Token | Clase de Tailwind | Variable CSS |
| --- | --- | --- |
| `elevation.sm` | `shadow-elevation-sm` | `--semantic-elevation-sm` |
| `elevation.md` | `shadow-elevation-md` | `--semantic-elevation-md` |
| `elevation.lg` | `shadow-elevation-lg` | `--semantic-elevation-lg` |

## De componente · Button

| Token | Clase de Tailwind | Variable CSS |
| --- | --- | --- |
| `button.color.background.primary` | `bg-button-background-primary` | `--component-button-color-background-primary` |
| `button.color.background.primary.hover` | `bg-button-background-primary-hover` | `--component-button-color-background-primary-hover` |
| `button.color.background.primary.pressed` | `bg-button-background-primary-pressed` | `--component-button-color-background-primary-pressed` |
| `button.color.background.primary.disabled` | `bg-button-background-primary-disabled` | `--component-button-color-background-primary-disabled` |
| `button.color.background.secondary` | `bg-button-background-secondary` | `--component-button-color-background-secondary` |
| `button.color.background.secondary.hover` | `bg-button-background-secondary-hover` | `--component-button-color-background-secondary-hover` |
| `button.color.background.secondary.pressed` | `bg-button-background-secondary-pressed` | `--component-button-color-background-secondary-pressed` |
| `button.color.background.secondary.disabled` | `bg-button-background-secondary-disabled` | `--component-button-color-background-secondary-disabled` |
| `button.color.background.ghost.hover` | `bg-button-background-ghost-hover` | `--component-button-color-background-ghost-hover` |
| `button.color.background.ghost.pressed` | `bg-button-background-ghost-pressed` | `--component-button-color-background-ghost-pressed` |
| `button.color.background.danger` | `bg-button-background-danger` | `--component-button-color-background-danger` |
| `button.color.background.danger.hover` | `bg-button-background-danger-hover` | `--component-button-color-background-danger-hover` |
| `button.color.background.danger.pressed` | `bg-button-background-danger-pressed` | `--component-button-color-background-danger-pressed` |
| `button.color.background.danger.disabled` | `bg-button-background-danger-disabled` | `--component-button-color-background-danger-disabled` |
| `button.color.text.primary` | `text-button-text-primary` | `--component-button-color-text-primary` |
| `button.color.text.primary.disabled` | `text-button-text-primary-disabled` | `--component-button-color-text-primary-disabled` |
| `button.color.text.secondary` | `text-button-text-secondary` | `--component-button-color-text-secondary` |
| `button.color.text.secondary.disabled` | `text-button-text-secondary-disabled` | `--component-button-color-text-secondary-disabled` |
| `button.color.text.ghost` | `text-button-text-ghost` | `--component-button-color-text-ghost` |
| `button.color.text.ghost.disabled` | `text-button-text-ghost-disabled` | `--component-button-color-text-ghost-disabled` |
| `button.color.text.danger` | `text-button-text-danger` | `--component-button-color-text-danger` |
| `button.color.text.danger.disabled` | `text-button-text-danger-disabled` | `--component-button-color-text-danger-disabled` |
| `button.color.icon.primary` | `text-button-icon-primary` | `--component-button-color-icon-primary` |
| `button.color.icon.primary.disabled` | `text-button-icon-primary-disabled` | `--component-button-color-icon-primary-disabled` |
| `button.color.icon.secondary` | `text-button-icon-secondary` | `--component-button-color-icon-secondary` |
| `button.color.icon.secondary.disabled` | `text-button-icon-secondary-disabled` | `--component-button-color-icon-secondary-disabled` |
| `button.color.icon.ghost` | `text-button-icon-ghost` | `--component-button-color-icon-ghost` |
| `button.color.icon.ghost.disabled` | `text-button-icon-ghost-disabled` | `--component-button-color-icon-ghost-disabled` |
| `button.color.icon.danger` | `text-button-icon-danger` | `--component-button-color-icon-danger` |
| `button.color.icon.danger.disabled` | `text-button-icon-danger-disabled` | `--component-button-color-icon-danger-disabled` |
| `button.color.border.secondary` | `border-button-border-secondary` | `--component-button-color-border-secondary` |
| `button.color.border.secondary.disabled` | `border-button-border-secondary-disabled` | `--component-button-color-border-secondary-disabled` |
| `button.color.border.focus` | `outline-button-border-focus` | `--component-button-color-border-focus` |
| `button.typography.sm` | `text-button-sm` | `--component-button-typography-sm-*` |
| `button.typography.md` | `text-button-md` | `--component-button-typography-md-*` |
| `button.typography.lg` | `text-button-lg` | `--component-button-typography-lg-*` |
| `button.space.padding-x.sm` | `px-button-padding-x-sm` | `--component-button-space-padding-x-sm` |
| `button.space.padding-x.md` | `px-button-padding-x-md` | `--component-button-space-padding-x-md` |
| `button.space.padding-x.lg` | `px-button-padding-x-lg` | `--component-button-space-padding-x-lg` |
| `button.space.gap.sm` | `gap-button-gap-sm` | `--component-button-space-gap-sm` |
| `button.space.gap.md` | `gap-button-gap-md` | `--component-button-space-gap-md` |
| `button.space.gap.lg` | `gap-button-gap-lg` | `--component-button-space-gap-lg` |
| `button.size.height.sm` | `h-button-height-sm` | `--component-button-size-height-sm` |
| `button.size.height.md` | `h-button-height-md` | `--component-button-size-height-md` |
| `button.size.height.lg` | `h-button-height-lg` | `--component-button-size-height-lg` |
| `button.size.icon.sm` | `size-button-icon-sm` | `--component-button-size-icon-sm` |
| `button.size.icon.md` | `size-button-icon-md` | `--component-button-size-icon-md` |
| `button.size.icon.lg` | `size-button-icon-lg` | `--component-button-size-icon-lg` |
| `button.radius` | `rounded-button-radius` | `--component-button-radius` |
| `button.border-width` | `border-width-button` | `--component-button-border-width` |
| `button.border-width.focus` | `outline-width-button-focus` | `--component-button-border-width-focus` |
| `button.outline-offset.focus` | `outline-offset-button-focus` | `--component-button-outline-offset-focus` |
| `button.focus-ring.halo` | `shadow-button-focus-ring-halo` | `--component-button-focus-ring-halo` |

## De componente · Input

| Token | Clase de Tailwind | Variable CSS |
| --- | --- | --- |
| `input.color.background.neutral` | `bg-input-background-neutral` | `--component-input-color-background-neutral` |
| `input.color.background.neutral.disabled` | `bg-input-background-neutral-disabled` | `--component-input-color-background-neutral-disabled` |
| `input.color.text.neutral` | `text-input-text-neutral` | `--component-input-color-text-neutral` |
| `input.color.text.neutral.disabled` | `text-input-text-neutral-disabled` | `--component-input-color-text-neutral-disabled` |
| `input.color.icon.neutral` | `text-input-icon-neutral` | `--component-input-color-icon-neutral` |
| `input.color.border.neutral` | `border-input-border-neutral` | `--component-input-color-border-neutral` |
| `input.color.border.error` | `border-input-border-error` | `--component-input-color-border-error` |
| `input.color.border.error.focus` | `outline-input-border-error-focus` | `--component-input-color-border-error-focus` |
| `input.color.border.focus` | `outline-input-border-focus` | `--component-input-color-border-focus` |
| `input.typography` | `text-input` | `--component-input-typography-*` |
| `input.space.padding-x` | `px-input-padding-x` | `--component-input-space-padding-x` |
| `input.space.padding-start.icon` | `ps-input-padding-start-icon` | `--component-input-space-padding-start-icon` |
| `input.space.icon-start` | `left-input-icon-start` | `--component-input-space-icon-start` |
| `input.space.gap` | `gap-input-gap` | `--component-input-space-gap` |
| `input.size.height` | `h-input-height` | `--component-input-size-height` |
| `input.size.icon` | `size-input-icon` | `--component-input-size-icon` |
| `input.radius` | `rounded-input-radius` | `--component-input-radius` |
| `input.border-width` | `border-width-input` | `--component-input-border-width` |
| `input.border-width.focus` | `outline-width-input-focus` | `--component-input-border-width-focus` |
| `input.outline-offset.focus` | `outline-offset-input-focus` | `--component-input-outline-offset-focus` |
| `input.focus-ring.halo` | `shadow-input-focus-ring-halo` | `--component-input-focus-ring-halo` |
| `input.label.color.text.neutral` | `text-input-label-text-neutral` | `--component-input-label-color-text-neutral` |
| `input.label.typography` | `text-input-label` | `--component-input-label-typography-*` |
| `input.placeholder.color.text.neutral` | `text-input-placeholder-text-neutral` | `--component-input-placeholder-color-text-neutral` |
| `input.hint.color.text.neutral` | `text-input-hint-text-neutral` | `--component-input-hint-color-text-neutral` |
| `input.hint.typography` | `text-input-hint` | `--component-input-hint-typography-*` |
| `input.message.color.text.error` | `text-input-message-text-error` | `--component-input-message-color-text-error` |
| `input.message.color.icon.error` | `text-input-message-icon-error` | `--component-input-message-color-icon-error` |
| `input.message.typography` | `text-input-message` | `--component-input-message-typography-*` |
| `input.message.space.gap` | `gap-input-message-gap` | `--component-input-message-space-gap` |
| `input.message.size.icon` | `size-input-message-icon` | `--component-input-message-size-icon` |

## De componente · Card

| Token | Clase de Tailwind | Variable CSS |
| --- | --- | --- |
| `card.color.background.neutral` | `bg-card-background-neutral` | `--component-card-color-background-neutral` |
| `card.color.border.default` | `border-card-border-default` | `--component-card-color-border-default` |
| `card.elevation.featured` | `shadow-card-elevation-featured` | `--component-card-elevation-featured` |
| `card.space.padding` | `p-card-padding` | `--component-card-space-padding` |
| `card.space.gap` | `gap-card-gap` | `--component-card-space-gap` |
| `card.radius` | `rounded-card-radius` | `--component-card-radius` |
| `card.border-width` | `border-width-card` | `--component-card-border-width` |
| `card.header.space.gap` | `gap-card-header-gap` | `--component-card-header-space-gap` |
| `card.icon-frame.color.background.brand` | `bg-card-icon-frame-background-brand` | `--component-card-icon-frame-color-background-brand` |
| `card.icon-frame.color.icon.brand` | `text-card-icon-frame-icon-brand` | `--component-card-icon-frame-color-icon-brand` |
| `card.icon-frame.size` | `size-card-icon-frame` | `--component-card-icon-frame-size` |
| `card.icon-frame.size.icon` | `size-card-icon-frame-icon` | `--component-card-icon-frame-size-icon` |
| `card.icon-frame.radius` | `rounded-card-icon-frame-radius` | `--component-card-icon-frame-radius` |
| `card.title.color.text.neutral` | `text-card-title-text-neutral` | `--component-card-title-color-text-neutral` |
| `card.title.typography` | `text-card-title` | `--component-card-title-typography-*` |
| `card.description.color.text.neutral` | `text-card-description-text-neutral` | `--component-card-description-color-text-neutral` |
| `card.description.typography` | `text-card-description` | `--component-card-description-typography-*` |
| `card.body.color.text.neutral` | `text-card-body-text-neutral` | `--component-card-body-color-text-neutral` |
| `card.body.typography` | `text-card-body` | `--component-card-body-typography-*` |
| `card.footer.color.border.neutral` | `border-card-footer-border-neutral` | `--component-card-footer-color-border-neutral` |
| `card.footer.border-width` | `border-t-width-card-footer` | `--component-card-footer-border-width` |
| `card.footer.space.padding-top` | `pt-card-footer-padding-top` | `--component-card-footer-space-padding-top` |
| `card.footer.space.gap` | `gap-card-footer-gap` | `--component-card-footer-space-gap` |

## De componente · Badge

| Token | Clase de Tailwind | Variable CSS |
| --- | --- | --- |
| `badge.color.background.neutral` | `bg-badge-background-neutral` | `--component-badge-color-background-neutral` |
| `badge.color.background.info` | `bg-badge-background-info` | `--component-badge-color-background-info` |
| `badge.color.background.success` | `bg-badge-background-success` | `--component-badge-color-background-success` |
| `badge.color.background.warning` | `bg-badge-background-warning` | `--component-badge-color-background-warning` |
| `badge.color.background.danger` | `bg-badge-background-danger` | `--component-badge-color-background-danger` |
| `badge.color.text.neutral` | `text-badge-text-neutral` | `--component-badge-color-text-neutral` |
| `badge.color.text.info` | `text-badge-text-info` | `--component-badge-color-text-info` |
| `badge.color.text.success` | `text-badge-text-success` | `--component-badge-color-text-success` |
| `badge.color.text.warning` | `text-badge-text-warning` | `--component-badge-color-text-warning` |
| `badge.color.text.danger` | `text-badge-text-danger` | `--component-badge-color-text-danger` |
| `badge.color.icon.neutral` | `text-badge-icon-neutral` | `--component-badge-color-icon-neutral` |
| `badge.color.icon.info` | `text-badge-icon-info` | `--component-badge-color-icon-info` |
| `badge.color.icon.success` | `text-badge-icon-success` | `--component-badge-color-icon-success` |
| `badge.color.icon.warning` | `text-badge-icon-warning` | `--component-badge-color-icon-warning` |
| `badge.color.icon.danger` | `text-badge-icon-danger` | `--component-badge-color-icon-danger` |
| `badge.typography` | `text-badge` | `--component-badge-typography-*` |
| `badge.space.padding-x.sm` | `px-badge-padding-x-sm` | `--component-badge-space-padding-x-sm` |
| `badge.space.padding-x.md` | `px-badge-padding-x-md` | `--component-badge-space-padding-x-md` |
| `badge.space.padding-y.sm` | `py-badge-padding-y-sm` | `--component-badge-space-padding-y-sm` |
| `badge.space.padding-y.md` | `py-badge-padding-y-md` | `--component-badge-space-padding-y-md` |
| `badge.space.gap.sm` | `gap-badge-gap-sm` | `--component-badge-space-gap-sm` |
| `badge.space.gap.md` | `gap-badge-gap-md` | `--component-badge-space-gap-md` |
| `badge.size.icon.sm` | `size-badge-icon-sm` | `--component-badge-size-icon-sm` |
| `badge.size.icon.md` | `size-badge-icon-md` | `--component-badge-size-icon-md` |
| `badge.radius` | `rounded-badge-radius` | `--component-badge-radius` |
