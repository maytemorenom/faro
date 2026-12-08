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
        'flex flex-col gap-4 rounded-xl bg-white p-6',
        variant === 'outlined' ? 'border border-gray-200' : 'shadow-md',
        className,
      ].join(' ')}
      {...rest}
    >
      {(title || description || Icon) && (
        <div className="flex items-start gap-3">
          {Icon && (
            <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-teal-50 text-teal-700">
              <Icon size={22} aria-hidden="true" />
            </span>
          )}
          <div>
            {title && <h3 className="text-lg font-semibold text-gray-900">{title}</h3>}
            {description && <p className="text-sm text-gray-600">{description}</p>}
          </div>
        </div>
      )}
      {children && <div className="text-base text-gray-700">{children}</div>}
      {footer && (
        <div className="flex flex-wrap gap-2 border-t border-gray-100 pt-4">{footer}</div>
      )}
    </div>
  )
}
