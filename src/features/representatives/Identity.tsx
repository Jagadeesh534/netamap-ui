import { UserRound, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useDirectory } from '../../services'
import { useText } from '../../store'
import { details } from './details'
import { seatPath } from '../../routes/paths'
import type { Representative } from '../../types'
import { unavailable } from '../../utils/format'
export function Portrait() {
  return (
    <div className="portrait">
      <UserRound aria-hidden />
    </div>
  )
}
export function Identity({ person, full = false }: { person: Representative; full?: boolean }) {
  const { seats } = useDirectory()
  const { party } = details(person)
  const seat = seats.find((s) => s.id === person.constituencyId)
  const t = useText()
  return (
    <div className="identity">
      <Portrait />
      <div>
        <div className="status-line">
          <span className={'pill ' + (person.current ? 'current' : '')}>
            {person.current ? t('Current MLA', 'ప్రస్తుత ఎమ్మెల్యే') : t('Former MLA', 'మాజీ ఎమ్మెల్యే')}
          </span>
          {person.term}
        </div>
        {full ? <h1>{person.name}</h1> : <h2>{person.name}</h2>}
        <div className="meta">
          <span>
            <i style={{ background: party?.color }} />
            {party?.name ?? unavailable}
          </span>
          {full && seat && (
            <Link to={seatPath(seat.id)}>
              <MapPin size={15} />
              {seat.name}
            </Link>
          )}
        </div>
      </div>
    </div>
  )
}
