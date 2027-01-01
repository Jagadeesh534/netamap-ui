import { SheetHandle } from './SheetHandle'
import { useState } from 'react'
import { useNavigate, useParams, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { ExplorerMap } from '../../components/maps/ExplorerMap'
import { HomePage } from '../../pages/HomePage'
import { StatePage } from '../../pages/StatePage'
import { DistrictPage } from '../../pages/DistrictPage'
import { NotFound } from '../../components/common/NotFound'
import { ap, districtPath, seatPath } from '../../routes/paths'
import { useDirectory } from '../../services'
export default function Geography() {
  const { states, districts, seats } = useDirectory()
  const [hover, setHover] = useState('')
  const [expanded, setExpanded] = useState(false)
  const navigate = useNavigate()
  const home = useLocation().pathname === '/'
  const { districtId } = useParams()
  const district = districts.find((d) => d.id === districtId)
  const covered = [...new Set(seats.map((s) => s.districtIds[0]))]
  const areas = covered.map((id) => districts.find((d) => d.id === id)!)
  const local = seats.filter((s) => district && s.districtIds.includes(district.id))
  const selection = { hover, onHover: setHover }
  if (districtId && (!district || !local.length)) return <NotFound />
  return (
    <main className={'geography ' + (!home ? 'browsing ' : '') + (expanded ? 'raised' : '')}>
      <ExplorerMap
        view={home ? 'india' : district ? 'seats' : 'districts'}
        regions={home ? states : district ? local : areas}
        {...selection}
        choose={(id) => navigate(home ? ap : district ? seatPath(id) : districtPath(id))}
      />
      <AnimatePresence mode="wait">
        <motion.div
          key={districtId || String(home)}
          className="side"
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -30 }}
          transition={{ duration: 0.32 }}
        >
          {!home && <SheetHandle expanded={expanded} setExpanded={setExpanded} />}
          {home ? (
            <HomePage />
          ) : district ? (
            <DistrictPage district={district} seats={local} {...selection} />
          ) : (
            <StatePage {...selection} available={covered} />
          )}
        </motion.div>
      </AnimatePresence>
    </main>
  )
}
