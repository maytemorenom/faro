import type { ReactNode } from 'react'
import {
  IconAlertTriangle,
  IconCalendarEvent,
  IconCheck,
  IconClock,
  IconMail,
  IconPlus,
  IconSearch,
  IconTrash,
  IconChartBar,
  IconDental,
  IconEye,
  IconHeartbeat,
  IconMicrophone,
  IconPill,
  IconStethoscope,
} from '@tabler/icons-react'
import { Badge, Button, Card, Input } from '../components'

// Valores que Tailwind trae por defecto. No son los de Faro: los usamos como
// referencia hasta que definamos los nuestros.

const colors = [
  'red', 'orange', 'amber', 'yellow', 'lime', 'green', 'emerald', 'teal',
  'cyan', 'sky', 'blue', 'indigo', 'violet', 'purple', 'fuchsia', 'pink',
  'rose', 'slate', 'gray', 'zinc', 'neutral', 'stone', 'mauve', 'olive',
  'mist', 'taupe',
]

const shades = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950]

const spacing = [
  '0', 'px', '0.5', '1', '1.5', '2', '2.5', '3', '3.5', '4', '5', '6', '7',
  '8', '9', '10', '11', '12', '14', '16', '20', '24', '28', '32', '36', '40',
  '44', '48', '52', '56', '60', '64', '72', '80', '96',
]

const radii = [
  { name: 'none', value: '0' },
  { name: 'xs', value: '0.125rem (2px)' },
  { name: 'sm', value: '0.25rem (4px)' },
  { name: 'md', value: '0.375rem (6px)' },
  { name: 'lg', value: '0.5rem (8px)' },
  { name: 'xl', value: '0.75rem (12px)' },
  { name: '2xl', value: '1rem (16px)' },
  { name: '3xl', value: '1.5rem (24px)' },
  { name: '4xl', value: '2rem (32px)' },
  { name: 'full', value: 'círculo' },
]

const textSizes = [
  { name: 'xs', value: '0.75rem (12px)' },
  { name: 'sm', value: '0.875rem (14px)' },
  { name: 'base', value: '1rem (16px)' },
  { name: 'lg', value: '1.125rem (18px)' },
  { name: 'xl', value: '1.25rem (20px)' },
  { name: '2xl', value: '1.5rem (24px)' },
  { name: '3xl', value: '1.875rem (30px)' },
  { name: '4xl', value: '2.25rem (36px)' },
  { name: '5xl', value: '3rem (48px)' },
  { name: '6xl', value: '3.75rem (60px)' },
  { name: '7xl', value: '4.5rem (72px)' },
  { name: '8xl', value: '6rem (96px)' },
  { name: '9xl', value: '8rem (128px)' },
]

const icons = [
  { name: 'Heartbeat', Icon: IconHeartbeat },
  { name: 'Pill', Icon: IconPill },
  { name: 'CalendarEvent', Icon: IconCalendarEvent },
  { name: 'Stethoscope', Icon: IconStethoscope },
  { name: 'Eye', Icon: IconEye },
  { name: 'Dental', Icon: IconDental },
  { name: 'Microphone', Icon: IconMicrophone },
  { name: 'ChartBar', Icon: IconChartBar },
]

// Una unidad de espaciado de Tailwind son 0.25rem (4px).
function spacingValue(step: string) {
  if (step === 'px') return '1px'
  const rem = Number(step) * 0.25
  return `${rem}rem (${rem * 16}px)`
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-12">
      <h2 className="mb-4 text-2xl font-semibold">{title}</h2>
      {children}
    </section>
  )
}

