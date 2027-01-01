import { Link, useSearchParams } from 'react-router-dom'
import { useDirectory } from '../services'
import { PersonPicker } from '../features/comparison/PersonPicker'
import { details } from '../features/representatives/details'
import { cash, number, percent, unavailable } from '../utils/format'
import type { Representative } from '../types'
import { profilePath } from '../routes/paths'
import { useText } from '../store'
export default function ComparePage() {
  const { people, seats } = useDirectory()
  const [params, setParams] = useSearchParams()
  const t = useText()
  const a = people.find((p) => p.id === params.get('left')) ?? people[0]
  const b =
    people.find((p) => p.id === params.get('right') && p !== a) ??
    people.find((p) => p.constituencyId === a.constituencyId && p !== a) ??
    people.find((p) => p !== a)
  if (!a || !b) return <main className="page">{unavailable}</main>
  function values(p: Representative) {
    const { party, election, assets, declaration, attendance } = details(p)
    return [
      seats.find((s) => s.id === p.constituencyId)?.name,
      party?.name,
      p.term,
      p.education,
      percent(election?.share),
      number(election?.margin),
      <span className="asset-value">{cash(assets)}</span>,
      <span className="liability-value">{cash(declaration?.liabilities)}</span>,
      percent(attendance),
    ]
  }
  const rows = [
    t('Constituency', 'నియోజకవర్గం'),
    t('Political party', 'పార్టీ'),
    t('Tenure', 'పదవీకాలం'),
    t('Education', 'విద్య'),
    t('Vote share', 'ఓట్ల శాతం'),
    t('Winning margin', 'మెజారిటీ'),
    t('Declared assets', 'ఆస్తులు'),
    t('Liabilities', 'అప్పులు'),
    t('Average attendance', 'సగటు హాజరు'),
  ]
  const pair = [a, b]
  return (
    <main className="page comparison">
      <h1>{t('Compare representatives', 'ప్రతినిధులను పోల్చండి')}</h1>
      <p>
        {t(
          'Figures reflect each MLA’s winning election and term in office.',
          'ప్రతి ఎమ్మెల్యే గెలిచిన ఎన్నిక మరియు పదవీకాలం వివరాలు.',
        )}
      </p>
      <div className="pickers">
        {pair.map((p, i) => (
          <PersonPicker
            key={i}
            index={i + 1}
            value={p.id}
            exclude={pair[1 - i].id}
            change={(value) => setParams({ left: i ? a.id : value, right: i ? value : b.id })}
          />
        ))}
      </div>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>{t('Public record', 'వివరం')}</th>
              {pair.map((p) => (
                <th key={p.id}>
                  <Link to={profilePath(p.id)}>{p.name} ↗</Link>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={r}>
                <td>{r}</td>
                {pair.map((p) => (
                  <td key={p.id}>{values(p)[i] ?? unavailable}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  )
}
