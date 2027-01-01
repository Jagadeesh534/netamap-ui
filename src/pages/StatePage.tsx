import { RegionPanel, type Selection } from '../features/geography/RegionPanel'
import { ap, districtPath } from '../routes/paths'
import { useDirectory } from '../services'
import { useText } from '../store'
export function StatePage(props: Selection & { available: string[] }) {
  const { states, districts, seats, people } = useDirectory()
  const t = useText()
  const state = states.find((s) => s.id === 'andhra-pradesh')!
  const rank = (id: string) =>
    props.available.indexOf(id) < 0 ? Infinity : props.available.indexOf(id)
  return (
    <RegionPanel
      {...props}
      items={[[t(state.name, 'ఆంధ్రప్రదేశ్'), ap]]}
      description={t(
        state.overview,
        'భారతదేశ ఆగ్నేయ తీరంలో తూర్పు కనుమల నుండి బంగాళాఖాతం వరకు ఆంధ్రప్రదేశ్ విస్తరించి ఉంది.',
      )}
      metrics={[
        [t('Districts (2023)', 'జిల్లాలు (2023)'), districts.length],
        [t('Seats covered', 'నియోజకవర్గాలు'), seats.length],
        [t('MLA profiles', 'ఎమ్మెల్యేలు'), people.length],
      ]}
      data={[...districts].sort((a, b) => rank(a.id) - rank(b.id) || a.name.localeCompare(b.name))}
      url={districtPath}
      placeholder={t('Search districts', 'జిల్లాలను వెతకండి')}
    />
  )
}
