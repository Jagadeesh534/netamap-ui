import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'motion/react'
import { MapPin, Search, UserRound, CornerDownLeft, X } from 'lucide-react'
import { useDirectory } from '../../services'
import { usePrefs, useSearch, useText } from '../../store'
import { ap, districtPath, profilePath, seatPath } from '../../routes/paths'
export function Spotlight() {
  const show = useSearch((s) => s.show)
  const { recent, remember } = usePrefs()
  const { states, districts, seats, people, maps } = useDirectory()
  const t = useText()
  const navigate = useNavigate()
  const dialog = useRef<HTMLDialogElement>(null)
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)
  const [notice, setNotice] = useState('')
  const q = query.toLowerCase().trim()
  const groups = [
    t('States & union territories', 'రాష్ట్రాలు, కేంద్రపాలిత ప్రాంతాలు'),
    t('Districts', 'జిల్లాలు'),
    t('Constituencies', 'నియోజకవర్గాలు'),
    t('Current MLAs', 'ప్రస్తుత ఎమ్మెల్యేలు'),
    t('Former MLAs', 'మాజీ ఎమ్మెల్యేలు'),
  ]
  const all = [
    ...maps.india.features
      .filter((f) => !f.properties.id.startsWith('disputed'))
      .map(({ properties: r }) => ({
        name: r.name,
        url: states.some((s) => s.id === r.id) ? ap : '',
        detail: 'India',
        group: 0,
      })),
    ...districts.map((d) => ({
      name: d.name,
      url: seats.some((s) => s.districtIds[0] === d.id) ? districtPath(d.id) : '',
      detail: 'Andhra Pradesh',
      group: 1,
    })),
    ...seats.map((s) => ({
      name: s.name,
      url: seatPath(s.id),
      detail: districts.find((d) => d.id === s.districtIds[0])?.name,
      group: 2,
    })),
    ...people.map((p) => ({
      name: p.name,
      url: profilePath(p.id),
      detail: seats.find((s) => s.id === p.constituencyId)?.name,
      group: p.current ? 3 : 4,
    })),
  ]
  const matches = q
    ? all.filter((r) => r.name.toLowerCase().includes(q)).sort((a, b) => a.group - b.group)
    : recent.flatMap((url) => all.filter((r) => r.url === url))
  const results = q || matches.length ? matches : all.filter((r) => r.url).slice(0, 7)
  useEffect(() => {
    const el = dialog.current!
    el.showModal()
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      el.close()
      document.body.style.overflow = previous
    }
  }, [])
  useEffect(() => {
    dialog.current?.querySelector('[aria-selected=true]')?.scrollIntoView({ block: 'nearest' })
  }, [active, query])
  function choose(i: number) {
    const result = results[i]
    if (!result) return
    if (!result.url) {
      setNotice(result.name + ' · ' + t('Coming soon', 'త్వరలో'))
      return
    }
    remember(result.url)
    show(false)
    navigate(result.url)
  }
  return (
    <dialog
      aria-label="Global search"
      ref={dialog}
      onCancel={() => show(false)}
      onClick={(e) => {
        if (e.target === dialog.current) show(false)
      }}
      onKeyDown={(e) => {
        if (e.key === 'Enter' && e.target instanceof HTMLInputElement) {
          e.preventDefault()
          choose(active)
        }
        if ((e.key === 'ArrowDown' || e.key === 'ArrowUp') && results.length) {
          e.preventDefault()
          setActive((active + (e.key === 'ArrowDown' ? 1 : -1) + results.length) % results.length)
          setNotice('')
        }
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: -14 }}
        animate={{ opacity: 1, y: 0 }}
        className="spotlight"
      >
        <div className="query">
          <Search size={21} />
          <input
            autoFocus
            role="combobox"
            aria-label="Global search"
            aria-expanded
            aria-controls="results"
            aria-activedescendant={results.length ? 'hit-' + active : undefined}
            placeholder={t(
              'Search state, district, constituency or MLA',
              'రాష్ట్రం, జిల్లా, నియోజకవర్గం లేదా ఎమ్మెల్యే',
            )}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
              setActive(0)
              setNotice('')
            }}
          />
          <button aria-label="Close search" onClick={() => show(false)}>
            <X size={18} />
          </button>
        </div>
        <div className="hits" role="listbox" id="results">
          {!q && (
            <h3>
              {matches.length
                ? t('Recent searches', 'ఇటీవలి శోధనలు')
                : t('Explore Andhra Pradesh', 'ఆంధ్రప్రదేశ్‌ను అన్వేషించండి')}
            </h3>
          )}
          {!results.length && (
            <p className="p-6 text-center">{t('No matches found', 'ఫలితాలు లేవు')}</p>
          )}
          {results.map((r, i) => (
            <div key={r.group + r.name}>
              {q && r.group !== results[i - 1]?.group && <h3>{groups[r.group]}</h3>}
              <button
                role="option"
                tabIndex={-1}
                id={'hit-' + i}
                aria-selected={active === i}
                onPointerMove={() => setActive(i)}
                onClick={() => choose(i)}
              >
                {r.group >= 3 ? <UserRound size={17} /> : <MapPin size={17} />}
                <span>
                  {r.name}
                  <small>
                    {r.detail}
                    {!r.url && t(' · Coming soon', ' · త్వరలో')}
                  </small>
                </span>
                {active === i && <CornerDownLeft size={16} />}
              </button>
            </div>
          ))}
        </div>
        <div className="search-help" role="status">
          {notice ||
            t(
              '↑ ↓   Navigate       ↵   Open       Esc   Close',
              '↑ ↓   ఎంచుకోండి       ↵   తెరవండి       Esc   మూసివేయండి',
            )}
        </div>
      </motion.div>
    </dialog>
  )
}
