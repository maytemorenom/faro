import { useEffect, useRef, useState, type FormEvent } from 'react'
import {
  IconMessageCircle,
  IconRefresh,
  IconRobot,
  IconSend,
} from '@tabler/icons-react'
import { Badge, Button, Card, Input } from '../components'

/** Nombre de la pantalla en el menú. */
export const title = 'Asistente (antes)'

type Message = {
  id: number
  author: 'user' | 'assistant'
  text: string
}

const suggestions = [
  'Hoy me siento cansada',
  'He dormido mal esta semana',
  'Estoy nerviosa por mi próxima cita',
]

// Respuesta de ejemplo: todavía no hay un agente de IA conectado.
function exampleReply(text: string) {
  return `Gracias por contármelo. Has dicho: «${text}». ¿Desde cuándo te sientes así?`
}

function AssistantScreen() {
  const [messages, setMessages] = useState<Message[]>([])
  const [draft, setDraft] = useState('')
  const [isReplying, setIsReplying] = useState(false)
  const nextId = useRef(1)
  const listEnd = useRef<HTMLDivElement>(null)

  // Baja hasta el último mensaje cada vez que llega uno nuevo
  useEffect(() => {
    listEnd.current?.scrollIntoView({ behavior: 'smooth', block: 'end' })
  }, [messages, isReplying])

  function send(text: string) {
    const clean = text.trim()
    if (!clean || isReplying) return

    setMessages((current) => [
      ...current,
      { id: nextId.current++, author: 'user', text: clean },
    ])
    setDraft('')
    setIsReplying(true)

    window.setTimeout(() => {
      setMessages((current) => [
        ...current,
        { id: nextId.current++, author: 'assistant', text: exampleReply(clean) },
      ])
      setIsReplying(false)
    }, 800)
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    send(draft)
  }

  const isEmpty = messages.length === 0

  return (
    <div className="flex h-full flex-col bg-gray-50">
      {/* Cabecera */}
      <header className="flex items-center justify-between gap-4 border-b border-gray-200 bg-white px-6 py-4">
        <div className="flex items-center gap-3">
          <span className="flex size-10 items-center justify-center rounded-full bg-teal-50 text-teal-700">
            <IconRobot size={22} aria-hidden="true" />
          </span>
          <div>
            <h1 className="text-lg font-semibold text-gray-900">Asistente</h1>
            <p className="text-sm text-gray-600">Cuéntame cómo te sientes</p>
          </div>
          <Badge variant="info" size="sm">
            IA
          </Badge>
        </div>
        {!isEmpty && (
          <Button
            variant="ghost"
            size="sm"
            icon={IconRefresh}
            onClick={() => setMessages([])}
            disabled={isReplying}
          >
            Nueva conversación
          </Button>
        )}
      </header>

      {/* Historial de mensajes o estado vacío */}
      <div className="flex-1 overflow-y-auto px-6 py-6">
        <div className="mx-auto max-w-2xl">
          {isEmpty ? (
            <Card
              icon={IconMessageCircle}
              title="Todavía no hay mensajes"
              description="Escribe abajo cómo te sientes o empieza con una de estas ideas."
              className="mt-8"
              footer={suggestions.map((suggestion) => (
                <Button
                  key={suggestion}
                  variant="secondary"
                  size="sm"
                  onClick={() => send(suggestion)}
                >
                  {suggestion}
                </Button>
              ))}
            />
          ) : (
            <ol className="flex flex-col gap-4" aria-label="Historial de mensajes">
              {messages.map((message) => (
                <li
                  key={message.id}
                  className={message.author === 'user' ? 'flex justify-end' : 'flex justify-start'}
                >
                  <div
                    className={[
                      'max-w-lg rounded-2xl px-4 py-3 text-base',
                      message.author === 'user'
                        ? 'bg-teal-600 text-white'
                        : 'border border-gray-200 bg-white text-gray-900',
                    ].join(' ')}
                  >
                    <span className="sr-only">
                      {message.author === 'user' ? 'Tú: ' : 'Asistente: '}
                    </span>
                    {message.text}
                  </div>
                </li>
              ))}
            </ol>
          )}

          <div aria-live="polite" className="mt-4">
            {isReplying && <Badge size="sm">El asistente está escribiendo…</Badge>}
          </div>
          <div ref={listEnd} />
        </div>
      </div>

      {/* Campo para escribir */}
      <form
        onSubmit={handleSubmit}
        className="border-t border-gray-200 bg-white px-6 py-4"
      >
        <div className="mx-auto flex max-w-2xl items-end gap-3">
          <Input
            label="Tu mensaje"
            placeholder="Escribe cómo te sientes…"
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            autoComplete="off"
            className="flex-1"
          />
          <Button
            type="submit"
            icon={IconSend}
            disabled={!draft.trim() || isReplying}
          >
            Enviar
          </Button>
        </div>
        <p className="mx-auto mt-2 max-w-2xl text-xs text-gray-500">
          El asistente no sustituye a un profesional sanitario. Si es urgente, llama al 112.
        </p>
      </form>
    </div>
  )
}

export default AssistantScreen
