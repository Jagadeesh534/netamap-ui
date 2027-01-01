import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import { motion } from 'motion/react'
import { profilePath } from '../../routes/paths'
import { details } from '../representatives/details'
import type { Representative } from '../../types'
import { percent } from '../../utils/format'
export function Timeline({ people }: { people: Representative[] }) {
  return (
    <ol className="timeline">
      {people.map((p, i) => {
        const { election, party } = details(p)
        return (
          <motion.li
            key={p.id}
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: i * 0.08 }}
          >
            <Link to={profilePath(p.id)} aria-label={'View profile of ' + p.name}>
              <b>{election?.year}</b>
              <i style={{ background: party?.color }} />
              <div>
                <strong>{p.name}</strong>
                <small>
                  {party?.short} · {p.term}
                </small>
              </div>
              <span>{percent(election?.share)}</span>
              <ChevronRight size={16} />
            </Link>
          </motion.li>
        )
      })}
    </ol>
  )
}
