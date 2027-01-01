import { useEffect, useRef } from 'react'
import { animate, useReducedMotion } from 'motion/react'
export function Count({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const reduced = useReducedMotion()
  useEffect(() => {
    const el = ref.current!
    const control = animate(0, value, {
      duration: reduced ? 0 : 0.65,
      onUpdate: (v) => {
        el.textContent = Math.round(v).toLocaleString('en-IN')
      },
    })
    return () => control.stop()
  }, [reduced, value])
  return <span ref={ref}>{value}</span>
}
