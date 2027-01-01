import { RecordChart } from '../../components/charts/RecordChart'
import { Facts } from '../../components/ui/Facts'
import type { FinancialDeclaration } from '../../types'
import { cash, unavailable } from '../../utils/format'
import { useText } from '../../store'
export function Declarations({ items }: { items: FinancialDeclaration[] }) {
  const t = useText()
  const data = items
    .map((a) => ({ ...a, assets: a.movable + a.immovable }))
    .sort((a, b) => a.year - b.year)
  const a = data.at(-1)
  if (!a) return <p>{unavailable}</p>
  return (
    <>
      <section className="box">
        <h2>
          {a.year} · {t('Declared finances', 'ఆర్థిక వివరాలు')}
        </h2>
        <Facts
          rows={[
            [
              t('Total declared assets', 'మొత్తం ఆస్తులు'),
              <span className="asset-value">{cash(a.assets)}</span>,
            ],
            [t('Movable assets', 'చరాస్తులు'), cash(a.movable)],
            [t('Immovable assets', 'స్థిరాస్తులు'), cash(a.immovable)],
            [
              t('Liabilities', 'అప్పులు'),
              <span className="liability-value">{cash(a.liabilities)}</span>,
            ],
            [t('Declared income', 'ఆదాయం'), cash(a.income)],
          ]}
        />
      </section>
      <div className="columns my-6">
        <section className="box">
          <h3>{t('Asset history', 'ఆస్తుల చరిత్ర')} · ₹ lakh</h3>
          <RecordChart data={data} series={[['assets', 'Assets']]} line />
        </section>
        <section className="box">
          <h3>{t('Assets and liabilities', 'ఆస్తులు, అప్పులు')} · ₹ lakh</h3>
          <RecordChart
            data={data}
            series={[
              ['assets', 'Assets'],
              ['liabilities', 'Liabilities'],
            ]}
          />
        </section>
      </div>
      <p>
        {t(
          'Figures reflect election-year declarations. Changes in value alone do not establish wrongdoing.',
          'ఆస్తుల విలువలో మార్పు మాత్రమే తప్పుకు ఆధారం కాదు.',
        )}
      </p>
    </>
  )
}
