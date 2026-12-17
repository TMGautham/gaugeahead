import { currencyOptions, type Currency } from '../../../utils/featureUtils'
import './CurrencySelect.css'

export function CurrencySelect({
  value,
  onChange,
}: {
  value: Currency
  onChange: (value: Currency) => void
}) {
  return (
    <label className="currency-select">
      <span className="sr-only">Currency</span>
      <select value={value} onChange={(event) => onChange(event.target.value as Currency)}>
        {currencyOptions.map((option) => (
          <option key={option.code} value={option.code}>
            {option.symbol} {option.label}
          </option>
        ))}
      </select>
    </label>
  )
}
