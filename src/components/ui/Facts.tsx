import type { ReactNode } from 'react'
import { unavailable } from '../../utils/format'
export function Facts({ rows }: { rows: [string, ReactNode][] }) {
  return (
    <dl className="facts">
      {rows.map(([label, value]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value ?? unavailable}</dd>
        </div>
      ))}
    </dl>
  )
}
