// Bloques visuales de la página Fundamentos/Primitivos de Storybook.
// No tienen valores propios: pintan lo que reciben de tokens/tokens.json.
import type { CSSProperties, ReactNode } from 'react'

type ColorValue = {
  colorSpace: 'oklch' | 'srgb'
  components: number[]
  alpha?: number
  hex: string
}
type DimensionValue = { value: number; unit: 'px' | 'rem' }
type Token<T> = { $value: T; $description?: string }
type Group<T> = { $type?: string; $description?: string } & {
  [key: string]: Token<T> | string | undefined
}

const isNumeric = (key: string) => /^\d+$/.test(key)

/**
 * Las entradas de un grupo, sin las claves que empiezan por $.
 * Las claves numéricas se ordenan por su número (050 va entre 0 y 100), porque
 * el navegador pone primero las que parecen números enteros y 050 acabaría al final.
 */
function entries<T>(group: Group<T>): [string, Token<T>][] {
  const all = Object.entries(group).filter(
    (entry): entry is [string, Token<T>] => !entry[0].startsWith('$'),
  )
  const numeric = all.filter(([key]) => isNumeric(key)).sort(([a], [b]) => Number(a) - Number(b))
  return [...numeric, ...all.filter(([key]) => !isNumeric(key))]
}

function cssColor(color: ColorValue) {
  const alpha = color.alpha ?? 1
  if (color.colorSpace === 'oklch') {
    const [l, c, h] = color.components
    return `oklch(${l} ${c} ${h} / ${alpha})`
  }
  const [r, g, b] = color.components.map((value) => Math.round(value * 255))
  return `rgb(${r} ${g} ${b} / ${alpha})`
}

function cssDimension(dimension: DimensionValue) {
  return `${dimension.value}${dimension.unit}`
}

/** Medida en rem con su equivalencia en px, por ejemplo «1rem (16px)» */
function label(dimension: DimensionValue) {
  if (dimension.unit === 'rem') return `${dimension.value}rem (${dimension.value * 16}px)`
  return `${dimension.value}px`
}

const text: CSSProperties = { fontFamily: 'ui-sans-serif, system-ui, sans-serif', color: '#1f2937' }
const muted: CSSProperties = { ...text, fontSize: 12, color: '#4b5563' }
const code: CSSProperties = { fontFamily: 'ui-monospace, Menlo, monospace', fontSize: 12 }
const row: CSSProperties = { display: 'flex', alignItems: 'center', gap: 16, marginBottom: 8 }
const nameCell: CSSProperties = { ...code, width: 72, flexShrink: 0, fontWeight: 600 }
const valueCell: CSSProperties = { ...muted, ...code, width: 140, flexShrink: 0 }

function Description({ children }: { children?: string }) {
  if (!children) return null
  return <p style={{ ...muted, fontSize: 14, margin: '0 0 16px' }}>{children}</p>
}

function Section({ children }: { children: ReactNode }) {
  return <div style={{ ...text, marginBottom: 32 }}>{children}</div>
}

