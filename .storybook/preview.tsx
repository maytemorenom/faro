import { definePreview } from '@storybook/react-vite'
import addonDocs from '@storybook/addon-docs'

// Carga Tailwind para que los componentes se vean igual que en la app
import '../src/index.css'

export default definePreview({
  addons: [addonDocs()],
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    options: {
      storySort: {
        order: ['Status', 'Fundamentos', 'Componentes'],
      },
    },
  },
})
