import { useEffect, type ReactNode } from 'react'
import type { Currency, View } from '../../../utils/featureUtils'
import type { Theme } from '../../../utils/themeUtils'
import { Sidebar } from '../../organisms/Sidebar/Sidebar'
import { Topbar } from '../../organisms/Topbar/Topbar'
import './AppLayout.css'

export function AppLayout({
  view,
  onChangeView,
  currency,
  onCurrencyChange,
  theme,
  onThemeChange,
  menuOpen,
  onToggleMenu,
  onCloseMenu,
  children,
}: {
  view: View
  onChangeView: (view: View) => void
  currency: Currency
  onCurrencyChange: (currency: Currency) => void
  theme: Theme
  onThemeChange: (theme: Theme) => void
  menuOpen: boolean
  onToggleMenu: () => void
  onCloseMenu: () => void
  children: ReactNode
}) {
  useEffect(() => {
    if (!menuOpen) return
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onCloseMenu()
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [menuOpen, onCloseMenu])

  return (
    <div className="app-shell" data-theme={theme}>
      <Sidebar
        view={view}
        onChangeView={onChangeView}
        open={menuOpen}
        onClose={onCloseMenu}
        theme={theme}
        onThemeChange={onThemeChange}
      />
      <main className="main-content">
        <Topbar
          view={view}
          currency={currency}
          menuOpen={menuOpen}
          onCurrencyChange={onCurrencyChange}
          onToggleMenu={onToggleMenu}
        />
        {children}
      </main>
    </div>
  )
}