export function ColorScales({ group }: { group: Record<string, Group<ColorValue> | string> }) {
  const scales = Object.entries(group).filter(
    (entry): entry is [string, Group<ColorValue>] => !entry[0].startsWith('$'),
  )
  return (
    <Section>
      <Description>{group.$description as string}</Description>
      {scales.map(([name, scale]) => (
        <div key={name} style={{ marginBottom: 24 }}>
          <h4 style={{ ...code, fontSize: 14, margin: '0 0 4px' }}>color.{name}</h4>
          <Description>{scale.$description}</Description>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(11, minmax(0, 1fr))', gap: 6 }}>
            {('$value' in scale
              ? // Un color suelto, sin escala, como color.white
                [['—', scale as unknown as { $value: ColorValue }] as const]
              : entries(scale)
            ).map(([step, token]) => (
              <div key={step}>
                <div
                  style={{
                    height: 48,
                    borderRadius: 6,
                    background: cssColor(token.$value),
                    border: '1px solid rgb(0 0 0 / 0.08)',
                  }}
                />
                <div style={{ ...code, fontWeight: 600, marginTop: 4 }}>{step}</div>
                <div style={{ ...muted, ...code, fontSize: 10 }}>{token.$value.hex}</div>
                <div style={{ ...muted, ...code, fontSize: 10, lineHeight: 1.3 }}>
                  oklch({token.$value.components.join(' ')})
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </Section>
  )
}

export function SpacingScale({ group }: { group: Group<DimensionValue> }) {
  return (
    <Section>
      <Description>{group.$description}</Description>
      {entries(group).map(([name, token]) => (
        <div key={name} style={row}>
          <span style={nameCell}>{name}</span>
          <span style={valueCell}>{label(token.$value)}</span>
          <div style={{ height: 16, width: cssDimension(token.$value), background: '#0ad3c4', borderRadius: 2 }} />
        </div>
      ))}
    </Section>
  )
}

export function RadiusScale({ group }: { group: Group<DimensionValue> }) {
  return (
    <Section>
      <Description>{group.$description}</Description>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 24 }}>
        {entries(group).map(([name, token]) => (
          <div key={name} style={{ textAlign: 'center' }}>
            <div
              style={{
                width: 72,
                height: 72,
                borderRadius: cssDimension(token.$value),
                background: '#cefcf5',
                border: '2px solid #04b9ac',
              }}
            />
            <div style={{ ...code, fontWeight: 600, marginTop: 6 }}>{name}</div>
            <div style={muted}>{label(token.$value)}</div>
          </div>
        ))}
      </div>
    </Section>
  )
}

export function BorderWidths({ group }: { group: Group<DimensionValue> }) {
  return (
    <Section>
      <Description>{group.$description}</Description>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 24 }}>
        {entries(group).map(([name, token]) => (
          <div key={name} style={{ textAlign: 'center' }}>
            <div
              style={{
                width: 72,
                height: 72,
                borderRadius: 8,
                background: '#fff',
                borderStyle: 'solid',
                borderColor: '#1f2937',
                borderWidth: cssDimension(token.$value),
                boxShadow: token.$value.value === 0 ? 'inset 0 0 0 1px #d1d5dc' : undefined,
              }}
            />
            <div style={{ ...code, fontWeight: 600, marginTop: 6 }}>{name}</div>
            <div style={muted}>{label(token.$value)}</div>
          </div>
        ))}
      </div>
    </Section>
  )
}

export function FontFamilies({ group }: { group: Group<string[]> }) {
  return (
    <Section>
      {entries(group).map(([name, token]) => (
        <div key={name} style={{ marginBottom: 16 }}>
          <div style={{ ...code, fontWeight: 600 }}>{name}</div>
          <div style={{ fontFamily: token.$value.join(', '), fontSize: 24, margin: '4px 0' }}>
            Faro cuida de tu salud · 0123456789
          </div>
          <div style={{ ...muted, ...code }}>{token.$value.join(', ')}</div>
          <Description>{token.$description}</Description>
        </div>
      ))}
    </Section>
  )
}

export function FontSizes({ group }: { group: Group<DimensionValue> }) {
  return (
    <Section>
      <Description>{group.$description}</Description>
      {entries(group).map(([name, token]) => (
        <div key={name} style={{ ...row, alignItems: 'baseline' }}>
          <span style={nameCell}>{name}</span>
          <span style={valueCell}>{label(token.$value)}</span>
          <span style={{ fontSize: cssDimension(token.$value), lineHeight: 1.2, whiteSpace: 'nowrap' }}>
            Faro cuida de tu salud
          </span>
        </div>
      ))}
    </Section>
  )
}

export function FontWeights({ group }: { group: Group<number> }) {
  return (
    <Section>
      <Description>{group.$description}</Description>
      {entries(group).map(([name, token]) => (
        <div key={name} style={row}>
          <span style={nameCell}>{name}</span>
          <span style={{ fontSize: 20, fontWeight: token.$value }}>Faro cuida de tu salud</span>
        </div>
      ))}
    </Section>
  )
}

export function LineHeights({ group }: { group: Group<DimensionValue> }) {
  return (
    <Section>
      <Description>{group.$description}</Description>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 16 }}>
        {entries(group).map(([name, token]) => (
          <div key={name}>
            <div style={{ ...code, fontWeight: 600 }}>
              {name} <span style={{ ...muted, fontWeight: 400 }}>{label(token.$value)}</span>
            </div>
            <p
              style={{
                fontSize: 16,
                lineHeight: cssDimension(token.$value),
                margin: '4px 0 0',
                background: `repeating-linear-gradient(#f2fefc 0 ${cssDimension(token.$value)}, #cefcf5 ${cssDimension(token.$value)} calc(2 * ${cssDimension(token.$value)}))`,
              }}
            >
              Cada línea de este texto ocupa una franja de color del alto del interlineado.
            </p>
          </div>
        ))}
      </div>
    </Section>
  )
}

