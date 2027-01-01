import { RegionPanel, type Selection } from '../features/geography/RegionPanel'
import { ap, districtPath, seatPath } from '../routes/paths'
import { useDirectory } from '../services'
import type { District, Constituency } from '../types'
import { useText } from '../store'
export function DistrictPage({
  district,
  seats,
  ...props
}: Selection & { district: District; seats: Constituency[] }) {
  const { people } = useDirectory()
  const t = useText()
  return (
    <RegionPanel
      {...props}
      items={[
        [t('Andhra Pradesh', 'ఆంధ్రప్రదేశ్'), ap],
        [district.name, districtPath(district.id)],
      ]}
      description={t(district.overview, 'ఈ జిల్లాలోని అసెంబ్లీ నియోజకవర్గాలను ఎంచుకోండి.')}
      metrics={[
        [t('Assembly constituencies', 'అసెంబ్లీ నియోజకవర్గాలు'), seats.length],
        [
          t('MLA profiles', 'ఎమ్మెల్యేలు'),
          people.filter((p) => seats.some((s) => s.id === p.constituencyId)).length,
        ],
      ]}
      data={seats}
      available={seats.map((s) => s.id)}
      url={seatPath}
      placeholder={t('Search constituencies', 'నియోజకవర్గాలను వెతకండి')}
    />
  )
}
