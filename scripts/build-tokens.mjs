// Genera, a partir de tokens/tokens.json:
// - src/styles/tokens.css: una variable CSS por token;
// - src/styles/theme.css: el @theme de Tailwind con las clases de los semánticos y los de componente;
// - docs/tokens.md: la tabla token → clase de Tailwind.
//
//   npm run tokens            escribe los tres archivos
//   npm run tokens -- --check solo comprueba que están al día, sin escribir nada
//
// También comprueba que ninguna clase se llama igual que una de Tailwind y que todas funcionan.

import { readFile, writeFile, mkdir } from 'node:fs/promises'
import { createRequire } from 'node:module'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { compile } from 'tailwindcss'
import { CUSTOM_UTILITIES, clean, cssVar, describe, tokenName, walk } from './token-classes.mjs'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const check = process.argv.includes('--check')
const tokens = JSON.parse(await readFile(path.join(root, 'tokens/tokens.json'), 'utf8'))

const HEADER = 'Archivo generado por scripts/build-tokens.mjs a partir de tokens/tokens.json. No lo edites a mano: cambia tokens.json y ejecuta npm run tokens.'
const LEVELS = ['primitive', 'semantic', 'component']
const entries = LEVELS.flatMap((level) => walk(tokens[level], [level]))
const errors = []

// ---------- Valores CSS ----------
const aliasVar = (alias) => `var(${cssVar(alias.slice(1, -1).split('.'))})`
const isAlias = (value) => typeof value === 'string' && /^\{.+\}$/.test(value)
const number = (n) => String(Number(n.toFixed(4)))

function cssValue(value, type) {
  if (isAlias(value)) return aliasVar(value)
  switch (type) {
    case 'color': {
      const alpha = value.alpha ?? 1
      const tail = alpha === 1 ? '' : ` / ${number(alpha)}`
      if (value.colorSpace === 'oklch') return `oklch(${value.components.map(number).join(' ')}${tail})`
      return `rgb(${value.components.map((c) => Math.round(c * 255)).join(' ')}${tail})`
    }
    case 'dimension':
      return `${number(value.value)}${value.unit}`
    case 'fontFamily':
      return value.map((name) => (/^[a-z-]+$/.test(name) ? name : `"${name}"`)).join(', ')
    case 'fontWeight':
      return String(value)
    case 'shadow':
      return ['offsetX', 'offsetY', 'blur', 'spread', 'color'].map((part) => cssValue(value[part], 'part')).join(' ')
    default:
      throw new Error(`No sé escribir un valor de tipo ${type}`)
  }
}

// Comprobación: cada alias apunta a un token que existe en el nivel de justo debajo
const byName = new Map(entries.map((e) => [clean(e.path).join('.'), e]))
for (const { path: p, token } of entries) {
  const level = p[0]
  const values = typeof token.$value === 'object' && token.$value !== null && !Array.isArray(token.$value) && !('colorSpace' in token.$value) && !('unit' in token.$value)
    ? Object.values(token.$value) : [token.$value]
  for (const value of values) {
    if (!isAlias(value)) {
      if (level !== 'primitive') errors.push(`${clean(p).join('.')} no es un alias`)
      continue
    }
    const target = clean(value.slice(1, -1).split('.')).join('.')
    const below = { semantic: 'primitive', component: 'semantic' }[level]
    if (!byName.has(target)) errors.push(`${clean(p).join('.')} apunta a ${target}, que no existe`)
    else if (!target.startsWith(`${below}.`)) errors.push(`${clean(p).join('.')} no apunta al nivel de justo debajo`)
  }
}

// ---------- tokens.css ----------
const LEVEL_TITLES = { primitive: 'Primitivos: los valores de verdad', semantic: 'Semánticos: para qué sirve cada valor', component: 'De componente: qué usa cada parte de un componente' }
let tokensCss = `/* ${HEADER} */\n\n:root {\n`
for (const level of LEVELS) {
  tokensCss += `  /* ${LEVEL_TITLES[level]} */\n`
  for (const { path: p, token, type } of entries.filter((e) => e.path[0] === level)) {
    tokensCss += `  ${cssVar(p)}: ${cssValue(token.$value, type)};\n`
  }
  if (level !== 'component') tokensCss += '\n'
}
tokensCss += '}\n'

// ---------- theme.css ----------
const described = entries.filter((e) => e.path[0] !== 'primitive').map((e) => ({ ...e, info: describe(e.path) }))
let themeCss = `/* ${HEADER} */\n\n/*\n * Convierte los tokens semánticos y de componente en clases de Tailwind.\n * Cada clase es la utilidad de Tailwind más el nombre del token: bg-background-brand, p-space-md…\n * Solo añade nombres nuevos: las escalas de Tailwind (bg-blue-600, p-4…) no cambian.\n */\n\n@theme inline {\n`
const themeVars = new Map()
for (const { path: p, info } of described) {
  if (!info.theme) continue
  const name = `--${info.theme.namespace}-${info.theme.name}${info.theme.suffix ?? ''}`
  if (themeVars.has(name)) errors.push(`Dos tokens dan la misma variable ${name}: ${themeVars.get(name)} y ${tokenName(p)}`)
  themeVars.set(name, tokenName(p))
  themeCss += `  ${name}: var(${cssVar(p)});\n`
}
themeCss += '}\n'
const utilities = []
for (const { path: p, info } of described) {
  if (!info.utility) continue
  const group = clean(p).find((part) => part in CUSTOM_UTILITIES)
  for (const { prefix, property } of CUSTOM_UTILITIES[group]) {
    const className = `${prefix}-${info.utility.name}`
    utilities.push(className)
    themeCss += `\n@utility ${className} {\n  ${property}: var(${cssVar(p)});\n}\n`
  }
}

