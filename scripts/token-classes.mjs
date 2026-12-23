// Reglas para nombrar las variables CSS y las clases de Tailwind de cada token.
// Las usan scripts/build-tokens.mjs (para generar los archivos) y la página
// Fundamentos/Semánticos de Storybook (para enseñar la clase de cada token).
// Así las dos partes dicen siempre lo mismo.

/** Grupos que puede tener un token semántico o de componente. */
export const GROUPS = ['color', 'typography', 'space', 'size', 'radius', 'border-width', 'outline-offset', 'focus-ring', 'elevation']

/** En los tokens de componente, estos grupos no salen en el nombre de la clase: ya lo dice la utilidad. */
const IMPLIED_BY_UTILITY = new Set(['color', 'typography', 'space', 'size'])

/** Recorre un nivel y devuelve cada token con su ruta y el $type que hereda de su grupo. */
export function walk(node, path = [], type = undefined) {
  const own = node.$type ?? type
  if ('$value' in node) return [{ path, token: node, type: own }]
  return Object.entries(node)
    .filter(([key]) => !key.startsWith('$') || key === '$root')
    .flatMap(([key, child]) => walk(child, [...path, key], own))
}

/** Ruta sin $root: semantic.color.background.neutral.$root → semantic.color.background.neutral */
export const clean = (path) => path.filter((part) => part !== '$root')

/** El nombre del token tal y como se escribe en tokens.json, sin el nivel. */
export const tokenName = (path) => clean(path).slice(1).join('.')

/** La variable CSS de tokens.css: una por token, con el nivel delante. */
export const cssVar = (path) => `--${clean(path).join('-')}`

/** Qué utilidad de Tailwind pinta cada elemento de color. */
const COLOR_UTILITIES = { background: ['bg'], text: ['text'], icon: ['text'], border: ['border'] }

/** Qué utilidad de Tailwind usa cada espacio o medida de un componente, según su nombre. */
const SPACE_UTILITIES = {
  'padding-x': 'px',
  'padding-y': 'py',
  padding: 'p',
  'padding-top': 'pt',
  'padding-start': 'ps',
  gap: 'gap',
  'icon-start': 'left',
}
const SIZE_UTILITIES = { height: 'h', icon: 'size' }

/**
 * Para un token semántico o de componente, devuelve:
 * - theme: la variable que va en el @theme de Tailwind ({ namespace, name, suffix }), o null;
 * - utility: si no cabe en el @theme, la clase propia que hay que crear ({ prefix, property });
 * - classes: las clases de Tailwind que se usan con él.
 * Devuelve null para los primitivos: no tienen clase.
 */
export function describe(path) {
  const parts = clean(path)
  const [level] = parts
  if (level === 'primitive') return null

  let base, group, rest
  if (level === 'semantic') {
    base = []
    group = parts[1]
    rest = parts.slice(2)
  } else {
    const groupIndex = parts.findIndex((part, i) => i > 1 && GROUPS.includes(part))
    base = parts.slice(1, groupIndex)
    group = parts[groupIndex]
    rest = parts.slice(groupIndex + 1)
  }
  const isComponent = level === 'component'
  // El nombre de la clase: el del token sin el nivel y, en los semánticos de color y
  // tipografía o en los de componente de color, tipografía, espacio y medida, sin el grupo.
  const keepGroup = isComponent ? !IMPLIED_BY_UTILITY.has(group) : !['color', 'typography'].includes(group)
  const join = (list) => list.join('-')

  switch (group) {
    case 'color': {
      const name = join([...base, ...rest])
      const element = rest[0]
      const utilities = rest.at(-1) === 'focus' || rest[1] === 'focus' ? ['outline'] : COLOR_UTILITIES[element]
      return { theme: { namespace: 'color', name }, classes: utilities.map((u) => `${u}-${name}`) }
    }
    case 'typography': {
      // Cada estilo de texto es una sola clase text-… que pone tamaño, interlineado y peso.
      const property = rest.at(-1)
      const name = join([...base, ...rest.slice(0, -1)])
      const suffix = { 'font-size': '', 'line-height': '--line-height', 'font-weight': '--font-weight' }[property]
      return { theme: { namespace: 'text', name, suffix }, classes: [`text-${name}`] }
    }
    case 'space':
    case 'size': {
      const name = join(keepGroup ? [...base, group, ...rest] : [...base, ...rest])
      let utilities
      if (!isComponent) utilities = group === 'space' ? ['p', 'gap'] : rest[0] === 'control' ? ['h'] : ['size']
      else if (group === 'space') utilities = [SPACE_UTILITIES[rest[0]]]
      else utilities = [SIZE_UTILITIES[rest[0]] ?? 'size']
      return { theme: { namespace: 'spacing', name }, classes: utilities.map((u) => `${u}-${name}`) }
    }
    case 'radius': {
      const name = join([...base, ...(keepGroup ? [group] : []), ...rest])
      return { theme: { namespace: 'radius', name }, classes: [`rounded-${name}`] }
    }
    case 'focus-ring':
    case 'elevation': {
      const name = join([...base, ...(keepGroup ? [group] : []), ...rest])
      return { theme: { namespace: 'shadow', name }, classes: [`shadow-${name}`] }
    }
    case 'border-width': {
      // Tailwind no guarda los grosores de borde en el @theme: se crean clases propias.
      const name = join([...base, ...rest])
      const prefix = rest.includes('focus') ? 'outline-width' : base.includes('footer') ? 'border-t-width' : 'border-width'
      return { utility: { name }, classes: [`${prefix}-${name}`] }
    }
    case 'outline-offset': {
      const name = join([...base, ...rest])
      return { utility: { name }, classes: [`outline-offset-${name}`] }
    }
    default:
      throw new Error(`Grupo desconocido en ${parts.join('.')}`)
  }
}

/** Las clases propias, para los grupos que Tailwind no guarda en el @theme. */
export const CUSTOM_UTILITIES = {
  'border-width': [
    { prefix: 'border-width', property: 'border-width' },
    { prefix: 'border-t-width', property: 'border-top-width' },
    { prefix: 'outline-width', property: 'outline-width' },
  ],
  'outline-offset': [{ prefix: 'outline-offset', property: 'outline-offset' }],
}
