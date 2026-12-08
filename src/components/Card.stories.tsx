import preview from '../../.storybook/preview'
import { IconCheck, IconClock, IconDental, IconPill } from '@tabler/icons-react'
import { Badge } from './Badge'
import { Button } from './Button'
import { Card } from './Card'

const icons = { Ninguno: undefined, IconPill, IconDental }

const meta = preview.meta({
  title: 'Componentes/Card',
  component: Card,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
  decorators: [
    (Story) => (
      <div className="w-96">
        <Story />
      </div>
    ),
  ],
  argTypes: {
    icon: { options: Object.keys(icons), mapping: icons, control: 'select' },
    footer: { control: false },
  },
})

export const ConBorde = meta.story({
  name: 'Con borde (outlined)',
  args: {
    variant: 'outlined',
    title: 'Ibuprofeno 600 mg',
    description: '1 comprimido cada 8 horas',
    icon: IconPill,
    children: (
      <Badge variant="warning" size="sm" icon={IconClock}>
        Siguiente toma a las 16:00
      </Badge>
    ),
    footer: (
      <Button size="sm" icon={IconCheck}>
        Marcar como tomada
      </Button>
    ),
  },
})

export const ConSombra = meta.story({
  name: 'Con sombra (elevated)',
  args: {
    variant: 'elevated',
    title: 'Revisión dental',
    description: 'Martes 15 de diciembre, 10:30',
    icon: IconDental,
    children: 'Clínica Dental Centro, consulta 2.',
    footer: (
      <Button size="sm" variant="secondary">
        Ver cita
      </Button>
    ),
  },
})

export const SoloTexto = meta.story({
  name: 'Solo título y texto',
  args: {
    title: 'Notas de la consulta',
    children: 'Una tarjeta también puede tener solo título y contenido.',
  },
})

export const SinCabecera = meta.story({
  name: 'Sin cabecera',
  args: { children: 'Una tarjeta sin título, solo con contenido.' },
})
