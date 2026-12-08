import preview from '../../.storybook/preview'
import { IconMail, IconSearch } from '@tabler/icons-react'
import { Input } from './Input'

const icons = { Ninguno: undefined, IconMail, IconSearch }

const meta = preview.meta({
  title: 'Componentes/Input',
  component: Input,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
  decorators: [
    (Story) => (
      <div className="w-80">
        <Story />
      </div>
    ),
  ],
  argTypes: {
    icon: { options: Object.keys(icons), mapping: icons, control: 'select' },
  },
  args: { label: 'Nombre', placeholder: 'Escribe tu nombre' },
})

export const Normal = meta.story({})

export const ConAyuda = meta.story({
  name: 'Con ayuda',
  args: {
    label: 'Correo',
    type: 'email',
    placeholder: 'nombre@correo.com',
    hint: 'Te avisaremos de tus citas aquí.',
  },
})

export const ConIcono = meta.story({
  name: 'Con icono',
  args: {
    label: 'Buscar',
    type: 'search',
    icon: IconSearch,
    placeholder: 'Medicamento, cita…',
  },
})

export const ConError = meta.story({
  name: 'Con error',
  args: {
    label: 'Dosis',
    defaultValue: 'abc',
    error: 'Escribe un número, por ejemplo 500.',
  },
})

export const Desactivado = meta.story({
  args: { label: 'Nombre', disabled: true, defaultValue: 'No se puede editar' },
})