type ShadowGroup = {
  $description?: string
  offset: Group<DimensionValue>
  blur: Group<DimensionValue>
  color: Group<ColorValue>
}

function ShadowSample({ shadow, title, value }: { shadow: string; title: string; value: string }) {
  return (
    <div style={{ textAlign: 'center' }}>
      <div style={{ width: 96, height: 72, borderRadius: 8, background: '#fff', boxShadow: shadow }} />
      <div style={{ ...code, fontWeight: 600, marginTop: 10 }}>{title}</div>
      <div style={muted}>{value}</div>
    </div>
  )
}

export function ShadowPieces({ group }: { group: ShadowGroup }) {
  const [, middleBlur] = entries(group.blur)[2]
  const [, middleColor] = entries(group.color)[1]
  const [, middleOffset] = entries(group.offset)[2]
  const blur = cssDimension(middleBlur.$value)
  const color = cssColor(middleColor.$value)
  const offset = cssDimension(middleOffset.$value)
  const wrap: CSSProperties = { display: 'flex', flexWrap: 'wrap', gap: 32, padding: '8px 0 24px' }
  return (
    <Section>
      <Description>{group.$description}</Description>

      <h4 style={{ ...code, fontSize: 14 }}>shadow.offset</h4>
      <Description>{`${group.offset.$description} Muestras con desenfoque ${blur} y color ${color}.`}</Description>
      <div style={wrap}>
        {entries(group.offset).map(([name, token]) => (
          <ShadowSample
            key={name}
            title={name}
            value={label(token.$value)}
            shadow={`0 ${cssDimension(token.$value)} ${blur} ${color}`}
          />
        ))}
      </div>

      <h4 style={{ ...code, fontSize: 14 }}>shadow.blur</h4>
      <Description>{`${group.blur.$description} Muestras con desplazamiento ${offset} y color ${color}.`}</Description>
      <div style={wrap}>
        {entries(group.blur).map(([name, token]) => (
          <ShadowSample
            key={name}
            title={name}
            value={label(token.$value)}
            shadow={`0 ${offset} ${cssDimension(token.$value)} ${color}`}
          />
        ))}
      </div>

      <h4 style={{ ...code, fontSize: 14 }}>shadow.color</h4>
      <Description>{`${group.color.$description} Muestras con desplazamiento ${offset} y desenfoque ${blur}.`}</Description>
      <div style={wrap}>
        {entries(group.color).map(([name, token]) => (
          <ShadowSample
            key={name}
            title={name}
            value={`negro al ${Math.round((token.$value.alpha ?? 1) * 100)} %`}
            shadow={`0 ${offset} ${blur} ${cssColor(token.$value)}`}
          />
        ))}
      </div>
    </Section>
  )
}

export function Breakpoints({ group }: { group: Group<DimensionValue> }) {
  const all = entries(group)
  const widest = Math.max(...all.map(([, token]) => token.$value.value))
  return (
    <Section>
      <Description>{group.$description}</Description>
      {all.map(([name, token]) => (
        <div key={name} style={row}>
          <span style={nameCell}>{name}</span>
          <span style={valueCell}>{label(token.$value)}</span>
          <div
            style={{
              height: 16,
              width: (token.$value.value / widest) * 480,
              background: '#9af7eb',
              borderRight: '2px solid #00786f',
            }}
          />
        </div>
      ))}
      <p style={muted}>Las barras están a escala entre sí: la más larga es la pantalla más ancha.</p>
    </Section>
  )
}
