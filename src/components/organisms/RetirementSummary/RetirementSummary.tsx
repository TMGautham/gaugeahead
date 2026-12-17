import { Icon } from '../../atoms/Icon/Icon'
import {
  formatCurrency,
  formatPercent,
  type Currency,
  type RetirementInputs,
  type RetirementResults,
} from '../../../utils/featureUtils'
import '../SummaryCard.css'
import './RetirementSummary.css'

export function RetirementSummary({
  inputs,
  currency,
  results,
}: {
  inputs: RetirementInputs
  currency: Currency
  results: RetirementResults | null
}) {
  if (!results) {
    return (
      <section className="results-card retirement-summary" aria-live="polite">
        <h2 className="summary-title">Retirement estimate</h2>
        <p className="validation-copy">Check your inputs. Ages must follow: today &lt; retirement &lt; plan-to age.</p>
      </section>
    )
  }

  return (
    <section className="results-card retirement-summary" aria-live="polite">
      <div className="results-topline">
        <span className="results-kicker"><Icon name="spark" size={15} /> RETIREMENT ESTIMATE</span>
        <span className="live-tag"><span /> Live</span>
      </div>
      <p className="results-intro">Savings target at age {inputs.retirementAge}</p>
      <div className="hero-number">{formatCurrency(results.targetCorpus, currency, true)}</div>
      <div className="recommendation-row">
        <div className="recommendation-icon"><Icon name="arrow" size={17} /></div>
        <div className="recommendation-copy">
          <span>Save each month</span>
          <strong>{formatCurrency(results.recommendedMonthly, currency)}</strong>
        </div>
        <span className="recommendation-note">at {inputs.growthRate}% return</span>
      </div>
      <details className="more-details">
        <summary>More details</summary>
        <div className="detail-list">
          <div className="detail-progress">
            <div className="progress-label">
              <span>Projected at your current saving</span>
              <strong>{Math.round(results.progress * 100)}%</strong>
            </div>
            <div className="progress-track"><span style={{ width: `${results.progress * 100}%` }} /></div>
            <div className="progress-values">
              <span>{formatCurrency(results.projectedCorpus, currency, true)}</span>
              <span>{formatCurrency(results.targetCorpus, currency, true)} target</span>
            </div>
          </div>
          <div className="detail-row">
            <span>Return needed at current saving</span>
            <strong>{formatPercent(results.requiredRate)}</strong>
          </div>
          <div className="detail-row">
            <span>Monthly expenses at retirement</span>
            <strong>{formatCurrency(results.expensesAtRetirement, currency, true)}</strong>
          </div>
          <p className="detail-note">
            {results.yearsToRetirement} years to save · {results.yearsInRetirement} years planned in retirement.
            Assumes {inputs.inflation}% inflation and {inputs.retirementRate}% return during retirement.
          </p>
        </div>
      </details>
      <p className="results-footnote">Estimate only. Returns and spending can vary.</p>
    </section>
  )
}
