// Bloques visuales de la página Fundamentos/Semánticos de Storybook.
// No tienen valores propios: leen tokens/tokens.json, siguen cada alias hasta
// su primitivo y pintan el resultado.
import type { CSSProperties, ReactNode } from 'react'
import { IconHeartbeat } from '@tabler/icons-react'
import { describe } from '../../scripts/token-classes.mjs'

type Json = { [key: string]: unknown }
type ColorValue = { colorSpace: 'oklch' | 'srgb'; components: number[]; alpha?: number; hex: string }
type DimensionValue = { value: number; unit: 'px' | 'rem' }
type Token = { $value: unknown; $description?: string }
type ShadowValue = { color: string; offsetX: string; offsetY: string; blur: string; spread: string }

const isToken = (node: unknown): node is Token =>
  typeof node === 'object' && node !== null && '$value' in node

/** Recorre un grupo y devuelve sus tokens con su nombre ($root es el propio grupo). */
function flatten(group: Json, prefix: string): [string, Token][] {
  const result: [string, Token][] = []
  for (const [key, node] of Object.entries(group)) {
    if (key.startsWith('$') && key !== '$root') continue
    const name = key === '$root' ? prefix : `${prefix}.${key}`
    if (isToken(node)) result.push([name, node])
    else result.push(...flatten(node as Json, name))
  }
  return result
}

/** Sigue un alias {ruta.del.token} y devuelve el token al que apunta. */
function follow(tokens: Json, alias: string): Token {
  const path = alias.replace(/^\{|\}$/g, '').split('.')
  let node: unknown = tokens
  for (const part of path) node = (node as Json)[part]
  if (!isToken(node)) throw new Error(`El alias ${alias} no apunta a un token`)
  return node
}

const short = (alias: string) => alias.replace(/^\{primitive\.|\}$/g, '')

function cssColor(color: ColorValue) {
  const alpha = color.alpha ?? 1
  if (color.colorSpace === 'oklch') {
    const [l, c, h] = color.components
    return `oklch(${l} ${c} ${h} / ${alpha})`
  }
  const [r, g, b] = color.components.map((value) => Math.round(value * 255))
  return `rgb(${r} ${g} ${b} / ${alpha})`
}

const cssDimension = (d: DimensionValue) => `${d.value}${d.unit}`
const px = (d: DimensionValue) => (d.unit === 'rem' ? `${d.value * 16}px` : `${d.value}px`)

// Contraste según WCAG, a partir de un color OKLCH
function luminance(color: ColorValue) {
  const [L, C, H] = color.components
  const a = C * Math.cos((H * Math.PI) / 180)
  const b = C * Math.sin((H * Math.PI) / 180)
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3
  const linear = [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ].map((v) => Math.min(Math.max(v, 0), 1))
  const [r, g, bl] = linear
  return 0.2126 * r + 0.7152 * g + 0.0722 * bl
}
function contrast(a: ColorValue, b: ColorValue) {
  const [x, y] = [luminance(a), luminance(b)]
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05)
}

const ui: CSSProperties = { fontFamily: 'ui-sans-serif, system-ui, sans-serif', color: '#1f2937' }
const code: CSSProperties = { fontFamily: 'ui-monospace, Menlo, monospace', fontSize: 12 }
const muted: CSSProperties = { ...ui, fontSize: 12, color: '#4b5563' }
const grid: CSSProperties = { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 16 }

/** Las clases de Tailwind de un token, con las mismas reglas que scripts/build-tokens.mjs. */
const classesOf = (level: 'semantic' | 'component', name: string) => describe([level, ...name.split('.')])?.classes ?? []

function TailwindClass({ classes }: { classes: string[] }) {
  return (
    <div style={{ ...code, fontSize: 11, color: '#00786f' }}>
      {classes.map((c) => (
        <span key={c} style={{ background: '#effefb', borderRadius: 4, padding: '0 4px', marginRight: 4 }}>
          .{c}
        </span>
      ))}
    </div>
  )
}

function Name({ name, alias }: { name: string; alias?: string }) {
  return (
    <div>
      <div style={{ ...code, fontWeight: 600 }}>{name}</div>
      {alias && <div style={{ ...muted, ...code, fontSize: 11 }}>→ {short(alias)}</div>}
      <TailwindClass classes={classesOf('semantic', name)} />
    </div>
  )
}

function Description({ children }: { children?: string }) {
  return children ? <p style={{ ...muted, margin: '4px 0 0' }}>{children}</p> : null
}

