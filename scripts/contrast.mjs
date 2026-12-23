// Calcula el contraste de todas las parejas de colores de Faro.
// Lee las reglas de tokens/contrast-pairs.json, genera cada pareja (color de delante
// sobre fondo), calcula su contraste según WCAG y lo guarda en docs/contraste.md.
//
//   npm run contrast

import { readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { tokenName, walk } from './token-classes.mjs'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const tokens = JSON.parse(await readFile(path.join(root, 'tokens/tokens.json'), 'utf8'))
const config = JSON.parse(await readFile(path.join(root, 'tokens/contrast-pairs.json'), 'utf8'))

// ---------- Tokens semánticos de color, con su primitivo y su color final ----------
function follow(alias) {
  let node = tokens
  for (const part of alias.slice(1, -1).split('.')) node = node[part]
  return node
}
const colors = new Map()
for (const { path: p, token } of walk(tokens.semantic.color, ['semantic', 'color'])) {
  const primitive = follow(token.$value)
  colors.set(tokenName(p), { primitive: token.$value.slice('{primitive.'.length, -1), hex: primitive.$value.hex })
}

// ---------- Contraste según WCAG 2.2 ----------
function luminance(hex) {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
  const linear = (c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)
  return 0.2126 * linear(r) + 0.7152 * linear(g) + 0.0722 * linear(b)
}
export function contrast(a, b) {
  const [x, y] = [luminance(a), luminance(b)]
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05)
}

// ---------- Patrones: * es una parte del nombre y ** cualquier número de partes ----------
function matches(pattern, name) {
  const p = pattern.split('.')
  const n = name.split('.')
  const go = (i, j) => {
    if (i === p.length) return j === n.length
    if (p[i] === '**') return go(i + 1, j) || (j < n.length && go(i, j + 1))
    return j < n.length && (p[i] === '*' || p[i] === n[j]) && go(i + 1, j + 1)
  }
  return go(0, 0)
}
const select = ({ match, exclude = [] }) =>
  [...colors.keys()].filter((name) => matches(match, name) && !exclude.some((e) => matches(e, name)))

// ---------- Comprobaciones de las reglas ----------
const problems = []
for (const [group, { tokens: list }] of Object.entries(config.groups)) {
  for (const name of list) if (!colors.has(name)) problems.push(`El grupo ${group} tiene ${name}, que no existe en tokens.json.`)
}
const grouped = new Set(Object.values(config.groups).flatMap((g) => g.tokens))
const ignored = config.ignored.tokens
const backgrounds = [...colors.keys()].filter((name) => name.startsWith('color.background.'))
const ungrouped = backgrounds.filter((name) => !grouped.has(name) && !(name in ignored))

// ---------- Parejas ----------
const fmt = (n) => n.toFixed(2).replace('.', ',')
const results = config.rules.map((rule) => {
  const foregrounds = select(rule.foreground)
  const group = config.groups[rule.background]
  if (!group) problems.push(`La regla ${rule.id} usa el grupo ${rule.background}, que no existe.`)
  if (!foregrounds.length) problems.push(`La regla ${rule.id} no encuentra ningún token con ${rule.foreground.match}.`)
  const pairs = foregrounds.flatMap((fg) =>
    (group?.tokens ?? []).filter((bg) => colors.has(bg)).map((bg) => {
      const ratio = contrast(colors.get(fg).hex, colors.get(bg).hex)
      return { fg, bg, ratio, pass: ratio >= rule.min }
    }),
  )
  return { rule, pairs }
})
const all = results.flatMap((r) => r.pairs)
const failing = all.filter((p) => !p.pass)

// ---------- docs/contraste.md ----------
const KIND = { text: 'texto', ui: 'icono o borde' }
const cell = (name) => `\`${name.replace(/^color\./, '')}\` (${colors.get(name).primitive.replace(/^color\./, '')})`
let md = `<!-- Archivo generado por scripts/contrast.mjs a partir de tokens/contrast-pairs.json y tokens/tokens.json. No lo edites a mano: ejecuta npm run contrast. -->

# Contraste de los colores de Faro

Este informe comprueba la regla 1 de [accesibilidad](accesibilidad.md): el texto tiene que tener al menos **4,5:1** con su fondo, y los iconos y los bordes de los controles, al menos **3:1**.

Las parejas no se escriben una a una: salen de las reglas de [\`tokens/contrast-pairs.json\`](../tokens/contrast-pairs.json). Cada regla dice qué colores van delante (por su nombre) y sobre qué grupo de fondos. Al lado de cada token va, entre paréntesis, el primitivo al que apunta.

## Resumen

- **${all.length} parejas** en ${config.rules.length} reglas.
- **${all.length - failing.length} pasan** ✅ y **${failing.length} no pasan** ❌.
`
if (ungrouped.length) {
  md += `\n> ⚠️ **Fondos sin grupo:** ${ungrouped.map((n) => `\`${n}\``).join(', ')}. No se comprueba nada sobre ellos. Añádelos a un grupo de \`tokens/contrast-pairs.json\` o a \`ignored\` con el motivo.\n`
}
if (problems.length) md += `\n> ⚠️ **Problemas en las reglas:**\n${problems.map((p) => `> - ${p}`).join('\n')}\n`

md += `\n## Grupos de fondos\n\n| Grupo | Para qué | Fondos |\n| --- | --- | --- |\n`
for (const [group, { $description, tokens: list }] of Object.entries(config.groups)) {
  md += `| \`${group}\` | ${$description} | ${list.map((n) => `\`${n.replace(/^color\.background\./, '')}\``).join(', ')} |\n`
}
md += `\n**Fuera de los grupos a propósito:**\n\n${Object.entries(ignored).filter(([k]) => !k.startsWith('$')).map(([n, why]) => `- \`${n}\`: ${why}`).join('\n')}\n`

if (failing.length) {
  md += `\n## Las que no pasan\n\n| Regla | Delante | Fondo | Contraste | Mínimo |\n| --- | --- | --- | --- | --- |\n`
  for (const { rule, pairs } of results) {
    for (const p of pairs.filter((x) => !x.pass)) md += `| ${rule.id} | ${cell(p.fg)} | ${cell(p.bg)} | **${fmt(p.ratio)}:1** ❌ | ${fmt(rule.min)}:1 |\n`
  }
}

for (const { rule, pairs } of results) {
  const ok = pairs.filter((p) => p.pass).length
  md += `\n## Regla \`${rule.id}\`\n\n${rule.$description} Tipo: ${KIND[rule.kind]}, mínimo **${fmt(rule.min)}:1**. ${ok} de ${pairs.length} pasan.\n\n| Delante | Fondo | Contraste | |\n| --- | --- | --- | --- |\n`
  for (const p of pairs) md += `| ${cell(p.fg)} | ${cell(p.bg)} | ${fmt(p.ratio)}:1 | ${p.pass ? '✅' : '❌'} |\n`
}

await writeFile(path.join(root, 'docs/contraste.md'), md)
console.log(`${all.length} parejas: ${all.length - failing.length} pasan y ${failing.length} no pasan. Informe en docs/contraste.md.`)
for (const p of failing) console.log(`  ✗ ${p.fg} sobre ${p.bg}: ${fmt(p.ratio)}:1`)
if (ungrouped.length) console.log(`  ⚠ Fondos sin grupo: ${ungrouped.join(', ')}`)
if (problems.length) {
  console.error(problems.map((p) => `  ⚠ ${p}`).join('\n'))
  process.exit(1)
}
