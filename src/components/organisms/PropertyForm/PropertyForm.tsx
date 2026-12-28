import { useEffect, useRef, useState } from 'react'
import { Icon } from '../../atoms/Icon/Icon'
import { NumberField } from '../../molecules/NumberField/NumberField'
import type { PropertyInputs } from '../../../utils/featureUtils'
import '../CalculatorForm.css'
import './PropertyForm.css'

export function PropertyForm({
  inputs,
  currencySymbol,
  onChange,
  onCalculateEmi,
  emiError,
}: {
  inputs: PropertyInputs
  currencySymbol: string
  onChange: (field: keyof PropertyInputs, value: string) => void
  onCalculateEmi: () => void
  emiError: string | null
}) {
  const [incomeOpen, setIncomeOpen] = useState(false)
  const [saleOpen, setSaleOpen] = useState(false)
  const [assumptionsOpen, setAssumptionsOpen] = useState(false)

  const getValidNumber = (value: string) => {
    const parsed = Number(value)
    return value.trim() !== '' && Number.isFinite(parsed) && parsed >= 0
      ? parsed
      : null
  }

  const purchasePrice = getValidNumber(inputs.purchasePrice)
  const downPayment = getValidNumber(inputs.downPayment)
  const loanRate = getValidNumber(inputs.loanRate)
  const loanTerm = getValidNumber(inputs.loanTerm)
  const monthlyPayment = getValidNumber(inputs.monthlyPayment)
  const propertyDetailsComplete =
    purchasePrice !== null &&
    purchasePrice > 0 &&
    downPayment !== null &&
    downPayment < purchasePrice &&
    loanRate !== null &&
    loanRate <= 100 &&
    loanTerm !== null &&
    loanTerm > 0 &&
    loanTerm <= 50 &&
    monthlyPayment !== null &&
    monthlyPayment > 0

  const previousPropertyDetailsComplete = useRef(propertyDetailsComplete)

  useEffect(() => {
    if (!previousPropertyDetailsComplete.current && propertyDetailsComplete) {
      setIncomeOpen(true)
    }
    previousPropertyDetailsComplete.current = propertyDetailsComplete
  }, [propertyDetailsComplete])

  const handleChange = (field: keyof PropertyInputs, value: string) => {
    const updatedInputs = { ...inputs, [field]: value }
    const monthlyRent = getValidNumber(updatedInputs.monthlyRent)
    const holdingPeriod = getValidNumber(updatedInputs.holdingPeriod)
    const saleValue = getValidNumber(updatedInputs.saleValue)
    const saleDetailsComplete =
      holdingPeriod !== null &&
      holdingPeriod > 0 &&
      holdingPeriod <= 50 &&
      saleValue !== null &&
      saleValue > 0

    if (field === 'monthlyRent' && monthlyRent !== null) {
      setSaleOpen(true)
    }

    if (
      (field === 'holdingPeriod' || field === 'saleValue') &&
      propertyDetailsComplete &&
      monthlyRent !== null &&
      saleDetailsComplete
    ) {
      setAssumptionsOpen(true)
    }

    onChange(field, value)
  }

  return (
    <section className="input-card property-form">
      <div className="card-heading">
        <span className="step-badge property-step">01</span>
        <h2>Investment details</h2>
      </div>

      <div className="form-section">
        <h3>Property &amp; loan</h3>
        <div className="field-grid two">
          <NumberField label="Purchase price" value={inputs.purchasePrice} onChange={(value) => handleChange('purchasePrice', value)} prefix={currencySymbol} step={100000} tooltip="The agreed price of the property, before buying fees." />
          <NumberField label="Down payment" value={inputs.downPayment} onChange={(value) => handleChange('downPayment', value)} prefix={currencySymbol} step={100000} tooltip="The cash you pay upfront. The remaining purchase price is financed by the loan." />
          <NumberField label="Loan rate" value={inputs.loanRate} onChange={(value) => handleChange('loanRate', value)} suffix="% / year" step={0.1} max={100} tooltip="The annual interest rate charged on the home loan." />
          <NumberField label="Loan term" value={inputs.loanTerm} onChange={(value) => handleChange('loanTerm', value)} suffix="years" max={50} tooltip="The scheduled time to repay the loan." />
          <div className="emi-entry">
            <NumberField label="Monthly loan payment" value={inputs.monthlyPayment} onChange={(value) => handleChange('monthlyPayment', value)} prefix={currencySymbol} step={0.01} placeholder="Not sure? Click on Calculate EMI below" tooltip="The amount you expect to pay the lender each month, including principal and interest." />
            <button type="button" className="calculate-emi" onClick={onCalculateEmi}>
              <Icon name="spark" size={14} />
              Calculate EMI
            </button>
            {emiError && <p className="emi-error" role="alert">{emiError}</p>}
          </div>
        </div>
      </div>

      <details
        className="advanced-details"
        open={incomeOpen}
        onToggle={(event) => setIncomeOpen(event.currentTarget.open)}
      >
        <summary>Income</summary>
        <div className="field-grid two">
          <NumberField label="Monthly rent" value={inputs.monthlyRent} onChange={(value) => handleChange('monthlyRent', value)} prefix={currencySymbol} step={1000} tooltip="The rent you expect to collect each month, before costs." />
        </div>
      </details>

      <details
        className="advanced-details"
        open={saleOpen}
        onToggle={(event) => setSaleOpen(event.currentTarget.open)}
      >
        <summary>Sale</summary>
        <div className="field-grid two">
          <NumberField label="Holding period" value={inputs.holdingPeriod} onChange={(value) => handleChange('holdingPeriod', value)} suffix="years" max={50} tooltip="How long you plan to own the property before selling." />
          <NumberField label="Estimated sale value" value={inputs.saleValue} onChange={(value) => handleChange('saleValue', value)} prefix={currencySymbol} step={100000} tooltip="Your estimate of the property's selling price at the end of the holding period, before selling costs and loan repayment." />
        </div>
      </details>

      <details
        className="advanced-details"
        open={assumptionsOpen}
        onToggle={(event) => setAssumptionsOpen(event.currentTarget.open)}
      >
        <summary>Advanced assumptions</summary>
        <div className="field-grid two">
          <NumberField label="Rent growth" value={inputs.rentGrowth} onChange={(value) => handleChange('rentGrowth', value)} suffix="% / year" step={0.1} max={100} tooltip="The expected yearly increase in rent." />
          <NumberField label="Annual ownership costs" value={inputs.annualCosts} onChange={(value) => handleChange('annualCosts', value)} suffix="% of value" step={0.1} max={100} tooltip="Estimated yearly upkeep and running costs, based on the property's estimated value as it changes from purchase price to sale value." />
          <NumberField label="Purchase costs" value={inputs.purchaseCosts} onChange={(value) => handleChange('purchaseCosts', value)} suffix="% of price" step={0.1} max={100} tooltip="One-time buying fees, such as registration, legal, or closing costs, as a share of the purchase price." />
          <NumberField label="Sale costs" value={inputs.saleCosts} onChange={(value) => handleChange('saleCosts', value)} suffix="% of sale" step={0.1} max={100} tooltip="Fees paid when selling, such as an agent commission or closing costs, as a share of the sale price." />
        </div>
      </details>
    </section>
  )
}