function Wrap({ children }: { children: ReactNode }) {
  return <div style={{ ...ui, marginBottom: 32 }}>{children}</div>
}

type Props = { tokens: Json }
const semantic = (tokens: Json) => tokens.semantic as Json
const colorGroup = (tokens: Json, element: string) => (semantic(tokens).color as Json)[element] as Json
const colorOf = (tokens: Json, alias: string) => follow(tokens, alias).$value as ColorValue
/** El valor de un token semántico de color por su nombre, por ejemplo background.brand */
function semanticColor(tokens: Json, name: string): ColorValue {
  const [element] = name.split('.')
  const found = flatten(colorGroup(tokens, element), element).find(([n]) => n === name)
  if (!found) throw new Error(`No existe color.${name}`)
  return colorOf(tokens, found[1].$value as string)
}

export function Backgrounds({ tokens }: Props) {
  return (
    <Wrap>
      <div style={grid}>
        {flatten(colorGroup(tokens, 'background'), 'color.background').map(([name, token]) => (
          <div key={name}>
            <div
              style={{
                height: 56,
                borderRadius: 8,
                background: cssColor(colorOf(tokens, token.$value as string)),
                border: '1px solid rgb(0 0 0 / 0.1)',
                marginBottom: 6,
              }}
            />
            <Name name={name} alias={token.$value as string} />
            <Description>{token.$description}</Description>
          </div>
        ))}
      </div>
    </Wrap>
  )
}

/** Sobre qué fondo se enseña un texto o un icono */
function pairedBackground(name: string) {
  const [, , role, modifier] = name.split('.')
  if (modifier === 'inverted') return role === 'neutral' ? 'background.neutral.inverted' : `background.${role}`
  return 'background.neutral'
}

export function Foregrounds({ tokens, element }: Props & { element: 'text' | 'icon' }) {
  return (
    <Wrap>
      <div style={grid}>
        {flatten(colorGroup(tokens, element), `color.${element}`).map(([name, token]) => {
          const fg = colorOf(tokens, token.$value as string)
          const bgName = pairedBackground(name)
          const bg = semanticColor(tokens, bgName)
          const ratio = contrast(fg, bg)
          const disabled = name.endsWith('.disabled')
          const minimum = element === 'text' ? 4.5 : 3
          return (
            <div key={name}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  padding: '14px 16px',
                  borderRadius: 8,
                  background: cssColor(bg),
                  color: cssColor(fg),
                  border: '1px solid rgb(0 0 0 / 0.1)',
                  marginBottom: 6,
                  fontSize: 16,
                }}
              >
                {element === 'icon' ? <IconHeartbeat size={24} aria-hidden="true" /> : null}
                <span>{element === 'text' ? 'Tu próxima cita es el martes' : 'Icono de ejemplo'}</span>
              </div>
              <Name name={name} alias={token.$value as string} />
              <div style={{ ...muted, ...code, fontSize: 11 }}>
                sobre color.{bgName} · {ratio.toFixed(2)}:1{' '}
                {disabled ? '(desactivado: no cuenta)' : ratio >= minimum ? `✅ (mínimo ${minimum}:1)` : `❌ (mínimo ${minimum}:1)`}
              </div>
              <Description>{token.$description}</Description>
            </div>
          )
        })}
      </div>
    </Wrap>
  )
}

export function Borders({ tokens }: Props) {
  const width = follow(tokens, (semantic(tokens)['border-width'] as Json & { default: Token }).default.$value as string)
    .$value as DimensionValue
  const focusWidth = follow(tokens, (semantic(tokens)['border-width'] as Json & { focus: Token }).focus.$value as string)
    .$value as DimensionValue
  const bg = semanticColor(tokens, 'background.neutral')
  return (
    <Wrap>
      <div style={grid}>
        {flatten(colorGroup(tokens, 'border'), 'color.border').map(([name, token]) => {
          const color = colorOf(tokens, token.$value as string)
          const isFocus = name.endsWith('.focus')
          return (
            <div key={name}>
              <div
                style={{
                  height: 56,
                  borderRadius: 8,
                  background: cssColor(bg),
                  marginBottom: 6,
                  ...(isFocus
                    ? { outline: `${cssDimension(focusWidth)} solid ${cssColor(color)}`, outlineOffset: 2, border: '1px solid #d1d5dc' }
                    : { border: `${cssDimension(width)} solid ${cssColor(color)}` }),
                }}
              />
              <Name name={name} alias={token.$value as string} />
              <div style={{ ...muted, ...code, fontSize: 11 }}>
                sobre color.background.neutral · {contrast(color, bg).toFixed(2)}:1
              </div>
              <Description>{token.$description}</Description>
            </div>
          )
        })}
      </div>
    </Wrap>
  )
}

