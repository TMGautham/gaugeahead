import { Icon } from '../../atoms/Icon/Icon'
import { CurrencySelect } from '../../molecules/CurrencySelect/CurrencySelect'
import type { Currency, View } from '../../../utils/featureUtils'
import './Topbar.css'

export function Topbar({
  view,
  currency,
  menuOpen,
  onCurrencyChange,
  onToggleMenu,
}: {
  view: View
  currency: Currency
  menuOpen: boolean
  onCurrencyChange: (value: Currency) => void
  onToggleMenu: () => void
}) {
  return (
    <header className="topbar">
      <button
        type="button"
        className="menu-button"
        aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
        aria-expanded={menuOpen}
        aria-controls="primary-navigation"
        onClick={onToggleMenu}
      >
        <Icon name={menuOpen ? 'close' : 'menu'} size={20} />
      </button>
      <div className="breadcrumb">
        <span>Planning tools</span>
        <span className="crumb-slash">/</span>
        <strong>{view === 'retirement' ? 'Retirement' : 'Property comparison'}</strong>
      </div>
      <CurrencySelect value={currency} onChange={onCurrencyChange} />
    </header>
  )
}
