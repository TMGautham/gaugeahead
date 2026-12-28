export type View = 'retirement' | 'property'
export type Currency = 'INR' | 'USD' | 'EUR' | 'GBP'

export type RetirementInputs = {
  currentAge: string
  retirementAge: string
  lifeExpectancy: string
  monthlyExpenses: string
  currentSavings: string
  monthlyContribution: string
  inflation: string
  growthRate: string
  retirementRate: string
}

export type PropertyInputs = {
  purchasePrice: string
  downPayment: string
  loanRate: string
  loanTerm: string
  monthlyPayment: string
  holdingPeriod: string
  saleValue: string
  monthlyRent: string
  rentGrowth: string
  annualCosts: string
  purchaseCosts: string
  saleCosts: string
}

export const initialRetirement: RetirementInputs = {
  currentAge: '32',
  retirementAge: '45',
  lifeExpectancy: '97',
  monthlyExpenses: '50000',
  currentSavings: '2500000',
  monthlyContribution: '90000',
  inflation: '6',
  growthRate: '10',
  retirementRate: '6',
}

export const initialProperty: PropertyInputs = {
  purchasePrice: '8000000',
  downPayment: '2000000',
  loanRate: '8.5',
  loanTerm: '20',
  monthlyPayment: '',
  holdingPeriod: '10',
  saleValue: '13000000',
  monthlyRent: '25000',
  rentGrowth: '5',
  annualCosts: '1',
  purchaseCosts: '7',
  saleCosts: '2',
}

export const currencyOptions: { code: Currency; symbol: string; label: string }[] = [
  { code: 'INR', symbol: '₹', label: 'INR' },
  { code: 'USD', symbol: '$', label: 'USD' },
  { code: 'EUR', symbol: '€', label: 'EUR' },
  { code: 'GBP', symbol: '£', label: 'GBP' },
]

export const currencySymbols: Record<Currency, string> = {
  INR: '₹',
  USD: '$',
  EUR: '€',
  GBP: '£',
}

export function numberValue(value: string) {
  const parsed = Number(value)
  return Number.isFinite(parsed) ? Math.max(parsed, 0) : 0
}

function hasValidNumbers(values: string[]) {
  return values.every((value) => {
    const parsed = Number(value)
    return (
      value.trim() !== '' &&
      Number.isFinite(parsed) &&
      parsed >= 0 &&
      parsed <= 1_000_000_000_000
    )
  })
}

function annualToMonthlyRate(rate: number) {
  return Math.pow(1 + rate, 1 / 12) - 1
}

function futureValue(principal: number, monthlyPayment: number, rate: number, months: number) {
  if (months <= 0) return principal
  if (rate === 0) return principal + monthlyPayment * months
  const factor = Math.pow(1 + rate, months)
  return principal * factor + monthlyPayment * ((factor - 1) / rate)
}

function requiredReturn(
  target: number,
  principal: number,
  monthlyPayment: number,
  months: number,
) {
  if (futureValue(principal, monthlyPayment, 0, months) >= target) return 0
  const maxAnnualRate = 1
  if (
    futureValue(
      principal,
      monthlyPayment,
      annualToMonthlyRate(maxAnnualRate),
      months,
    ) < target
  ) {
    return null
  }

  let low = 0
  let high = maxAnnualRate
  for (let i = 0; i < 80; i += 1) {
    const mid = (low + high) / 2
    const value = futureValue(
      principal,
      monthlyPayment,
      annualToMonthlyRate(mid),
      months,
    )
    if (value >= target) high = mid
    else low = mid
  }
  return (low + high) / 2
}

function growingAnnuityPresentValue(payment: number, rate: number, growth: number, months: number) {
  if (months <= 0) return 0
  if (Math.abs(rate - growth) < 0.000001) {
    return (payment * months) / (1 + rate)
  }
  return (payment / (rate - growth)) * (1 - Math.pow((1 + growth) / (1 + rate), months))
}

