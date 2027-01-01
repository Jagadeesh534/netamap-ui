import { ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { useText } from '../../store'
export type Crumb = [string, string]
export function Breadcrumbs({ items }: { items: Crumb[] }) {
  const t = useText()
  return (
    <div aria-label="Breadcrumb" className="crumbs">
      <Link to="/">{t('India', 'భారతదేశం')}</Link>
      {items.map(([name, url], i) => (
        <motion.span
          key={url}
          initial={{ opacity: 0, y: 3 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.08 }}
        >
          <ChevronRight size={13} />
          {i === items.length - 1 ? (
            <span aria-current="page">{name}</span>
          ) : (
            <Link to={url}>{name}</Link>
          )}
        </motion.span>
      ))}
    </div>
  )
}
