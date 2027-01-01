import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ChevronRight, Search } from 'lucide-react'
import { motion } from 'motion/react'
import { Breadcrumbs, type Crumb } from '../../components/common/Breadcrumbs'
import { Count } from '../../components/ui/Count'
import { useText } from '../../store'
import type { Region } from '../../types'
export interface Selection {
  hover: string
  onHover: (id: string) => void
}
type Props = Selection & {
  items: Crumb[]
  data: Region[]
  url: (id: string) => string
  description: string
  metrics: [string, number][]
  placeholder: string
  available: string[]
}
export function RegionPanel({
  items,
  data,
  url,
  description,
  metrics,
  placeholder,
  available,
  hover,
  onHover,
}: Props) {
  const [search, setSearch] = useState('')
  const t = useText()
  const visible = data.filter((r) => r.name.toLowerCase().includes(search.trim().toLowerCase()))
  const [parent, to] = items.at(-2) ?? [t('India', 'భారతదేశం'), '/']
  return (
    <section className="region-panel">
      <Breadcrumbs items={items} />
      <h1>{items.at(-1)?.[0]}</h1>
      <p>{description || 'Data unavailable'}</p>
      <div className="metrics">
        {metrics.map(([label, n]) => (
          <div key={label}>
            <Count value={n} />
            {label}
          </div>
        ))}
      </div>
      <label className="filter">
        <Search size={18} />
        <input
          type="search"
          placeholder={placeholder}
          aria-label={placeholder}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </label>
      <div className="region-list" onPointerLeave={() => onHover('')}>
        {visible.map(({ name, id }, i) => {
          const open = available.includes(id)
          return (
            <motion.div
              key={id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: Math.min(i, 8) * 0.035 }}
              className={hover === id ? 'highlight' : ''}
              onPointerEnter={() => onHover(id)}
            >
              {open ? (
                <Link to={url(id)} onFocus={() => onHover(id)} onBlur={() => onHover('')}>
                  {items.length === 1 ? <i /> : <b>{data.findIndex((r) => r.id === id) + 1}</b>}
                  {name}
                  <ChevronRight size={16} />
                </Link>
              ) : (
                <span>
                  {name}
                  <small>{t('Coming soon', 'త్వరలో')}</small>
                </span>
              )}
            </motion.div>
          )
        })}
        {!visible.length && <p className="p-4">{t('No matches found', 'ఫలితాలు లేవు')}</p>}
      </div>
      <Link className="back" to={to}>
        <ArrowLeft size={16} />
        {t('Back to ', 'తిరిగి ')}
        {parent}
      </Link>
    </section>
  )
}
