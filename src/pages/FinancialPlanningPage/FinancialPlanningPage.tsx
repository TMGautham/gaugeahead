import { useMemo, useState } from 'react'
import { PropertyForm } from '../../components/organisms/PropertyForm/PropertyForm'
import { PropertySummary } from '../../components/organisms/PropertySummary/PropertySummary'
import { RetirementForm } from '../../components/organisms/RetirementForm/RetirementForm'
import { RetirementSummary } from '../../components/organisms/RetirementSummary/RetirementSummary'
import { AppLayout } from '../../components/templates/AppLayout/AppLayout'
import {
  currencySymbols,
  calculateEmi,
  getPropertyResults,
  getRetirementResults,
  initialProperty,
  initialRetirement,
  type Currency,
  type PropertyInputs,
  type RetirementInputs,
  type View,
} from '../../utils/featureUtils'
import { type Theme } from '../../utils/themeUtils'
import './FinancialPlanningPage.css'

export function FinancialPlanningPage() {
  const [view, setView] = useState<View>('retirement')
  const [currency, setCurrency] = useState<Currency>('INR')
  const [theme, setTheme] = useState<Theme>('greek')
  const [retirement, setRetirement] = useState(initialRetirement)
  const [property, setProperty] = useState(initialProperty)
  const [menuOpen, setMenuOpen] = useState(false)
  const [emiError, setEmiError] = useState<string | null>(null)

  const currencySymbol = currencySymbols[currency]
  const retirementResults = useMemo(() => getRetirementResults(retirement), [retirement])
  const propertyResults = useMemo(() => getPropertyResults(property), [property])

  const updateRetirement = (field: keyof RetirementInputs, value: string) => {
    setRetirement((current) => ({ ...current, [field]: value }))
  }
  const updateProperty = (field: keyof PropertyInputs, value: string) => {
    setProperty((current) => ({ ...current, [field]: value }))
    setEmiError(null)
  }
  const handleCalculateEmi = () => {
    const principal =
      Number(property.purchasePrice) - Number(property.downPayment)
    const emi = calculateEmi(
      principal,
      Number(property.loanRate),
      Number(property.loanTerm),
    )
    if (emi === null) {
      setEmiError('Enter a valid purchase price, down payment, loan rate, and term.')
      return
    }

    setProperty((current) => ({
      ...current,
      monthlyPayment: String(Math.ceil(emi * 100) / 100),
    }))
    setEmiError(null)
  }

  return (
    <AppLayout
      view={view}
      onChangeView={setView}
      currency={currency}
      onCurrencyChange={setCurrency}
      theme={theme}
      onThemeChange={setTheme}
      menuOpen={menuOpen}
      onToggleMenu={() => setMenuOpen((open) => !open)}
      onCloseMenu={() => setMenuOpen(false)}
    >
      <div className="page-wrap">
        <section className="page-heading">
          <div>
            <div className="eyebrow"><span className="eyebrow-dot" /> FINANCIAL PLANNING</div>
            <h1>{view === 'retirement' ? 'Retirement' : 'Property comparison'}</h1>
            <p className="page-subtitle">
              {view === 'retirement'
                ? 'Estimate your savings target and monthly contribution.'
                : 'Compare property returns with a fixed-income investment.'}
            </p>
          </div>
        </section>

        <section className="calculator-layout" aria-label={view === 'retirement' ? 'Retirement calculator' : 'Property comparison calculator'}>
          {view === 'retirement' ? (
            <>
              <RetirementForm
                inputs={retirement}
                currencySymbol={currencySymbol}
                onChange={updateRetirement}
              />
              <RetirementSummary
                inputs={retirement}
                currency={currency}
                results={retirementResults}
              />
            </>
          ) : (
            <>
              <PropertyForm
                inputs={property}
                currencySymbol={currencySymbol}
                onChange={updateProperty}
                onCalculateEmi={handleCalculateEmi}
                emiError={emiError}
              />
              <PropertySummary
                inputs={property}
                currency={currency}
                results={propertyResults}
              />
            </>
          )}
        </section>

        <footer className="page-footer">
          <span>Estimates only · Not financial advice</span>
          <span>Inputs are not stored</span>
          <span>Created by TM Gautham</span>
        </footer>
      </div>
    </AppLayout>
  )
}
