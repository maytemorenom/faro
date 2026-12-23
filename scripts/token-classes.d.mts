// Tipos de scripts/token-classes.mjs, para poder usarlo desde TypeScript (Storybook).
export type TokenEntry = { path: string[]; token: { $value: unknown; $description?: string }; type?: string }
export const GROUPS: string[]
export function walk(node: object, path?: string[], type?: string): TokenEntry[]
export function clean(path: string[]): string[]
export function tokenName(path: string[]): string
export function cssVar(path: string[]): string
export function describe(path: string[]): {
  theme?: { namespace: string; name: string; suffix?: string }
  utility?: { name: string }
  classes: string[]
} | null
export const CUSTOM_UTILITIES: Record<string, { prefix: string; property: string }[]>
