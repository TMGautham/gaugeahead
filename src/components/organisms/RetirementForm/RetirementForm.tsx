import { NumberField } from '../../molecules/NumberField/NumberField'
import type { RetirementInputs } from '../../../utils/featureUtils'
import '../CalculatorForm.css'
import './RetirementForm.css'

export function RetirementForm({
  inputs,
  currencySymbol,
  onChange,
}: {
  inputs: RetirementInputs
  currencySymbol: string
  onChange: (field: keyof RetirementInputs, value: string) => void
}) {
  return (
    <section className="input-card retirement-form">
      <div className="card-heading">
        <span className="step-badge">01</span>
        <h2>Your plan</h2>
      </div>

      <div className="form-section">
        <h3>Timeline</h3>
        <div className="field-grid three">
          <NumberField label="Age today" value={inputs.currentAge} onChange={(value) => onChange('currentAge', value)} suffix="years" max={109} />
          <NumberField label="Retirement age" value={inputs.retirementAge} onChange={(value) => onChange('retirementAge', value)} suffix="years" max={110} />
          <NumberField label="Plan to age" value={inputs.lifeExpectancy} onChange={(value) => onChange('lifeExpectancy', value)} suffix="years" max={110} />
        </div>
      </div>

      <div className="form-section last">
        <h3>Monthly finances</h3>
        <div className="field-grid two">
          <NumberField label="Expenses today" value={inputs.monthlyExpenses} onChange={(value) => onChange('monthlyExpenses', value)} prefix={currencySymbol} step={1000} />
          <NumberField label="Saved so far" value={inputs.currentSavings} onChange={(value) => onChange('currentSavings', value)} prefix={currencySymbol} step={10000} />
          <NumberField label="Monthly saving" value={inputs.monthlyContribution} onChange={(value) => onChange('monthlyContribution', value)} prefix={currencySymbol} step={1000} />
        </div>
      </div>

      <details className="advanced-details">
        <summary>Advanced assumptions</summary>
        <div className="field-grid two">
          <NumberField label="Inflation" value={inputs.inflation} onChange={(value) => onChange('inflation', value)} suffix="% / year" step={0.1} max={100} />
          <NumberField label="Return before retirement" value={inputs.growthRate} onChange={(value) => onChange('growthRate', value)} suffix="% / year" step={0.1} max={100} />
          <NumberField label="Return in retirement" value={inputs.retirementRate} onChange={(value) => onChange('retirementRate', value)} suffix="% / year" step={0.1} max={100} />
        </div>
      </details>
    </section>
  )
}