export function Typography({ tokens }: Props) {
  const typography = semantic(tokens).typography as Json
  const family = ((tokens.primitive as Json)['font-family'] as Json & { sans: Token }).sans.$value as string[]
  return (
    <Wrap>
      {Object.entries(typography)
        .filter(([key]) => !key.startsWith('$'))
        .map(([name, style]) => {
          const s = style as Json & { $description: string; 'font-size': Token; 'line-height': Token; 'font-weight': Token }
          const size = follow(tokens, s['font-size'].$value as string).$value as DimensionValue
          const lineHeight = follow(tokens, s['line-height'].$value as string).$value as DimensionValue
          const weight = follow(tokens, s['font-weight'].$value as string).$value as number
          return (
            <div key={name} style={{ marginBottom: 24, borderBottom: '1px solid #e5e7eb', paddingBottom: 16 }}>
              <div
                style={{
                  fontFamily: family.join(', '),
                  fontSize: cssDimension(size),
                  lineHeight: cssDimension(lineHeight),
                  fontWeight: weight,
                  color: '#101828',
                }}
              >
                Tu revisión de la vista es el 15 de enero
              </div>
              <div style={{ ...code, fontWeight: 600, marginTop: 8 }}>typography.{name}</div>
              <TailwindClass classes={classesOf('semantic', `typography.${name}.font-size`)} />
              <div style={{ ...muted, ...code, fontSize: 11 }}>
                font-size → {short(s['font-size'].$value as string)} ({px(size)}) · line-height →{' '}
                {short(s['line-height'].$value as string)} ({px(lineHeight)}) · font-weight →{' '}
                {short(s['font-weight'].$value as string)}
              </div>
              <Description>{s.$description}</Description>
            </div>
          )
        })}
    </Wrap>
  )
}

function dimensionTokens(tokens: Json, group: string) {
  return flatten(semantic(tokens)[group] as Json, group).map(([name, token]) => ({
    name,
    alias: token.$value as string,
    value: follow(tokens, token.$value as string).$value as DimensionValue,
    description: token.$description,
  }))
}

export function Spaces({ tokens }: Props) {
  return (
    <Wrap>
      {dimensionTokens(tokens, 'space').map(({ name, alias, value, description }) => (
        <div key={name} style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 12 }}>
          <div style={{ width: 200, flexShrink: 0 }}>
            <Name name={name} alias={alias} />
          </div>
          <span style={{ ...muted, ...code, width: 56, flexShrink: 0 }}>{px(value)}</span>
          <div style={{ height: 16, width: cssDimension(value), background: '#0ad3c4', borderRadius: 2, flexShrink: 0 }} />
          <span style={muted}>{description}</span>
        </div>
      ))}
    </Wrap>
  )
}

export function Radii({ tokens }: Props) {
  return (
    <Wrap>
      <div style={grid}>
        {dimensionTokens(tokens, 'radius').map(({ name, alias, value, description }) => (
          <div key={name}>
            <div
              style={{ width: 120, height: 72, borderRadius: cssDimension(value), background: '#cefcf5', border: '2px solid #04b9ac', marginBottom: 6 }}
            />
            <Name name={name} alias={alias} />
            <Description>{description}</Description>
          </div>
        ))}
      </div>
    </Wrap>
  )
}

export function BorderWidths({ tokens }: Props) {
  return (
    <Wrap>
      <div style={grid}>
        {dimensionTokens(tokens, 'border-width').map(({ name, alias, value, description }) => (
          <div key={name}>
            <div style={{ width: 120, height: 72, borderRadius: 8, border: `${cssDimension(value)} solid #1f2937`, marginBottom: 6 }} />
            <Name name={name} alias={alias} />
            <div style={{ ...muted, ...code, fontSize: 11 }}>{px(value)}</div>
            <Description>{description}</Description>
          </div>
        ))}
      </div>
    </Wrap>
  )
}

