import { Icon } from '../../atoms/Icon/Icon'
import { Brand } from '../../molecules/Brand/Brand'
import type { View } from '../../../utils/featureUtils'
import { ThemeSelect } from '../../molecules/ThemeSelect/ThemeSelect'
import type { Theme } from '../../../utils/themeUtils'
import './Sidebar.css'

type SidebarProps = {
  view: View
  onChangeView: (view: View) => void
  open: boolean
  onClose: () => void
  theme: Theme
  onThemeChange: (theme: Theme) => void
}

export function Sidebar({ view, onChangeView, open, onClose, theme, onThemeChange }: SidebarProps) {
  const chooseView = (nextView: View) => {
    onChangeView(nextView)
    onClose()
  }

  return (
    <>
      {open && <button type="button" className="mobile-scrim" aria-label="Close navigation" onClick={onClose} />}
      <aside
        id="primary-navigation"
        className={`sidebar ${open ? 'mobile-open' : ''}`}
        aria-label="Main navigation"
      >
        <div className="sidebar-header">
          <Brand onClick={onClose} />
          <button type="button" className="sidebar-close" aria-label="Close navigation" onClick={onClose}>
            <Icon name="close" size={19} />
          </button>
        </div>
        <div className="sidebar-label">PLANNING TOOLS</div>
        <nav className="side-nav">
          <button
            type="button"
            className={`nav-item ${view === 'retirement' ? 'active' : ''}`}
            aria-current={view === 'retirement' ? 'page' : undefined}
            onClick={() => chooseView('retirement')}
          >
            <Icon name="chart" size={18} />
            <span>Retirement</span>
          </button>
          <button
            type="button"
            className={`nav-item ${view === 'property' ? 'active' : ''}`}
            aria-current={view === 'property' ? 'page' : undefined}
            onClick={() => chooseView('property')}
          >
            <Icon name="home" size={18} />
            <span>Property comparison</span>
          </button>
        </nav>
        <ThemeSelect value={theme} onChange={onThemeChange} />
        <div className="sidebar-foot">
          <Icon name="lock" size={14} />
          <span>Calculated on this device</span>
        </div>
      </aside>
    </>
  )
}
