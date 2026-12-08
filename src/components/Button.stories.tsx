import preview from '../../.storybook/preview'
import { fn } from 'storybook/test'
import { IconCalendarEvent, IconCheck, IconPlus, IconTrash } from '@tabler/icons-react'
import { Button } from './Button'

const icons = { Ninguno: undefined, IconPlus, IconCheck, IconTrash, IconCalendarEvent }

const meta = preview.meta({
  title: 'Componentes/Button',
  component: Button,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Botón con las esquinas totalmente redondeadas (forma de píldora) en todos sus estilos y tamaños.',
      },
    },
  },
  argTypes: {
    icon: { options: Object.keys(icons), mapping: icons, control: 'select' },
  },
  args: { children: 'Guardar', onClick: fn() },
})

export const Primary = meta.story({ args: { variant: 'primary' } })

export const Secondary = meta.story({ args: { variant: 'secondary' } })

export const Ghost = meta.story({ args: { variant: 'ghost' } })

export const Danger = meta.story({
  args: { variant: 'danger', icon: IconTrash, children: 'Borrar' },
})

export const TodasLasVariantes = meta.story({
  name: 'Todas las variantes',
  render: (args) => (
    <div className="flex flex-wrap items-center gap-3">
      <Button {...args} variant="primary">Primary</Button>
      <Button {...args} variant="secondary">Secondary</Button>
      <Button {...args} variant="ghost">Ghost</Button>
      <Button {...args} variant="danger" icon={IconTrash}>Danger</Button>
    </div>
  ),
})

export const Tamaños = meta.story({
  render: (args) => (
    <div className="flex items-center gap-3">
      <Button {...args} size="sm">Pequeño</Button>
      <Button {...args} size="md">Mediano</Button>
      <Button {...args} size="lg">Grande</Button>
    </div>
  ),
  args: { icon: IconPlus },
})

export const ConIcono = meta.story({
  name: 'Con icono',
  args: { icon: IconPlus, children: 'Añadir medicación' },
})

export const IconoAlFinal = meta.story({
  name: 'Icono al final',
  args: {
    variant: 'secondary',
    icon: IconCalendarEvent,
    iconPosition: 'end',
    children: 'Elegir fecha',
  },
})

export const Cargando = meta.story({ args: { loading: true, children: 'Guardando' } })

export const Desactivado = meta.story({ args: { disabled: true } })

export const AnchoCompleto = meta.story({
  name: 'Ancho completo',
  parameters: { layout: 'padded' },
  args: { fullWidth: true },
})