export function formatCurrency(value: number, currency: Currency, compact = false) {
  const locale = currency === 'INR' ? 'en-IN' : 'en'
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
    notation: compact ? 'compact' : 'standard',
  }).format(Number.isFinite(value) ? value : 0)
}

export function formatPercent(value: number | null, digits = 1) {
  if (value === null || !Number.isFinite(value)) return 'Not reached'
  return `${(value * 100).toFixed(digits)}%`
}

export function getRetirementResults(inputs: RetirementInputs) {
  if (
    !hasValidNumbers(Object.values(inputs)) ||
    numberValue(inputs.currentAge) > 109 ||
    numberValue(inputs.retirementAge) > 110 ||
    numberValue(inputs.lifeExpectancy) > 110 ||
    numberValue(inputs.inflation) > 100 ||
    numberValue(inputs.growthRate) > 100 ||
    numberValue(inputs.retirementRate) > 100
  ) {
    return null
  }

  const currentAge = numberValue(inputs.currentAge)
  const retirementAge = numberValue(inputs.retirementAge)
  const lifeExpectancy = numberValue(inputs.lifeExpectancy)
  if (currentAge >= retirementAge || retirementAge >= lifeExpectancy) return null

  const yearsToRetirement = retirementAge - currentAge
  const yearsInRetirement = lifeExpectancy - retirementAge
  const monthsToRetirement = yearsToRetirement * 12
  const retirementMonths = yearsInRetirement * 12
  const monthlyGrowth = annualToMonthlyRate(numberValue(inputs.inflation) / 100)
  const accumulationRate = annualToMonthlyRate(numberValue(inputs.growthRate) / 100)
  const withdrawalRate = annualToMonthlyRate(numberValue(inputs.retirementRate) / 100)
  const expensesAtRetirement =
    numberValue(inputs.monthlyExpenses) *
    Math.pow(1 + numberValue(inputs.inflation) / 100, yearsToRetirement)
  const targetCorpus = growingAnnuityPresentValue(
    expensesAtRetirement,
    withdrawalRate,
    monthlyGrowth,
    retirementMonths,
  )
  const currentSavings = numberValue(inputs.currentSavings)
  const monthlyContribution = numberValue(inputs.monthlyContribution)
  const currentSavingsAtRetirement = futureValue(
    currentSavings,
    0,
    accumulationRate,
    monthsToRetirement,
  )
  const contributionFactor =
    accumulationRate === 0
      ? monthsToRetirement
      : (Math.pow(1 + accumulationRate, monthsToRetirement) - 1) / accumulationRate
  const recommendedMonthly = Math.max(
    0,
    (targetCorpus - currentSavingsAtRetirement) / contributionFactor,
  )
  const projectedCorpus = futureValue(
    currentSavings,
    monthlyContribution,
    accumulationRate,
    monthsToRetirement,
  )

  return {
    targetCorpus,
    recommendedMonthly,
    projectedCorpus,
    progress: targetCorpus > 0 ? Math.min(projectedCorpus / targetCorpus, 1) : 1,
    expensesAtRetirement,
    requiredRate: requiredReturn(
      targetCorpus,
      currentSavings,
      monthlyContribution,
      monthsToRetirement,
    ),
    yearsToRetirement,
    yearsInRetirement,
  }
}

export type RetirementResults = NonNullable<ReturnType<typeof getRetirementResults>>

function remainingLoanBalance(
  principal: number,
  annualRate: number,
  payment: number,
  paidMonths: number,
) {
  if (principal <= 0) return 0
  const rate = annualRate / 12
  if (rate === 0) return Math.max(0, principal - payment * paidMonths)
  const balance =
    principal * Math.pow(1 + rate, paidMonths) -
    payment * ((Math.pow(1 + rate, paidMonths) - 1) / rate)
  return Math.max(0, balance)
}

