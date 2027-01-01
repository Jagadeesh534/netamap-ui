import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ChevronDown, ExternalLink } from 'lucide-react'
import type { LegalCase, Status } from '../../types'
import { date, unavailable } from '../../utils/format'
import { Facts } from '../../components/ui/Facts'
import { useText } from '../../store'
import { demo } from '../../services'
function Proceeding({ item: c }: { item: LegalCase }) {
  const [open, setOpen] = useState(false)
  return (
    <article className="box proceeding">
      <button aria-expanded={open} onClick={() => setOpen(!open)}>
        <span>
          <small>{c.reference}</small>
          {c.description}
        </span>
        <span className={'pill ' + c.status}>{c.status}</span>
        <ChevronDown size={18} style={{ transform: open ? 'rotate(180deg)' : '' }} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <h3 className="mt-6">Allegation</h3>
            <p>{c.allegation ?? unavailable}</p>
            <Facts
              rows={[
                ['Investigating authority', c.authority],
                ['Relevant legislation', c.legislation],
                ['Filing date', date(c.filed)],
                ['Court', c.court],
                ['Last verified', date(c.verified)],
              ]}
            />
            <h3 className="mt-5">Case timeline</h3>
            {c.timeline.map((e) => (
              <div className="career" key={e.date}>
                <em>{date(e.date)}</em>
                <p>{e.description}</p>
              </div>
            ))}
            {c.sources.map((s) => (
              <a className="source" key={s.url} href={s.url} target="_blank" rel="noreferrer">
                {s.name}
                <ExternalLink size={14} />
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </article>
  )
}
export function LegalRecords({ items }: { items: LegalCase[] | null }) {
  const [filter, setFilter] = useState(0)
  const t = useText()
  if (!items) return <p>{unavailable}</p>
  const status: Status[] = ['Pending', 'Conviction', 'Acquittal', 'Quashed', 'Appeal']
  const categories = [
    t('Declared criminal cases', 'ప్రకటిత క్రిమినల్ కేసులు'),
    t('Corruption-related proceedings', 'అవినీతి సంబంధిత విచారణలు'),
    t('Pending proceedings', 'పెండింగ్ కేసులు'),
    t('Convictions', 'శిక్షలు'),
    t('Acquittals', 'నిర్దోషిగా విడుదల'),
    t('Quashed proceedings', 'రద్దయిన కేసులు'),
    t('Appeals', 'అప్పీళ్లు'),
  ]
  const groups = [
    items,
    items.filter((c) => c.corruptionRelated),
    ...status.map((s) => items.filter((c) => c.status === s)),
  ]
  return (
    <>
      <p>
        {demo ? t('These examples are fictional. ', 'ఇవి కల్పిత ఉదాహరణలు. ') : ''}
        {t(
          'An allegation does not establish guilt. One case may appear in multiple categories.',
          'ఆరోపణ నేరాన్ని నిర్ధారించదు. ఒకే కేసు పలు వర్గాల్లో కనిపించవచ్చు.',
        )}
      </p>
      <div className="categories">
        {categories.map((name, i) => (
          <button aria-pressed={filter === i} key={name} onClick={() => setFilter(i)}>
            {name}
            <b>{groups[i].length}</b>
          </button>
        ))}
      </div>
      {groups[filter].length ? (
        groups[filter].map((c) => <Proceeding key={c.reference} item={c} />)
      ) : (
        <p>{t('No records in this category.', 'ఈ వర్గంలో రికార్డులు లేవు.')}</p>
      )}
    </>
  )
}