export function Elevations({ tokens }: Props) {
  const elevation = semantic(tokens).elevation as Json
  return (
    <Wrap>
      <div style={{ ...grid, padding: '8px 0' }}>
        {flatten(elevation, 'elevation').map(([name, token]) => {
          const parts = token.$value as ShadowValue
          const d = (alias: string) => cssDimension(follow(tokens, alias).$value as DimensionValue)
          const shadow = `${d(parts.offsetX)} ${d(parts.offsetY)} ${d(parts.blur)} ${d(parts.spread)} ${cssColor(follow(tokens, parts.color).$value as ColorValue)}`
          return (
            <div key={name}>
              <div style={{ height: 88, borderRadius: 12, background: '#fff', boxShadow: shadow, marginBottom: 14 }} />
              <Name name={name} />
              <div style={{ ...muted, ...code, fontSize: 11, lineHeight: 1.5 }}>
                offsetY → {short(parts.offsetY)}
                <br />
                blur → {short(parts.blur)}
                <br />
                color → {short(parts.color)}
                <br />
                offsetX y spread → {short(parts.offsetX)}
              </div>
              <Description>{token.$description}</Description>
            </div>
          )
        })}
      </div>
    </Wrap>
  )
}

export function Sizes({ tokens }: Props) {
  return (
    <Wrap>
      {flatten(semantic(tokens).size as Json, 'size').map(([name, token]) => {
        const value = follow(tokens, token.$value as string).$value as DimensionValue
        return (
          <div key={name} style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 12 }}>
            <div style={{ width: 200, flexShrink: 0 }}>
              <Name name={name} alias={token.$value as string} />
            </div>
            <span style={{ ...muted, ...code, width: 56, flexShrink: 0 }}>{px(value)}</span>
            <div
              style={{ height: cssDimension(value), width: cssDimension(value), background: '#cefcf5', border: '1px solid #04b9ac', flexShrink: 0 }}
            />
            <span style={muted}>{token.$description}</span>
          </div>
        )
      })}
    </Wrap>
  )
}

export function OutlineOffsets({ tokens }: Props) {
  return (
    <Wrap>
      <div style={grid}>
        {dimensionTokens(tokens, 'outline-offset').map(({ name, alias, value, description }) => (
          <div key={name}>
            <div
              style={{
                width: 120,
                height: 40,
                borderRadius: 8,
                border: '1px solid #6a7282',
                outline: '2px solid #00786f',
                outlineOffset: cssDimension(value),
                margin: '4px 4px 10px',
              }}
            />
            <Name name={name} alias={alias} />
            <div style={{ ...muted, ...code, fontSize: 11 }}>{px(value)}</div>
            <Description>{description}</Description>
          </div>
        ))}
      </div>
    </Wrap>
  )
}

/** Como flatten, pero también guarda el $type que el token hereda de su grupo. */
function flattenTyped(group: Json, prefix: string, type?: string): [string, Token, string][] {
  const ownType = (group.$type as string | undefined) ?? type
  const result: [string, Token, string][] = []
  for (const [key, node] of Object.entries(group)) {
    if (key.startsWith('$') && key !== '$root') continue
    const name = key === '$root' ? prefix : `${prefix}.${key}`
    if (isToken(node)) result.push([name, node, ((node as Json).$type as string | undefined) ?? ownType ?? ''])
    else result.push(...flattenTyped(node as Json, name, ownType))
  }
  return result
}

/** Sigue los alias hasta el valor de verdad. */
function resolve(tokens: Json, value: unknown): unknown {
  if (typeof value === 'string' && value.startsWith('{')) return resolve(tokens, follow(tokens, value).$value)
  if (typeof value === 'object' && value !== null && !Array.isArray(value) && !('colorSpace' in value) && !('unit' in value)) {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, resolve(tokens, v)]))
  }
  return value
}

function Preview({ tokens, token, type }: { tokens: Json; token: Token; type: string }) {
  const value = resolve(tokens, token.$value)
  const box: CSSProperties = { width: 40, height: 24, borderRadius: 4, flexShrink: 0 }
  if (type === 'color')
    return <div style={{ ...box, background: cssColor(value as ColorValue), border: '1px solid rgb(0 0 0 / 0.15)' }} />
  if (type === 'dimension') return <span style={{ ...code, width: 40, flexShrink: 0 }}>{px(value as DimensionValue)}</span>
  if (type === 'fontWeight') return <span style={{ ...code, width: 40, flexShrink: 0, fontWeight: value as number }}>{String(value)}</span>
  if (type === 'shadow') {
    const s = value as Record<string, DimensionValue | ColorValue>
    const d = (k: string) => cssDimension(s[k] as DimensionValue)
    return <div style={{ ...box, background: '#fff', boxShadow: `${d('offsetX')} ${d('offsetY')} ${d('blur')} ${d('spread')} ${cssColor(s.color as ColorValue)}` }} />
  }
  return null
}

