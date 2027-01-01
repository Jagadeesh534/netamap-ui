import { useRef } from 'react'
import { useText } from '../../store'
interface Props {
  expanded: boolean
  setExpanded: (next: boolean) => void
}
export function SheetHandle({ expanded, setExpanded }: Props) {
  const start = useRef({ y: 0, height: 0, moved: false })
  const t = useText()
  return (
    <button
      className="handle"
      aria-label={t('Resize information panel', 'సమాచార విభాగం పరిమాణం మార్చండి')}
      aria-expanded={expanded}
      onPointerDown={(e) => {
        if (!e.isPrimary || e.button !== 0) return
        const button = e.currentTarget
        button.setPointerCapture(e.pointerId)
        start.current = { y: e.clientY, height: button.parentElement!.offsetHeight, moved: false }
      }}
      onPointerMove={(e) => {
        const button = e.currentTarget
        if (!button.hasPointerCapture(e.pointerId)) return
        const delta = start.current.y - e.clientY
        if (Math.abs(delta) < 5 && !start.current.moved) return
        start.current.moved = true
        const sheet = button.parentElement!
        sheet.style.transition = 'none'
        sheet.style.height = 'clamp(56%, ' + (start.current.height + delta) + 'px, 88%)'
      }}
      onLostPointerCapture={(e) => {
        const sheet = e.currentTarget.parentElement!
        const ratio = sheet.offsetHeight / sheet.parentElement!.offsetHeight
        sheet.style.removeProperty('transition')
        sheet.style.removeProperty('height')
        if (start.current.moved) setExpanded(ratio > 0.72)
      }}
      onClick={(e) => {
        if (!start.current.moved || !e.detail) setExpanded(!expanded)
      }}
    >
      <i />
    </button>
  )
}
