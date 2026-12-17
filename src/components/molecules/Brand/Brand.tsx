import { Icon } from '../../atoms/Icon/Icon'
import './Brand.css'

export function Brand({ onClick }: { onClick?: () => void }) {
  return (
    <a
      className="brand"
      href="#"
      aria-label="Morrow home"
      onClick={(event) => {
        event.preventDefault()
        onClick?.()
      }}
    >
      <span className="brand-mark"><Icon name="leaf" size={22} /></span>
      <span>gauge ahead<span className="brand-period">.</span></span>
    </a>
  )
}
