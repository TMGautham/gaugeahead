import { useEffect, useState } from 'react'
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
  const toValidNumber = (value: string) => {
    const parsed = Number(value)
    return value.trim() !== '' && Number.isFinite(parsed) && parsed >= 0 ? parsed : null
  }

  const currentAge = toValidNumber(inputs.currentAge)
  const retirementAge = toValidNumber(inputs.retirementAge)
  const lifeExpectancy = toValidNumber(inputs.lifeExpectancy)
  const timelineComplete =
    currentAge !== null &&
    retirementAge !== null &&
    lifeExpectancy !== null &&
    currentAge < retirementAge &&
    retirementAge < lifeExpectancy

  const monthlyFinancesComplete =
    timelineComplete &&
    toValidNumber(inputs.monthlyExpenses) !== null &&
    toValidNumber(inputs.currentSavings) !== null &&
    toValidNumber(inputs.monthlyContribution) !== null

  const [monthlyOpen, setMonthlyOpen] = useState(timelineComplete)
  const [advancedOpen, setAdvancedOpen] = useState(monthlyFinancesComplete)

  useEffect(() => {
    if (timelineComplete) setMonthlyOpen(true)
    else setMonthlyOpen(false)
  }, [timelineComplete])

  useEffect(() => {
    if (monthlyFinancesComplete) setAdvancedOpen(true)
    else setAdvancedOpen(false)
  }, [monthlyFinancesComplete])

  return (
    <section className="input-card retirement-form">
      <div className="card-heading">
        <span className="step-badge">01</span>
        <h2>Your plan</h2>
      </div>

      <div className="form-section">
        <h3>Timeline</h3>
        <div className="field-grid three">
          <NumberField label="Your age" value={inputs.currentAge} onChange={(value) => onChange('currentAge', value)} suffix="years" max={109} tooltip="How old are you?" />
          <NumberField label="Retirement age" value={inputs.retirementAge} onChange={(value) => onChange('retirementAge', value)} suffix="years" max={110} tooltip="The age at which you plan to retire." />
          <NumberField label="Plan to age" value={inputs.lifeExpectancy} onChange={(value) => onChange('lifeExpectancy', value)} suffix="years" max={110} tooltip="The age at which you expect your retirement fund to last." />
        </div>
      </div>

      <details
        className="advanced-details"
        open={monthlyOpen}
        onToggle={(event) => setMonthlyOpen(event.currentTarget.open)}
      >
        <summary>Monthly finances</summary>
        <div className="field-grid two">
          <NumberField label="Expenses today" value={inputs.monthlyExpenses} onChange={(value) => onChange('monthlyExpenses', value)} prefix={currencySymbol} step={1000} tooltip="The approximate amount you spend in a month currently." />
          <NumberField label="Saved so far" value={inputs.currentSavings} onChange={(value) => onChange('currentSavings', value)} prefix={currencySymbol} step={10000} tooltip="The amount you have saved for retirement so far." />
          <NumberField label="Monthly saving" value={inputs.monthlyContribution} onChange={(value) => onChange('monthlyContribution', value)} prefix={currencySymbol} step={1000} tooltip="The amount you can contribute monthly to your retirement fund currently." />
        </div>
      </details>

      <details
        className="advanced-details"
        open={advancedOpen}
        onToggle={(event) => setAdvancedOpen(event.currentTarget.open)}
      >
        <summary>Advanced assumptions</summary>
        <div className="field-grid two">
          <NumberField label="Inflation" value={inputs.inflation} onChange={(value) => onChange('inflation', value)} suffix="% / year" step={0.1} max={100} tooltip="The rate at which the cost of living increases over time. Usually 6% p.a." />
          <NumberField label="Return before retirement" value={inputs.growthRate} onChange={(value) => onChange('growthRate', value)} suffix="% / year" step={0.1} max={100} tooltip="The expected annual return on your investments before retirement." />
          <NumberField label="Return in retirement" value={inputs.retirementRate} onChange={(value) => onChange('retirementRate', value)} suffix="% / year" step={0.1} max={100} tooltip="The expected annual return on your investments during retirement." />
        </div>
      </details>
    </section>
  )
}