const short2 = (alias: string) => alias.replace(/^\{semantic\.|\}$/g, '').replace(/\.\$root$/, '')

export function ComponentTokens({ tokens, component }: Props & { component: string }) {
  const group = (tokens.component as Json)[component] as Json
  return (
    <Wrap>
      <p style={{ ...muted, fontSize: 14, marginTop: 0 }}>{group.$description as string}</p>
      <table style={{ borderCollapse: 'collapse', width: '100%', fontSize: 13 }}>
        <thead>
          <tr style={{ textAlign: 'left', borderBottom: '2px solid #e5e7eb' }}>
            <th style={{ padding: '6px 8px' }}>Valor</th>
            <th style={{ padding: '6px 8px' }}>Token de componente</th>
            <th style={{ padding: '6px 8px' }}>→ Semántico</th>
            <th style={{ padding: '6px 8px' }}>Clase de Tailwind</th>
            <th style={{ padding: '6px 8px' }}>Para qué sirve</th>
          </tr>
        </thead>
        <tbody>
          {flattenTyped(group, component).map(([name, token, type]) => (
            <tr key={name} style={{ borderBottom: '1px solid #f3f4f6', verticalAlign: 'middle' }}>
              <td style={{ padding: '6px 8px' }}>
                <Preview tokens={tokens} token={token} type={type} />
              </td>
              <td style={{ ...code, padding: '6px 8px', fontWeight: 600 }}>{name}</td>
              <td style={{ ...code, padding: '6px 8px', color: '#4b5563' }}>{short2(token.$value as string)}</td>
              <td style={{ padding: '6px 8px' }}>
                <TailwindClass classes={classesOf('component', name)} />
              </td>
              <td style={{ ...muted, padding: '6px 8px' }}>{token.$description}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Wrap>
  )
}

/** Enseña el anillo de foco doble sobre fondos distintos: el contorno de color y el anillo blanco. */
export function FocusRings({ tokens }: Props) {
  const halo = (semantic(tokens)['focus-ring'] as Json & { halo: Token }).halo
  const parts = halo.$value as ShadowValue
  const d = (alias: string) => cssDimension(follow(tokens, alias).$value as DimensionValue)
  const shadow = `${d(parts.offsetX)} ${d(parts.offsetY)} ${d(parts.blur)} ${d(parts.spread)} ${cssColor(follow(tokens, parts.color).$value as ColorValue)}`
  const ring = semanticColor(tokens, 'border.focus')
  const width = follow(tokens, (semantic(tokens)['border-width'] as Json & { focus: Token }).focus.$value as string).$value as DimensionValue
  const offset = follow(tokens, (semantic(tokens)['outline-offset'] as Json & { sm: Token }).sm.$value as string).$value as DimensionValue
  const backgrounds = ['background.neutral', 'background.brand', 'background.error', 'background.neutral.inverted']
  return (
    <Wrap>
      <div style={grid}>
        {backgrounds.map((bg) => {
          const color = semanticColor(tokens, bg)
          return (
            <div key={bg}>
              <div style={{ background: cssColor(color), borderRadius: 8, padding: 24, border: '1px solid rgb(0 0 0 / 0.1)', marginBottom: 6 }}>
                <div
                  style={{
                    height: 40,
                    borderRadius: 9999,
                    background: cssColor(color),
                    border: '1px solid rgb(255 255 255 / 0.4)',
                    outline: `${cssDimension(width)} solid ${cssColor(ring)}`,
                    outlineOffset: cssDimension(offset),
                    boxShadow: shadow,
                  }}
                />
              </div>
              <div style={{ ...muted, ...code, fontSize: 11 }}>
                sobre color.{bg} · color {contrast(ring, color).toFixed(2)}:1 · blanco{' '}
                {contrast({ colorSpace: 'oklch', components: [1, 0, 0], hex: '#ffffff' }, color).toFixed(2)}:1
              </div>
            </div>
          )
        })}
      </div>
      <div style={{ marginTop: 16 }}>
        <Name name="focus-ring.halo" />
        <div style={{ ...muted, ...code, fontSize: 11, lineHeight: 1.5 }}>
          spread → {short(parts.spread)} ({px(follow(tokens, parts.spread).$value as DimensionValue)}) · color → {short(parts.color)} · blur → {short(parts.blur)}
        </div>
        <Description>{halo.$description}</Description>
      </div>
    </Wrap>
  )
}
