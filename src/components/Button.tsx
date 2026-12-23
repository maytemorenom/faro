import type { ButtonHTMLAttributes } from 'react'
import { IconLoader2, type TablerIcon } from '@tabler/icons-react'

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger'
type ButtonSize = 'sm' | 'md' | 'lg'

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  /** Estilo del botón. Por defecto, 'primary'. */
  variant?: ButtonVariant
  /** Tamaño del botón. Por defecto, 'md'. */
  size?: ButtonSize
  /** Icono de Tabler opcional, por ejemplo IconPlus. */
  icon?: TablerIcon
  /** Dónde va el icono: antes o después del texto. Por defecto, 'start'. */
  iconPosition?: 'start' | 'end'
  /** Muestra un icono girando y desactiva el botón mientras algo carga. */
  loading?: boolean
  /** Hace que el botón ocupe todo el ancho disponible. */
  fullWidth?: boolean
}

// Cada variante usa solo los tokens de componente del Button (tokens/tokens.json → button).
const variantClasses: Record<ButtonVariant, string> = {
  primary: [
    'bg-button-background-primary text-button-text-primary',
    'enabled:hover:bg-button-background-primary-hover enabled:active:bg-button-background-primary-pressed',
    'disabled:bg-button-background-primary-disabled disabled:text-button-text-primary-disabled',
  ].join(' '),
  secondary: [
    'border-width-button border-button-border-secondary bg-button-background-secondary text-button-text-secondary',
    'enabled:hover:bg-button-background-secondary-hover enabled:active:bg-button-background-secondary-pressed',
    'disabled:border-button-border-secondary-disabled disabled:bg-button-background-secondary-disabled disabled:text-button-text-secondary-disabled',
  ].join(' '),
  ghost: [
    'text-button-text-ghost',
    'enabled:hover:bg-button-background-ghost-hover enabled:active:bg-button-background-ghost-pressed',
    'disabled:text-button-text-ghost-disabled',
  ].join(' '),
  danger: [
    'bg-button-background-danger text-button-text-danger',
    'enabled:hover:bg-button-background-danger-hover enabled:active:bg-button-background-danger-pressed',
    'disabled:bg-button-background-danger-disabled disabled:text-button-text-danger-disabled',
  ].join(' '),
}

const iconColorClasses: Record<ButtonVariant, string> = {
  primary: 'text-button-icon-primary group-disabled:text-button-icon-primary-disabled',
  secondary: 'text-button-icon-secondary group-disabled:text-button-icon-secondary-disabled',
  ghost: 'text-button-icon-ghost group-disabled:text-button-icon-ghost-disabled',
  danger: 'text-button-icon-danger group-disabled:text-button-icon-danger-disabled',
}

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'h-button-height-sm gap-button-gap-sm px-button-padding-x-sm text-button-sm',
  md: 'h-button-height-md gap-button-gap-md px-button-padding-x-md text-button-md',
  lg: 'h-button-height-lg gap-button-gap-lg px-button-padding-x-lg text-button-lg',
}

const iconSizeClasses: Record<ButtonSize, string> = {
  sm: 'size-button-icon-sm',
  md: 'size-button-icon-md',
  lg: 'size-button-icon-lg',
}

export function Button({
  variant = 'primary',
  size = 'md',
  icon: Icon,
  iconPosition = 'start',
  loading = false,
  fullWidth = false,
  disabled,
  type = 'button',
  className = '',
  children,
  ...rest
}: ButtonProps) {
  const iconClasses = `shrink-0 ${iconSizeClasses[size]} ${iconColorClasses[variant]}`
  const iconElement = loading ? (
    <IconLoader2 className={`animate-spin ${iconClasses}`} aria-hidden="true" />
  ) : Icon ? (
    <Icon className={iconClasses} aria-hidden="true" />
  ) : null

  return (
    <button
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={[
        'group inline-flex cursor-pointer items-center justify-center rounded-button-radius transition-colors',
        'focus-visible:outline-solid focus-visible:outline-width-button-focus focus-visible:outline-offset-button-focus focus-visible:outline-button-border-focus',
        // Anillo doble (ADR-005): el contorno de color va pegado y el anillo blanco, por fuera
        'focus-visible:shadow-button-focus-ring-halo',
        'disabled:cursor-not-allowed',
        variantClasses[variant],
        sizeClasses[size],
        fullWidth ? 'w-full' : '',
        className,
      ].join(' ')}
      {...rest}
    >
      {iconPosition === 'start' && iconElement}
      {children}
      {iconPosition === 'end' && iconElement}
    </button>
  )
}