export function calculateEmi(
  principal: number,
  annualRatePercent: number,
  loanTermYears: number,
) {
  if (
    !Number.isFinite(principal) ||
    !Number.isFinite(annualRatePercent) ||
    !Number.isFinite(loanTermYears) ||
    principal <= 0 ||
    annualRatePercent < 0 ||
    annualRatePercent > 100 ||
    loanTermYears <= 0 ||
    loanTermYears > 50
  ) {
    return null
  }

  const months = Math.round(loanTermYears * 12)
  const monthlyRate = annualRatePercent / 1200
  if (monthlyRate === 0) return principal / months
  return (principal * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -months))
}

export function calculatePropertyEmi(inputs: PropertyInputs): string | null {
  if (!hasValidNumbers([
    inputs.purchasePrice,
    inputs.downPayment,
    inputs.loanRate,
    inputs.loanTerm,
  ])) {
    return null
  }

  const purchasePrice = numberValue(inputs.purchasePrice)
  const downPayment = numberValue(inputs.downPayment)
  if (purchasePrice <= 0 || downPayment >= purchasePrice) return null

  const principal = purchasePrice - downPayment
  const emi = calculateEmi(
    principal,
    numberValue(inputs.loanRate),
    numberValue(inputs.loanTerm),
  )
  if (emi === null) return null

  return String(Math.ceil(emi * 100) / 100)
}

export function calculateFixedIncomeValue(
  principal: number,
  annualRatePercent: number,
  years: number,
) {
  if (
    !Number.isFinite(principal) ||
    !Number.isFinite(annualRatePercent) ||
    !Number.isFinite(years) ||
    principal < 0 ||
    annualRatePercent < 0 ||
    annualRatePercent > 100 ||
    years <= 0 ||
    years > 50
  ) {
    return null
  }

  return principal * Math.pow(1 + annualRatePercent / 100, years)
}

function periodicIrr(cashFlows: number[]) {
  const scaledNpv = (rate: number) => {
    const logMonthlyFactor = Math.log1p(rate)
    let maxLogMagnitude = Number.NEGATIVE_INFINITY

    for (let index = 0; index < cashFlows.length; index += 1) {
      const cashFlow = cashFlows[index]
      if (cashFlow === 0) continue
      if (!Number.isFinite(cashFlow)) return Number.NaN
      maxLogMagnitude = Math.max(
        maxLogMagnitude,
        Math.log(Math.abs(cashFlow)) - index * logMonthlyFactor,
      )
    }

    if (maxLogMagnitude === Number.NEGATIVE_INFINITY) return 0

    let sum = 0
    for (let index = 0; index < cashFlows.length; index += 1) {
      const cashFlow = cashFlows[index]
      if (cashFlow === 0) continue
      const scaledMagnitude = Math.exp(
        Math.log(Math.abs(cashFlow)) -
          index * logMonthlyFactor -
          maxLogMagnitude,
      )
      sum += Math.sign(cashFlow) * scaledMagnitude
    }
    return sum
  }

  let low = -0.95
  let high = 1
  let lowValue = scaledNpv(low)
  const highValue = scaledNpv(high)
  if (!Number.isFinite(lowValue) || !Number.isFinite(highValue) || lowValue * highValue > 0) {
    return null
  }
  for (let i = 0; i < 100; i += 1) {
    const mid = (low + high) / 2
    const midValue = scaledNpv(mid)
    if (!Number.isFinite(midValue)) return null
    if (midValue === 0) return mid
    if (lowValue * midValue <= 0) high = mid
    else {
      low = mid
      lowValue = midValue
    }
  }
  return (low + high) / 2
}

