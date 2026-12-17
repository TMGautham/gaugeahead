import { useId } from 'react'
import { InfoTooltip } from '../../atoms/InfoTooltip/InfoTooltip'
import './NumberField.css'

type NumberFieldProps = {
  label: string
  value: string
  onChange: (value: string) => void
  suffix?: string
  prefix?: string
  min?: number
  max?: number
  step?: number
  tooltip?: string
  placeholder?: string
}

export function NumberField({
  label,
  value,
  onChange,
  suffix,
  prefix,
  min = 0,
  max,
  step = 1,
  tooltip,
  placeholder,
}: NumberFieldProps) {
  const inputId = useId()

  return (
    <div className="field">
      <div className="field-label">
        <label className="field-label-text" htmlFor={inputId}>{label}</label>
        {tooltip && <InfoTooltip label={label} content={tooltip} />}
      </div>
      <span className="input-wrap">
        {prefix && <span className="input-affix">{prefix}</span>}
        <input
          id={inputId}
          type="number"
          min={min}
          max={max}
          step={step}
          value={value}
          placeholder={placeholder}
          onChange={(event) => onChange(event.target.value)}
        />
        {suffix && <span className="input-affix">{suffix}</span>}
      </span>
    </div>
  )
}