function TailwindPage() {
  return (
    <div className="mx-auto max-w-6xl p-8 text-gray-900">
      <h1 className="text-4xl font-bold">Componentes</h1>
      <p className="mt-2 text-gray-600">
        Primeros componentes de Faro. Primer borrador: los colores y tamaños todavía son provisionales.
      </p>

      <Section title="Button">
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <Button>Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="danger" icon={IconTrash}>
              Danger
            </Button>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Button size="sm" icon={IconPlus}>
              Pequeño
            </Button>
            <Button size="md" icon={IconPlus}>
              Mediano
            </Button>
            <Button size="lg" icon={IconPlus}>
              Grande
            </Button>
            <Button icon={IconCalendarEvent} iconPosition="end" variant="secondary">
              Icono al final
            </Button>
            <Button loading>Guardando</Button>
            <Button disabled>Desactivado</Button>
          </div>
        </div>
      </Section>

      <Section title="Input">
        <div className="grid max-w-3xl gap-6 sm:grid-cols-2">
          <Input label="Nombre" placeholder="Escribe tu nombre" />
          <Input
            label="Correo"
            type="email"
            icon={IconMail}
            placeholder="nombre@correo.com"
            hint="Te avisaremos de tus citas aquí."
          />
          <Input label="Buscar" type="search" icon={IconSearch} placeholder="Medicamento, cita…" />
          <Input label="Dosis" defaultValue="abc" error="Escribe un número, por ejemplo 500." />
          <Input label="Desactivado" disabled defaultValue="No se puede editar" />
        </div>
      </Section>

      <Section title="Badge">
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <Badge>Neutral</Badge>
            <Badge variant="info" icon={IconClock}>
              Próxima
            </Badge>
            <Badge variant="success" icon={IconCheck}>
              Tomada
            </Badge>
            <Badge variant="warning" icon={IconAlertTriangle}>
              Pendiente
            </Badge>
            <Badge variant="danger">Caducada</Badge>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Badge size="sm">Neutral</Badge>
            <Badge size="sm" variant="info">
              Info
            </Badge>
            <Badge size="sm" variant="success">
              Success
            </Badge>
            <Badge size="sm" variant="warning">
              Warning
            </Badge>
            <Badge size="sm" variant="danger">
              Danger
            </Badge>
          </div>
        </div>
      </Section>

      <Section title="Card">
        <div className="grid gap-6 md:grid-cols-3">
          <Card
            title="Ibuprofeno 600 mg"
            description="1 comprimido cada 8 horas"
            icon={IconPill}
            footer={
              <>
                <Button size="sm" icon={IconCheck}>
                  Marcar como tomada
                </Button>
              </>
            }
          >
            <Badge variant="warning" size="sm" icon={IconClock}>
              Siguiente toma a las 16:00
            </Badge>
          </Card>
          <Card
            variant="elevated"
            title="Revisión dental"
            description="Martes 15 de diciembre, 10:30"
            icon={IconDental}
            footer={
              <Button size="sm" variant="secondary">
                Ver cita
              </Button>
            }
          >
            Clínica Dental Centro, consulta 2.
          </Card>
          <Card title="Solo con texto">
            Una tarjeta también puede tener solo título y contenido.
          </Card>
        </div>
      </Section>

      <h1 className="mt-20 text-4xl font-bold">Tailwind</h1>
      <p className="mt-2 text-gray-600">
        Valores que Tailwind CSS trae por defecto. Todavía no son los de Faro.
      </p>

      <Section title="Paleta de color">
        <div className="space-y-2">
          {colors.map((color) => (
            <div key={color} className="flex items-center gap-4">
              <span className="w-20 shrink-0 text-sm font-medium">{color}</span>
              <div className="grid flex-1 grid-cols-11 gap-1">
                {shades.map((shade) => (
                  <div key={shade}>
                    <div className={`h-10 rounded-md bg-${color}-${shade}`} />
                    <span className="text-xs text-gray-500">{shade}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Espaciado">
        <div className="space-y-2">
          {spacing.map((step) => (
            <div key={step} className="flex items-center gap-4">
              <span className="w-10 shrink-0 text-sm font-medium">{step}</span>
              <span className="w-32 shrink-0 text-xs text-gray-500">
                {spacingValue(step)}
              </span>
              <div className={`h-4 bg-sky-400 w-${step}`} />
            </div>
          ))}
        </div>
      </Section>

      <Section title="Radios">
        <div className="flex flex-wrap gap-6">
          {radii.map(({ name, value }) => (
            <div key={name} className="text-center">
              <div
                className={`size-20 border-2 border-sky-500 bg-sky-100 rounded-${name}`}
              />
              <p className="mt-2 text-sm font-medium">{name}</p>
              <p className="text-xs text-gray-500">{value}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Tamaños de texto">
        <div className="space-y-4">
          {textSizes.map(({ name, value }) => (
            <div key={name} className="flex items-baseline gap-4">
              <span className="w-10 shrink-0 text-sm font-medium">{name}</span>
              <span className="w-32 shrink-0 text-xs text-gray-500">{value}</span>
              <span className={`truncate text-${name}`}>Faro DS</span>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Iconos de Tabler">
        <div className="flex flex-wrap gap-8">
          {icons.map(({ name, Icon }) => (
            <div key={name} className="flex flex-col items-center gap-2">
              <Icon size={32} stroke={1.5} aria-hidden="true" />
              <span className="text-xs text-gray-600">{name}</span>
            </div>
          ))}
        </div>
      </Section>
    </div>
  )
}

export default TailwindPage
