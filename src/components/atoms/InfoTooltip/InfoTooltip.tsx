import { useEffect, useId, useRef, useState } from 'react'
import { Icon } from '../Icon/Icon'
import './InfoTooltip.css'

export function InfoTooltip({
  label,
  content,
}: {
  label: string
  content: string
}) {
  const [open, setOpen] = useState(false)
  const tooltipId = useId()
  const tooltipRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    if (!open) return

    const closeOnOutsidePointer = (event: PointerEvent) => {
      if (event.target instanceof Node && !tooltipRef.current?.contains(event.target)) {
        setOpen(false)
      }
    }

    document.addEventListener('pointerdown', closeOnOutsidePointer)
    return () => document.removeEventListener('pointerdown', closeOnOutsidePointer)
  }, [open])

  return (
    <span
      ref={tooltipRef}
      className={`info-tooltip ${open ? 'is-open' : ''}`}
      onBlur={(event) => {
        if (
          !(event.relatedTarget instanceof Node) ||
          !event.currentTarget.contains(event.relatedTarget)
        ) {
          setOpen(false)
        }
      }}
    >
      <button
        type="button"
        className="tooltip-trigger"
        aria-label={`Explain ${label}`}
        aria-describedby={tooltipId}
        onPointerDown={(event) => {
          if (event.pointerType === 'touch') setOpen((value) => !value)
        }}
        onKeyDown={(event) => {
          if (event.key === 'Escape') {
            setOpen(false)
            event.currentTarget.blur()
          }
        }}
      >
        <Icon name="info" size={13} />
      </button>
      <span className="tooltip-content" id={tooltipId} role="tooltip">
        {content}
      </span>
    </span>
  )
}
