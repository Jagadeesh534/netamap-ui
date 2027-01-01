import { Declarations } from '../features/financial-records/Declarations'
import { Performance } from '../features/representatives/Performance'
import { LegalRecords } from '../features/legal-records/LegalRecords'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { BookOpen, GitCompareArrows, ExternalLink } from 'lucide-react'
import { Breadcrumbs } from '../components/common/Breadcrumbs'
import { Identity } from '../features/representatives/Identity'
import { Facts } from '../components/ui/Facts'
import { useProfile, useDirectory, demo } from '../services'
import { NotFound } from '../components/common/NotFound'
import { date, number, percent, unavailable } from '../utils/format'
import { useText } from '../store'
import { profilePath, seatPath } from '../routes/paths'
import type { Representative } from '../types'
const tabs = ['overview', 'career', 'finances', 'legal', 'performance', 'elections', 'sources']
function Elections({ person: p }: { person: Representative }) {
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            {['Election', 'Party', 'Result', 'Vote share', 'Margin (votes)'].map((h) => (
              <th key={h}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {p.elections.map((e) => (
            <tr key={e.year}>
              <td>{e.year}</td>
              <td>{e.party.name}</td>
              <td>
                <span className={'pill ' + (e.won ? 'current' : '')}>{e.won ? 'Won' : 'Lost'}</span>
              </td>
              <td>{percent(e.share)}</td>
              <td>{number(e.margin)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {!p.elections.length && unavailable}
    </div>
  )
}
export default function RepresentativePage() {
  const { representativeId } = useParams()
  const [params, setParams] = useSearchParams()
  const p = useProfile(representativeId!)
  const { seats } = useDirectory()
  const t = useText()
  const labels = [
    t('Overview', 'అవలోకనం'),
    t('Political career', 'రాజకీయ ప్రస్థానం'),
    t('Financial declarations', 'ఆర్థిక వివరాలు'),
    t('Legal records', 'న్యాయ రికార్డులు'),
    t('Assembly performance', 'సభ పనితీరు'),
    t('Election history', 'ఎన్నికల చరిత్ర'),
    t('Sources', 'మూలాలు'),
  ]
  const active = Math.max(0, tabs.indexOf(params.get('tab') ?? ''))
  const seat = seats.find((s) => s.id === p?.constituencyId)
  if (!p || !seat) return <NotFound />
  const wins = p.elections.filter((e) => e.won)
  return (
    <main className="page">
      <Breadcrumbs
        items={[
          [seat.name, seatPath(seat.id)],
          [p.name, profilePath(p.id)],
        ]}
      />
      <div className="title-row">
        <Identity person={p} full />
        <div className="flex flex-wrap gap-3">
          <Link to={'/compare?left=' + p.id} className="outline-btn">
            <GitCompareArrows size={17} />
            {t('Compare', 'పోల్చండి')}
          </Link>
          <button onClick={() => setParams({ tab: 'sources' })} className="outline-btn">
            <BookOpen size={17} />
            {labels[6]}
          </button>
        </div>
      </div>
      <p className="verified">
        {demo ? t('Fictional profile · ', 'కల్పిత ప్రొఫైల్ · ') : ''} {t('Last verified', 'చివరి ధృవీకరణ')}{' '}
        {date(p.verified)}
      </p>
      <div className="tabs">
        {tabs.map((key, i) => (
          <button
            ref={(el) => {
              if (el && active === i) {
                const row = el.parentElement!
                if (
                  el.offsetLeft < row.scrollLeft ||
                  el.offsetLeft + el.offsetWidth > row.scrollLeft + row.clientWidth
                )
                  row.scrollLeft = el.offsetLeft
              }
            }}
            key={key}
            aria-pressed={i === active}
            onClick={() => setParams({ tab: key })}
          >
            {labels[i]}
            {active === i && <motion.i layoutId="tab" />}
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.section
          key={active}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.17 }}
        >
          {active === 0 && (
            <div className="box">
              <h2>{t('Biography', 'జీవిత చరిత్ర')}</h2>
              <p className="max-w-3xl">{p.bio || unavailable}</p>
              <Facts
                rows={[
                  [t('Age', 'వయసు'), p.age],
                  [t('Education', 'విద్య'), p.education],
                  [t('Profession', 'వృత్తి'), p.profession],
                  [t('Political experience', 'రాజకీయ అనుభవం'), p.term],
                  [t('Elections contested', 'పోటీ చేసిన ఎన్నికలు'), p.elections.length],
                  [t('Elections won', 'గెలిచిన ఎన్నికలు'), wins.length],
                ]}
              />
            </div>
          )}
          {active === 1 && (
            <section className="box">
              <h2>{labels[1]}</h2>
              {p.elections.map((e) => (
                <div className="career" key={e.year}>
                  <em>{e.year}</em>
                  <div>
                    {e.won ? 'Elected MLA for ' : 'Contested the assembly election in '}
                    {seat.name}
                    <p>
                      {e.party.name}
                      {e.won ? ' · ' + p.term : ''}
                    </p>
                  </div>
                </div>
              ))}
            </section>
          )}
          {active === 2 && <Declarations items={p.assets} />}
          {active === 3 && <LegalRecords items={p.cases} />}
          {active === 4 && <Performance person={p} />}
          {active === 5 && <Elections person={p} />}
          {active === 6 && (
            <section className="box">
              <h2>{labels[6]}</h2>
              {demo && (
                <p>
                  All people, election results, dates, declarations and proceedings in this demo are
                  fictional. Any resemblance to a real person is coincidental.
                </p>
              )}
              {p.sources.map((s) => (
                <a key={s.url} className="source" target="_blank" rel="noreferrer" href={s.url}>
                  {s.name}
                  <ExternalLink size={15} />
                </a>
              ))}
              <Link className="source" to="/about#maps">
                Geography and attribution
              </Link>
            </section>
          )}
        </motion.section>
      </AnimatePresence>
    </main>
  )
}
