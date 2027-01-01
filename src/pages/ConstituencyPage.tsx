import { ArrowUpRight, GitCompareArrows } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { Breadcrumbs } from '../components/common/Breadcrumbs'
import { useDirectory } from '../services'
import { useText } from '../store'
import { Identity } from '../features/representatives/Identity'
import { details } from '../features/representatives/details'
import { Facts } from '../components/ui/Facts'
import { RecordChart } from '../components/charts/RecordChart'
import { Timeline } from '../features/elections/Timeline'
import { NotFound } from '../components/common/NotFound'
import { ap, districtPath, profilePath, seatPath } from '../routes/paths'
import { cash, number, percent } from '../utils/format'
export default function ConstituencyPage() {
  const { seatId } = useParams()
  const { seats, people, districts } = useDirectory()
  const seat = seats.find((s) => s.id === seatId)
  const areas = seat?.districtIds.map((id) => districts.find((d) => d.id === id)!)
  const district = areas?.[0]
  const winners = people
    .filter((p) => p.constituencyId === seatId)
    .sort((a, b) => (details(b).election?.year ?? 0) - (details(a).election?.year ?? 0))
  const current = winners.find((p) => p.current)
  const t = useText()
  if (!seat || !district || !current) return <NotFound />
  const { election, declaration, assets } = details(current)
  return (
    <main className="page">
      <Breadcrumbs
        items={[
          [t('Andhra Pradesh', 'ఆంధ్రప్రదేశ్'), ap],
          [district.name, districtPath(district.id)],
          [seat.name, seatPath(seat.id)],
        ]}
      />
      <div className="title-row">
        <div>
          <h1>{seat.name}</h1>
          <p>
            {t('Assembly constituency', 'అసెంబ్లీ నియోజకవర్గం')} · {areas.map((a) => a.name).join(' / ')}
          </p>
        </div>
        <Link
          className="outline-btn"
          to={'/compare?left=' + current.id + '&right=' + (winners[1]?.id ?? '')}
        >
          <GitCompareArrows size={18} />
          {t('Compare representatives', 'ప్రతినిధులను పోల్చండి')}
        </Link>
      </div>
      <div className="columns">
        <section className="box">
          <Identity person={current} />
          <Facts
            rows={[
              [t('Age', 'వయసు'), current.age],
              [t('Education', 'విద్య'), current.education],
              [t('Election year', 'ఎన్నికల సంవత్సరం'), election?.year],
              [t('Winning margin', 'మెజారిటీ'), number(election?.margin)],
              [t('Vote share', 'ఓట్ల శాతం'), percent(election?.share)],
              [
                t('Declared assets', 'ప్రకటిత ఆస్తులు'),
                <span className="asset-value">{cash(assets)}</span>,
              ],
              [
                t('Liabilities', 'అప్పులు'),
                <span className="liability-value">{cash(declaration?.liabilities)}</span>,
              ],
            ]}
          />
          <Link className="primary" to={profilePath(current.id)}>
            {t('View full profile', 'పూర్తి వివరాలు')}
            <ArrowUpRight size={17} />
          </Link>
        </section>
        <section className="box">
          <h2>{t('Current & former MLAs', 'ప్రస్తుత, మాజీ ఎమ్మెల్యేలు')}</h2>
          <Timeline people={winners} />
        </section>
      </div>
      <section className="box mt-6">
        <h2>{t('Winning vote share', 'విజేత ఓట్ల శాతం')}</h2>
        <RecordChart
          data={winners.flatMap((p) => p.elections.filter((e) => e.won)).reverse()}
          series={[['share', 'Vote share']]}
          unit="%"
        />
      </section>
    </main>
  )
}
