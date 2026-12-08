import preview from '../../.storybook/preview'
import { IconAlertTriangle, IconCheck, IconClock } from '@tabler/icons-react'
import { Badge } from './Badge'

const icons = { Ninguno: undefined, IconCheck, IconClock, IconAlertTriangle }

const meta = preview.meta({
  title: 'Componentes/Badge',
  component: Badge,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
  argTypes: {
    icon: { options: Object.keys(icons), mapping: icons, control: 'select' },
  },
  args: { children: 'Etiqueta' },
})

export const Neutral = meta.story({ args: { variant: 'neutral' } })

export const Info = meta.story({
  args: { variant: 'info', icon: IconClock, children: 'Próxima' },
})

export const Success = meta.story({
  args: { variant: 'success', icon: IconCheck, children: 'Tomada' },
})

export const Warning = meta.story({
  args: { variant: 'warning', icon: IconAlertTriangle, children: 'Pendiente' },
})

export const Danger = meta.story({ args: { variant: 'danger', children: 'Caducada' } })

export const Tamaños = meta.story({
  render: (args) => (
    <div className="flex items-center gap-2">
      <Badge {...args} size="sm">Pequeña</Badge>
      <Badge {...args} size="md">Mediana</Badge>
    </div>
  ),
  args: { variant: 'success', icon: IconCheck },
})
