import { useState } from 'react'
import { Icon } from '../../atoms/Icon/Icon'
import { InfoTooltip } from '../../atoms/InfoTooltip/InfoTooltip'
import { NumberField } from '../../molecules/NumberField/NumberField'
import {
  calculateFixedIncomeValue,
  formatCurrency,
  formatPercent,
  numberValue,
  type Currency,
  type PropertyInputs,
  type PropertyResults,
} from '../../../utils/featureUtils'
import '../SummaryCard.css'
import './PropertySummary.css'

export function PropertySummary({
  inputs,
  currency,
  results,
}: {
  inputs: PropertyInputs
  currency: Currency
  results: PropertyResults | null
}) {
  const [compareFixedIncome, setCompareFixedIncome] = useState(false)
  const [fixedIncomeRate, setFixedIncomeRate] = useState('')

  if (!results) {
    return (
      <section className="results-card" aria-live="polite">
        <h2 className="summary-title">Investment comparison</h2>
        <p className="validation-copy">Enter valid property and sale details. Use Calculate EMI if you’re not sure of the monthly payment.</p>
      </section>
    )
  }

  const fixedIncomeValue =
    fixedIncomeRate.trim() === ''
      ? null
      : calculateFixedIncomeValue(
          numberValue(inputs.downPayment),
          Number(fixedIncomeRate),
          numberValue(inputs.holdingPeriod),
        )
  const fixedIncomeRateValue = Number(fixedIncomeRate)
  const returnDifference =
    results.propertyAnnualReturn === null || fixedIncomeValue === null
      ? null
      : results.propertyAnnualReturn * 100 - fixedIncomeRateValue
  const comparisonWinner =
    returnDifference === null
      ? null
      : returnDifference > 0.05
        ? 'Property'
        : returnDifference < -0.05
          ? 'Fixed income'
          : 'Neither'

  return (
    <section className="results-card property-results" aria-live="polite">
      <div className="results-topline">
        <span className="results-kicker"><Icon name="spark" size={15} /> ESTIMATED PROPERTY RETURN</span>
        <span className="live-tag"><span /> Live</span>
      </div>
      <div className="comparison-rates property-return">
        <div className="rate-tile property-tile">
          <span>
            <Icon name="home" size={15} />
            Property
            <InfoTooltip
              label="Estimated annualized property return"
              content="An estimate of yearly return based on rent, loan payments, ownership costs, and estimated sale proceeds."
            />
          </span>
          <strong>{formatPercent(results.propertyAnnualReturn)}</strong>
        </div>
      </div>
      <div className="quick-stats">
        <div>
          <span>
            Estimated sale value
            <InfoTooltip
              label="Estimated sale value"
              content="The sale price you entered for the end of your holding period, before selling costs and loan repayment."
            />
          </span>
          <strong>{formatCurrency(results.futurePropertyValue, currency, true)}</strong>
        </div>
        <div>
          <span>
            Profit if sold
            <InfoTooltip
              label="Profit if sold"
              content="Net sale proceeds plus rent after costs and loan payments, minus your upfront cash. Excludes taxes."
            />
          </span>
          <strong>{formatCurrency(results.propertyNetGain, currency, true)}</strong>
        </div>
      </div>
      <section className="fixed-income-comparison">
        <div className="fixed-income-heading">
          <label className="fixed-income-toggle">
            <input
              type="checkbox"
              checked={compareFixedIncome}
              onChange={(event) => setCompareFixedIncome(event.target.checked)}
            />
            <span>Compare the same down payment in fixed income?</span>
          </label>
          <InfoTooltip
            label="Fixed-income comparison"
            content="Projects the same down payment in a fixed deposit or bond for the same holding period, compounded annually before taxes."
          />
        </div>
        {compareFixedIncome && (
          <div className="fixed-income-details">
            <NumberField
              label="Annual interest rate"
              value={fixedIncomeRate}
              onChange={setFixedIncomeRate}
              suffix="% / year"
              step={0.1}
              max={100}
              tooltip="The yearly interest rate offered by the fixed deposit or bond."
            />
            {fixedIncomeValue === null ? (
              <p className="fixed-income-prompt">Enter a valid rate to see the estimated value.</p>
            ) : (
              <>
                <div className="fixed-income-value">
                  <span>Value after {inputs.holdingPeriod} years</span>
                  <strong>{formatCurrency(fixedIncomeValue, currency, true)}</strong>
                  <small>
                    Based on {formatCurrency(numberValue(inputs.downPayment), currency, true)} invested upfront.
                  </small>
                </div>
                {comparisonWinner && (
                  <div className={`profitability-verdict ${comparisonWinner === 'Neither' ? '' : `verdict-${comparisonWinner === 'Property' ? 'property' : 'fixed-income'}`}`}>
                    <strong>
                      {comparisonWinner === 'Neither'
                        ? 'Estimated returns are similar'
                        : `${comparisonWinner} has the higher estimated annual return`}
                    </strong>
                    <span>
                      Property: {formatPercent(results.propertyAnnualReturn)} · Fixed income: {fixedIncomeRateValue.toFixed(1)}%
                      {comparisonWinner !== 'Neither' &&
                        ` · Difference: ${Math.abs(returnDifference ?? 0).toFixed(1)} percentage points`}
                    </span>
                  </div>
                )}
              </>
            )}
            <details className="cash-flow-details">
              <summary>Show cash-flow details</summary>
              <div className="cash-flow-columns">
                <div>
                  <h3>Property estimate</h3>
                  <dl>
                    <div><dt>Initial cash (down payment + purchase costs)</dt><dd>{formatCurrency(results.initialInvestment, currency, true)}</dd></div>
                    <div><dt>Total rent collected</dt><dd>{formatCurrency(results.totalRent, currency, true)}</dd></div>
                    <div><dt>Ownership costs</dt><dd>−{formatCurrency(results.totalOwnershipCosts, currency, true)}</dd></div>
                    <div><dt>Loan payments</dt><dd>−{formatCurrency(results.totalLoanPayments, currency, true)}</dd></div>
                    <div><dt>Estimated sale value</dt><dd>{formatCurrency(results.futurePropertyValue, currency, true)}</dd></div>
                    <div><dt>Sale costs</dt><dd>−{formatCurrency(results.saleCosts, currency, true)}</dd></div>
                    <div><dt>Loan balance at sale</dt><dd>−{formatCurrency(results.remainingBalance, currency, true)}</dd></div>
                    <div><dt>Net sale proceeds</dt><dd>{formatCurrency(results.saleProceeds, currency, true)}</dd></div>
                    <div className="cash-flow-total"><dt>Estimated property profit</dt><dd>{formatCurrency(results.propertyNetGain, currency, true)}</dd></div>
                    <div><dt>Annualized property return</dt><dd>{formatPercent(results.propertyAnnualReturn)}</dd></div>
                  </dl>
                </div>
                <div>
                  <h3>Fixed-income estimate</h3>
                  {fixedIncomeValue === null ? (
                    <p className="fixed-income-prompt">Enter a valid rate to see the estimate.</p>
                  ) : (
                    <dl>
                      <div><dt>Initial investment (down payment)</dt><dd>{formatCurrency(numberValue(inputs.downPayment), currency, true)}</dd></div>
                      <div><dt>Annual interest rate</dt><dd>{fixedIncomeRateValue.toFixed(1)}%</dd></div>
                      <div><dt>Estimated interest earned</dt><dd>{formatCurrency(fixedIncomeValue - numberValue(inputs.downPayment), currency, true)}</dd></div>
                      <div className="cash-flow-total"><dt>Value after {inputs.holdingPeriod} years</dt><dd>{formatCurrency(fixedIncomeValue, currency, true)}</dd></div>
                    </dl>
                  )}
                </div>
              </div>
              <p className="comparison-assumption">
                Property return includes rent after ownership costs and loan payments, plus net sale proceeds. Fixed income assumes only the down payment is invested, compounded annually. Taxes are excluded.
              </p>
            </details>
          </div>
        )}
      </section>
      <p className="results-footnote">Estimate only. Actual costs and returns can vary.</p>
    </section>
  )
}
