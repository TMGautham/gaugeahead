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
  return (
    <section className="input-card property-form">
      <div className="card-heading">
        <span className="step-badge property-step">01</span>
        <h2>Investment details</h2>
      </div>

      <div className="form-section">
        <h3>Property &amp; loan</h3>
        <div className="field-grid two">
          <NumberField label="Purchase price" value={inputs.purchasePrice} onChange={(value) => onChange('purchasePrice', value)} prefix={currencySymbol} step={100000} tooltip="The agreed price of the property, before buying fees." />
          <NumberField label="Down payment" value={inputs.downPayment} onChange={(value) => onChange('downPayment', value)} prefix={currencySymbol} step={100000} tooltip="The cash you pay upfront. The remaining purchase price is financed by the loan." />
          <NumberField label="Loan rate" value={inputs.loanRate} onChange={(value) => onChange('loanRate', value)} suffix="% / year" step={0.1} max={100} tooltip="The annual interest rate charged on the home loan." />
          <NumberField label="Loan term" value={inputs.loanTerm} onChange={(value) => onChange('loanTerm', value)} suffix="years" max={50} tooltip="The scheduled time to repay the loan." />
          <div className="emi-entry">
            <NumberField label="Monthly loan payment" value={inputs.monthlyPayment} onChange={(value) => onChange('monthlyPayment', value)} prefix={currencySymbol} step={0.01} placeholder="Not sure? Click on Calculate EMI below" tooltip="The amount you expect to pay the lender each month, including principal and interest." />
            <button type="button" className="calculate-emi" onClick={onCalculateEmi}>
              <Icon name="spark" size={14} />
              Calculate EMI
            </button>
            {emiError && <p className="emi-error" role="alert">{emiError}</p>}
          </div>
        </div>
      </div>

      <div className="form-section">
        <h3>Income</h3>
        <div className="field-grid two">
          <NumberField label="Monthly rent" value={inputs.monthlyRent} onChange={(value) => onChange('monthlyRent', value)} prefix={currencySymbol} step={1000} tooltip="The rent you expect to collect each month, before costs." />
        </div>
      </div>

      <div className="form-section last">
        <h3>Sale</h3>
        <div className="field-grid two">
          <NumberField label="Holding period" value={inputs.holdingPeriod} onChange={(value) => onChange('holdingPeriod', value)} suffix="years" max={50} tooltip="How long you plan to own the property before selling." />
          <NumberField label="Estimated sale value" value={inputs.saleValue} onChange={(value) => onChange('saleValue', value)} prefix={currencySymbol} step={100000} tooltip="Your estimate of the property's selling price at the end of the holding period, before selling costs and loan repayment." />
        </div>
      </div>

      <details className="advanced-details">
        <summary>Advanced assumptions</summary>
        <div className="field-grid two">
          <NumberField label="Rent growth" value={inputs.rentGrowth} onChange={(value) => onChange('rentGrowth', value)} suffix="% / year" step={0.1} max={100} tooltip="The expected yearly increase in rent." />
          <NumberField label="Annual ownership costs" value={inputs.annualCosts} onChange={(value) => onChange('annualCosts', value)} suffix="% of value" step={0.1} max={100} tooltip="Estimated yearly upkeep and running costs, based on the property's estimated value as it changes from purchase price to sale value." />
          <NumberField label="Purchase costs" value={inputs.purchaseCosts} onChange={(value) => onChange('purchaseCosts', value)} suffix="% of price" step={0.1} max={100} tooltip="One-time buying fees, such as registration, legal, or closing costs, as a share of the purchase price." />
          <NumberField label="Sale costs" value={inputs.saleCosts} onChange={(value) => onChange('saleCosts', value)} suffix="% of sale" step={0.1} max={100} tooltip="Fees paid when selling, such as an agent commission or closing costs, as a share of the sale price." />
        </div>
      </details>
    </section>
  )
}
