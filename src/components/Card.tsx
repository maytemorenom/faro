import type { HTMLAttributes, ReactNode } from 'react'
import type { TablerIcon } from '@tabler/icons-react'

export type CardProps = Omit<HTMLAttributes<HTMLDivElement>, 'title'> & {
  /** Título opcional de la tarjeta. */
  title?: string
  /** Texto corto opcional debajo del título. */
  description?: string
  /** Icono de Tabler opcional junto al título. */
  icon?: TablerIcon
  /** Contenido opcional al pie de la tarjeta, por ejemplo botones. */
  footer?: ReactNode
  /** Con borde ('outlined') o con sombra ('elevated'). Por defecto, 'outlined'. */
  variant?: 'outlined' | 'elevated'
}

export function Card({
  title,
  description,
  icon: Icon,
  footer,
  variant = 'outlined',
  className = '',
  children,
  ...rest
}: CardProps) {
  return (
    <div
      className={[
        'flex flex-col gap-card-gap rounded-card-radius bg-card-background-neutral p-card-padding',
        // En los tokens, outlined se llama default y elevated se llama featured (ADR-004)
        variant === 'outlined' ? 'border-width-card border-card-border-default' : 'shadow-card-elevation-featured',
        className,
      ].join(' ')}
      {...rest}
    >
      {(title || description || Icon) && (
        <div className="flex items-start gap-card-header-gap">
          {Icon && (
            <span className="flex size-card-icon-frame shrink-0 items-center justify-center rounded-card-icon-frame-radius bg-card-icon-frame-background-brand text-card-icon-frame-icon-brand">
              <Icon className="size-card-icon-frame-icon" aria-hidden="true" />
            </span>
          )}
          <div>
            {title && <h3 className="text-card-title text-card-title-text-neutral">{title}</h3>}
            {description && <p className="text-card-description text-card-description-text-neutral">{description}</p>}
          </div>
        </div>
      )}
      {children && <div className="text-card-body text-card-body-text-neutral">{children}</div>}
      {footer && (
        <div className="flex flex-wrap gap-card-footer-gap border-t-width-card-footer border-card-footer-border-neutral pt-card-footer-padding-top">
          {footer}
        </div>
      )}
    </div>
  )
}
