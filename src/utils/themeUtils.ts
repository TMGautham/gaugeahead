export const themeOptions = [
  { value: 'classic', label: 'Classic green' },
  { value: 'greek', label: 'Greek Mediterranean' },
  { value: 'kumbakonam', label: 'Kumbakonam temple' },
  { value: 'ubud', label: 'Bali Ubud' },
] as const

export type Theme = (typeof themeOptions)[number]['value']

export function isTheme(value: string): value is Theme {
  return themeOptions.some((theme) => theme.value === value)
}