export function getPropertyResults(inputs: PropertyInputs) {
  if (
    !hasValidNumbers(Object.values(inputs)) ||
    numberValue(inputs.loanRate) > 100 ||
    numberValue(inputs.loanTerm) > 50 ||
    numberValue(inputs.holdingPeriod) > 50 ||
    numberValue(inputs.rentGrowth) > 100 ||
    numberValue(inputs.annualCosts) > 100 ||
    numberValue(inputs.purchaseCosts) > 100 ||
    numberValue(inputs.saleCosts) > 100
  ) {
    return null
  }

  const price = numberValue(inputs.purchasePrice)
  const downPayment = numberValue(inputs.downPayment)
  const holdingYears = numberValue(inputs.holdingPeriod)
  const loanYears = numberValue(inputs.loanTerm)
  if (
    price <= 0 ||
    downPayment >= price ||
    numberValue(inputs.saleValue) <= 0 ||
    holdingYears <= 0 ||
    holdingYears > 50 ||
    loanYears <= 0 ||
    loanYears > 50
  ) {
    return null
  }

  const holdingMonths = Math.round(holdingYears * 12)
  const loanMonths = Math.round(loanYears * 12)
  const annualLoanRate = numberValue(inputs.loanRate) / 100
  const loanPrincipal = price - downPayment
  const monthlyPayment = numberValue(inputs.monthlyPayment)
  const loanBalanceAtTerm = remainingLoanBalance(
    loanPrincipal,
    annualLoanRate,
    monthlyPayment,
    loanMonths,
  )
  if (holdingMonths > loanMonths && loanBalanceAtTerm > 1) return null
  const purchaseCost = price * (numberValue(inputs.purchaseCosts) / 100)
  const initialInvestment = downPayment + purchaseCost
  const yearlyRentGrowth = numberValue(inputs.rentGrowth) / 100
  const yearlyCosts = numberValue(inputs.annualCosts) / 100
  const futurePropertyValue = numberValue(inputs.saleValue)
  const monthlyLoanRate = annualLoanRate / 12
  const cashFlows = [-initialInvestment]
  let cumulativeNetRent = 0
  let totalRent = 0
  let totalOwnershipCosts = 0
  let totalLoanPayments = 0
  let outstandingLoanBalance = loanPrincipal

  for (let month = 1; month <= holdingMonths; month += 1) {
    const rent =
      numberValue(inputs.monthlyRent) * Math.pow(1 + yearlyRentGrowth, (month - 1) / 12)
    const propertyValue =
      price * Math.pow(futurePropertyValue / price, month / holdingMonths)
    const operatingCosts = (propertyValue * yearlyCosts) / 12
    let loanPayment = 0
    if (month <= loanMonths && outstandingLoanBalance > 0) {
      const amountDue = outstandingLoanBalance * (1 + monthlyLoanRate)
      loanPayment = Math.min(monthlyPayment, amountDue)
      outstandingLoanBalance = Math.max(0, amountDue - loanPayment)
    }
    const monthlyNetCashFlow = rent - operatingCosts - loanPayment
    totalRent += rent
    totalOwnershipCosts += operatingCosts
    totalLoanPayments += loanPayment
    cumulativeNetRent += monthlyNetCashFlow
    cashFlows.push(monthlyNetCashFlow)
  }

  const remainingBalance = remainingLoanBalance(
    loanPrincipal,
    annualLoanRate,
    monthlyPayment,
    Math.min(holdingMonths, loanMonths),
  )
  const saleCosts = futurePropertyValue * (numberValue(inputs.saleCosts) / 100)
  const saleProceeds = futurePropertyValue - saleCosts - remainingBalance
  cashFlows[cashFlows.length - 1] += saleProceeds
  const monthlyIrr = periodicIrr(cashFlows)
  const propertyAnnualReturn =
    monthlyIrr === null ? null : Math.pow(1 + monthlyIrr, 12) - 1
  return {
    initialInvestment,
    downPayment,
    purchaseCost,
    monthlyPayment,
    totalRent,
    totalOwnershipCosts,
    totalLoanPayments,
    futurePropertyValue,
    saleCosts,
    remainingBalance,
    saleProceeds,
    cumulativeNetRent,
    propertyAnnualReturn,
    propertyNetGain: saleProceeds + cumulativeNetRent - initialInvestment,
  }
}

export type PropertyResults = NonNullable<ReturnType<typeof getPropertyResults>>
