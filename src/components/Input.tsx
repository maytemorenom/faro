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
    <div className={`flex flex-col gap-1.5 ${className}`}>
      <label htmlFor={inputId} className="text-sm font-medium text-gray-900">
        {label}
      </label>
      <div className="relative">
        {Icon && (
          <Icon
            size={18}
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-gray-500"
          />
        )}
        <input
          id={inputId}
          aria-invalid={error ? true : undefined}
          aria-describedby={message ? messageId : undefined}
          className={[
            'h-10 w-full rounded-lg border bg-white px-3 text-base text-gray-900 placeholder:text-gray-400',
            'focus:outline-2 focus:outline-offset-0',
            'disabled:cursor-not-allowed disabled:bg-gray-100 disabled:text-gray-500',
            error
              ? 'border-red-500 focus:outline-red-500'
              : 'border-gray-300 focus:outline-teal-600',
            Icon ? 'pl-10' : '',
          ].join(' ')}
          {...rest}
        />
      </div>
      {message && (
        <p
          id={messageId}
          className={`flex items-center gap-1 text-sm ${error ? 'text-red-600' : 'text-gray-500'}`}
        >
          {error && <IconAlertCircle size={16} aria-hidden="true" />}
          {message}
        </p>
      )}
    </div>
  )
}
