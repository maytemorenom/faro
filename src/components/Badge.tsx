import type { HTMLAttributes } from 'react'
import type { TablerIcon } from '@tabler/icons-react'

type BadgeVariant = 'neutral' | 'info' | 'success' | 'warning' | 'danger'
type BadgeSize = 'sm' | 'md'

export type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
  /** Qué quiere decir la etiqueta. Cambia el color. Por defecto, 'neutral'. */
  variant?: BadgeVariant
  /** Tamaño de la etiqueta. Por defecto, 'md'. */
  size?: BadgeSize
  /** Icono de Tabler opcional antes del texto. */
  icon?: TablerIcon
}

// Cada variante usa solo los tokens de componente del Badge (tokens/tokens.json → badge).
const variantClasses: Record<BadgeVariant, string> = {
  neutral: 'bg-badge-background-neutral text-badge-text-neutral',
  info: 'bg-badge-background-info text-badge-text-info',
  success: 'bg-badge-background-success text-badge-text-success',
  warning: 'bg-badge-background-warning text-badge-text-warning',
  danger: 'bg-badge-background-danger text-badge-text-danger',
}

const iconColorClasses: Record<BadgeVariant, string> = {
  neutral: 'text-badge-icon-neutral',
  info: 'text-badge-icon-info',
  success: 'text-badge-icon-success',
  warning: 'text-badge-icon-warning',
  danger: 'text-badge-icon-danger',
}

const sizeClasses: Record<BadgeSize, string> = {
  sm: 'gap-badge-gap-sm px-badge-padding-x-sm py-badge-padding-y-sm',
  md: 'gap-badge-gap-md px-badge-padding-x-md py-badge-padding-y-md',
}

const iconSizeClasses: Record<BadgeSize, string> = {
  sm: 'size-badge-icon-sm',
  md: 'size-badge-icon-md',
}

export function Badge({
  variant = 'neutral',
  size = 'md',
  icon: Icon,
  className = '',
  children,
  ...rest
}: BadgeProps) {
  return (
    <span
      className={[
        'inline-flex items-center rounded-badge-radius text-badge',
        variantClasses[variant],
        sizeClasses[size],
        className,
      ].join(' ')}
      {...rest}
    >
      {Icon && (
        <Icon className={`shrink-0 ${iconSizeClasses[size]} ${iconColorClasses[variant]}`} aria-hidden="true" />
      )}
      {children}
    </span>
  )
}