// ---------- docs/tokens.md ----------
const GROUP_TITLES = { color: 'Color', typography: 'Tipografía', space: 'Espacio', size: 'Tamaño', radius: 'Radio', 'border-width': 'Grosor de borde', 'outline-offset': 'Separación del foco', 'focus-ring': 'Anillo de foco', elevation: 'Elevación' }
let docs = `<!-- ${HEADER} -->\n\n# Tokens y clases de Tailwind\n\nCada token semántico y de componente tiene una clase de Tailwind. La clase es **la utilidad de Tailwind** (\`bg-\`, \`text-\`, \`p-\`, \`rounded-\`…) **más el nombre del token**. Los primitivos no tienen clase: solo los usan los semánticos.\n\nLos estilos de texto son una sola clase \`text-…\` que pone a la vez el tamaño, el interlineado y el peso.\n\nTodos los tokens tienen además su variable CSS en \`src/styles/tokens.css\`.\n`
const docsRows = new Map()
for (const { path: p, info } of described) {
  const parts = clean(p)
  const level = parts[0]
  let section
  if (level === 'semantic') section = `Semánticos · ${GROUP_TITLES[parts[1]]}`
  else section = `De componente · ${parts[1][0].toUpperCase()}${parts[1].slice(1)}`
  // En tipografía, una fila por estilo (no por cada propiedad)
  const isTypography = parts.includes('typography')
  const key = isTypography ? parts.slice(0, -1).join('.') : parts.join('.')
  if (!docsRows.has(section)) docsRows.set(section, new Map())
  const rows = docsRows.get(section)
  if (rows.has(key)) continue
  const name = isTypography ? key.split('.').slice(1).join('.') : tokenName(p)
  const variable = isTypography ? `${cssVar(p).replace(/-font-size$|-line-height$|-font-weight$/, '')}-*` : cssVar(p)
  rows.set(key, `| \`${name}\` | ${info.classes.map((c) => `\`${c}\``).join(', ')} | \`${variable}\` |`)
}
for (const [section, rows] of docsRows) {
  docs += `\n## ${section}\n\n| Token | Clase de Tailwind | Variable CSS |\n| --- | --- | --- |\n${[...rows.values()].join('\n')}\n`
}

// ---------- Comprobaciones con Tailwind ----------
const require = createRequire(import.meta.url)
const tailwindDir = path.dirname(require.resolve('tailwindcss/package.json'))
async function loadStylesheet(id, base) {
  const file = id === 'tailwindcss' ? path.join(tailwindDir, 'index.css') : id.startsWith('tailwindcss/') ? path.join(tailwindDir, `${id.slice('tailwindcss/'.length)}.css`) : path.resolve(base, id)
  return { path: file, base: path.dirname(file), content: await readFile(file, 'utf8') }
}
const classOwner = new Map()
for (const { path: p, info } of described) {
  const owner = clean(p).includes('typography') ? tokenName(p).replace(/\.[^.]+$/, '') : tokenName(p)
  for (const cls of info.classes) {
    if (classOwner.has(cls) && classOwner.get(cls) !== owner) errors.push(`Dos tokens dan la misma clase ${cls}: ${classOwner.get(cls)} y ${owner}`)
    classOwner.set(cls, owner)
  }
}
const classes = [...new Set(described.flatMap((e) => e.info.classes).concat(utilities))]
const hasRule = (css, cls) => new RegExp(`\\.${cls.replace(/[/.]/g, '\\$&')}(?![\\w-])`).test(css)

// 1. Ninguna clase existe ya en Tailwind
const plain = await compile('@import "tailwindcss";', { base: root, loadStylesheet })
const plainCss = plain.build(classes)
for (const cls of classes) if (hasRule(plainCss, cls)) errors.push(`La clase ${cls} ya existe en Tailwind`)

// 2. Con nuestro tema, todas las clases funcionan
const withTheme = await compile(`@import "tailwindcss";\n${themeCss}`, { base: root, loadStylesheet })
const themedCss = withTheme.build(classes)
for (const cls of classes) if (!hasRule(themedCss, cls)) errors.push(`La clase ${cls} no genera nada en Tailwind`)

if (errors.length) {
  console.error(`✗ Hay ${errors.length} problemas en los tokens:\n${errors.map((e) => `  - ${e}`).join('\n')}`)
  process.exit(1)
}

// ---------- Escribir o comprobar ----------
const outputs = [
  ['src/styles/tokens.css', tokensCss],
  ['src/styles/theme.css', themeCss],
  ['docs/tokens.md', docs],
]
const outdated = []
for (const [file, content] of outputs) {
  const full = path.join(root, file)
  const current = await readFile(full, 'utf8').catch(() => null)
  if (current === content) continue
  if (check) outdated.push(file)
  else {
    await mkdir(path.dirname(full), { recursive: true })
    await writeFile(full, content)
    console.log(`  escrito ${file}`)
  }
}
if (check && outdated.length) {
  console.error(`✗ Estos archivos no están al día con tokens/tokens.json:\n${outdated.map((f) => `  - ${f}`).join('\n')}\nEjecuta npm run tokens para generarlos.`)
  process.exit(1)
}
console.log(`✓ ${entries.length} tokens, ${classes.length} clases de Tailwind${check ? ': los archivos generados están al día' : ''}.`)
