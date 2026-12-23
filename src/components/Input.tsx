import { useId, type InputHTMLAttributes } from 'react'
import { IconAlertCircle, type TablerIcon } from '@tabler/icons-react'

export type InputProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> & {
  /** Texto que aparece encima del campo. Es obligatorio para que se entienda qué hay que escribir. */
  label: string
  /** Texto de ayuda opcional debajo del campo. */
  hint?: string
  /** Mensaje de error. Si lo hay, el campo se pone en rojo y el mensaje sustituye a la ayuda. */
  error?: string
  /** Icono de Tabler opcional dentro del campo, a la izquierda. */
  icon?: TablerIcon
}

export function Input({
  label,
  hint,
  error,
  icon: Icon,
  id,
  className = '',
  ...rest
}: InputProps) {
  const generatedId = useId()
  const inputId = id ?? generatedId
  const messageId = `${inputId}-message`
  const message = error ?? hint

  return (
    <div className={`flex flex-col gap-input-gap ${className}`}>
      <label htmlFor={inputId} className="text-input-label text-input-label-text-neutral">
        {label}
      </label>
      <div className="relative">
        {Icon && (
          <Icon
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-input-icon-start size-input-icon -translate-y-1/2 text-input-icon-neutral"
          />
        )}
        <input
          id={inputId}
          aria-invalid={error ? true : undefined}
          aria-describedby={message ? messageId : undefined}
          className={[
            'h-input-height w-full rounded-input-radius border-width-input bg-input-background-neutral px-input-padding-x',
            'text-input text-input-text-neutral placeholder:text-input-placeholder-text-neutral',
            // Anillo doble (ADR-005): el contorno de color va pegado y el anillo blanco, por fuera
            'focus:outline-solid focus:outline-width-input-focus focus:outline-offset-input-focus focus:shadow-input-focus-ring-halo',
            'disabled:cursor-not-allowed disabled:bg-input-background-neutral-disabled disabled:text-input-text-neutral-disabled',
            error
              ? 'border-input-border-error focus:outline-input-border-error-focus'
              : 'border-input-border-neutral focus:outline-input-border-focus',
            Icon ? 'ps-input-padding-start-icon' : '',
          ].join(' ')}
          {...rest}
        />
      </div>
      {message && (
        <p
          id={messageId}
          className={[
            'flex items-center gap-input-message-gap',
            error ? 'text-input-message text-input-message-text-error' : 'text-input-hint text-input-hint-text-neutral',
          ].join(' ')}
        >
          {error && (
            <IconAlertCircle
              aria-hidden="true"
              className="size-input-message-icon shrink-0 text-input-message-icon-error"
            />
          )}
          {message}
        </p>
      )}
    </div>
  )
}
