import { Link, useSearchParams } from 'react-router-dom'
import { ArrowUpRight, Search } from 'lucide-react'
import { useDirectory } from '../services'
import { useText } from '../store'
import { profilePath } from '../routes/paths'
import { details } from '../features/representatives/details'
import { Portrait } from '../features/representatives/Identity'
export default function RepresentativesPage() {
  const { seats, people } = useDirectory()
  const [params, setParams] = useSearchParams()
  const q = params.get('q') ?? ''
  const group = params.get('group') ?? 'current'
  const t = useText()
  function filter(key: string, value: string) {
    const next = new URLSearchParams(params)
    next.set(key, value)
    setParams(next, { replace: true })
  }
  const matches = people.filter(
    (p) =>
      (group === 'all' || p.current === (group === 'current')) &&
      (p.name + ' ' + p.constituencyId.replaceAll('-', ' ') + ' ' + details(p).party?.name)
        .toLowerCase()
        .includes(q.trim().toLowerCase()),
  )
  return (
    <main className="page">
      <h1>{t('Representatives', 'ప్రతినిధులు')}</h1>
      <p>
        {t('Andhra Pradesh', 'ఆంధ్రప్రదేశ్')} · {matches.length} {t('profiles', 'ప్రొఫైల్స్')}
      </p>
      <div className="directory-filters">
        <label className="filter">
          <Search size={18} />
          <input
            type="search"
            value={q}
            placeholder={t('Search by name, party or constituency', 'పేరు, పార్టీ లేదా నియోజకవర్గం')}
            onChange={(e) => filter('q', e.target.value)}
          />
        </label>
        <select
          aria-label="MLA status"
          value={group}
          onChange={(e) => filter('group', e.target.value)}
        >
          <option value="current">{t('Current MLAs', 'ప్రస్తుత ఎమ్మెల్యేలు')}</option>
          <option value="former">{t('Former MLAs', 'మాజీ ఎమ్మెల్యేలు')}</option>
          <option value="all">{t('All representatives', 'అందరు ప్రతినిధులు')}</option>
        </select>
      </div>
      <div className="people-grid">
        {matches.map((p) => (
          <Link key={p.id} to={profilePath(p.id)}>
            <Portrait />
            <div>
              <b>{p.name}</b>
              <small>{seats.find((s) => s.id === p.constituencyId)?.name}</small>
              <small>
                {details(p).party?.short} · {p.term}
              </small>
            </div>
            <ArrowUpRight size={17} />
          </Link>
        ))}
      </div>
      {!matches.length && <p>{t('No matches found', 'ఫలితాలు లేవు')}</p>}
    </main>
  )
}
