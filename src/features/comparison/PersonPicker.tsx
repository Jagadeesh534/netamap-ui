import { useDirectory } from '../../services'
import { useText } from '../../store'
type Props = { value: string; exclude: string; index: number; change: (value: string) => void }
export function PersonPicker({ value, exclude, index, change }: Props) {
  const { people, seats } = useDirectory()
  const t = useText()
  return (
    <label className="picker">
      {t('Representative', 'ప్రతినిధి')} {index}
      <select value={value} onChange={(e) => change(e.target.value)}>
        {seats.map((seat) => (
          <optgroup key={seat.id} label={seat.name}>
            {people
              .filter((p) => p.constituencyId === seat.id)
              .map((p) => (
                <option key={p.id} value={p.id} disabled={p.id === exclude}>
                  {p.name} · {p.term}
                </option>
              ))}
          </optgroup>
        ))}
      </select>
    </label>
  )
}
