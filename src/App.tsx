import { useSyncExternalStore, type ComponentType } from 'react'
import TailwindPage from './pages/Tailwind'

type Page = {
  /** Dirección de la página, por ejemplo 'antes' para #/antes */
  path: string
  /** Nombre en el menú */
  title: string
  Component: ComponentType
}

type ScreenModule = {
  default: ComponentType
  title?: string
}

// Busca solas todas las pantallas de src/screens/. Cada archivo es una página
// y su dirección es el nombre del archivo: src/screens/antes.tsx → #/antes
const screenModules = import.meta.glob<ScreenModule>('./screens/*.tsx', {
  eager: true,
})

const screens: Page[] = Object.entries(screenModules)
  .map(([file, module]) => {
    const path = file.replace('./screens/', '').replace('.tsx', '')
    return { path, title: module.title ?? path, Component: module.default }
  })
  .sort((a, b) => a.path.localeCompare(b.path))

const pages: Page[] = [
  { path: 'tailwind', title: 'Tailwind', Component: TailwindPage },
  ...screens,
]

// Lee la dirección actual (lo que va después de #/) y avisa cuando cambia
function subscribe(onChange: () => void) {
  window.addEventListener('hashchange', onChange)
  return () => window.removeEventListener('hashchange', onChange)
}

function getPath() {
  return window.location.hash.replace(/^#\/?/, '')
}

function Home() {
  return (
    <div className="mx-auto max-w-3xl p-8">
      <h1 className="text-4xl font-bold text-gray-900">Faro DS</h1>
      <p className="mt-2 text-gray-600">Elige una página:</p>
      <ul className="mt-6 space-y-2">
        {pages.map((page) => (
          <li key={page.path}>
            <a
              href={`#/${page.path}`}
              className="text-teal-700 underline underline-offset-4 hover:text-teal-800"
            >
              {page.title}
            </a>
            <span className="ml-2 text-sm text-gray-500">#/{page.path}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

function NotFound({ path }: { path: string }) {
  return (
    <div className="mx-auto max-w-3xl p-8">
      <h1 className="text-2xl font-semibold text-gray-900">No existe la página «{path}»</h1>
      <p className="mt-2 text-gray-600">
        <a href="#/" className="text-teal-700 underline underline-offset-4">
          Volver al índice
        </a>
      </p>
    </div>
  )
}

function App() {
  const path = useSyncExternalStore(subscribe, getPath)
  const current = pages.find((page) => page.path === path)

  return (
    <div className="flex h-dvh flex-col">
      <nav
        aria-label="Páginas"
        className="flex shrink-0 items-center gap-1 overflow-x-auto border-b border-gray-200 bg-white px-4 py-2"
      >
        <a href="#/" className="mr-4 font-semibold text-gray-900">
          Faro DS
        </a>
        {pages.map((page) => (
          <a
            key={page.path}
            href={`#/${page.path}`}
            aria-current={page.path === path ? 'page' : undefined}
            className={[
              'rounded-full px-3 py-1.5 text-sm font-medium whitespace-nowrap',
              page.path === path
                ? 'bg-teal-50 text-teal-700'
                : 'text-gray-700 hover:bg-gray-100',
            ].join(' ')}
          >
            {page.title}
          </a>
        ))}
      </nav>

      <main className="min-h-0 flex-1 overflow-y-auto">
        {path === '' ? (
          <Home />
        ) : current ? (
          <current.Component />
        ) : (
          <NotFound path={path} />
        )}
      </main>
    </div>
  )
}

export default App
