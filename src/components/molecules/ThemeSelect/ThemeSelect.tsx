import { isTheme, themeOptions, type Theme } from '../../../utils/themeUtils'
import './ThemeSelect.css'

export function ThemeSelect({
  value,
  onChange,
}: {
  value: Theme
  onChange: (value: Theme) => void
}) {
  return (
    <label className="theme-select">
      <span>Color theme</span>
      <select
        value={value}
        onChange={(event) => {
          if (isTheme(event.target.value)) onChange(event.target.value)
        }}
      >
        {themeOptions.map((theme) => (
          <option key={theme.value} value={theme.value}>
            {theme.label}
          </option>
        ))}
      </select>
    </label>
  )
}
