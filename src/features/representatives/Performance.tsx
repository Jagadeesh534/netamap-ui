import { RecordChart } from '../../components/charts/RecordChart'
import { Facts } from '../../components/ui/Facts'
import type { Representative } from '../../types'
import { percent, unavailable } from '../../utils/format'
import { details } from './details'
import { useText } from '../../store'
export function Performance({ person }: { person: Representative }) {
  const t = useText()
  const data = person.performance
  if (!data.length) return <p>{unavailable}</p>
  const total = (key: 'questions' | 'debates' | 'bills') => data.reduce((sum, x) => sum + x[key], 0)
  return (
    <>
      <section className="box">
        <h2>
          {t('Assembly activity', 'సభ కార్యకలాపాలు')} · {data[0].year} – {data.at(-1)?.year}
        </h2>
        <Facts
          rows={[
            [t('Average attendance', 'సగటు హాజరు'), percent(details(person).attendance)],
            [t('Questions raised', 'ప్రశ్నలు'), total('questions')],
            [t('Debates participated in', 'చర్చలు'), total('debates')],
            [t('Bills introduced', 'బిల్లులు'), total('bills')],
          ]}
        />
      </section>
      <div className="columns my-6">
        <section className="box">
          <h3>{t('Participation', 'పాల్గొన్న వివరాలు')}</h3>
          <RecordChart
            data={data}
            series={[
              ['questions', 'Questions'],
              ['debates', 'Debates'],
              ['bills', 'Bills'],
            ]}
          />
        </section>
        <section className="box">
          <h3>{t('Attendance', 'హాజరు')}</h3>
          <RecordChart data={data} series={[['attendance', 'Attendance']]} unit="%" line />
        </section>
      </div>
    </>
  )
}
