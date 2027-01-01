import type { Maps } from '../maps'
import type { Representative, Directory } from '../../types'
import { areas, state, additionalDistricts } from '../../data/geography.json'
export async function mockDirectory(maps: Maps): Promise<Directory> {
  const response = await fetch('/demo/representatives.json')
  if (!response.ok) throw Error('Demo data unavailable')
  const people: Representative[] = await response.json()
  const districts = maps.districts.features.map(({ properties: p }) => ({
    ...p,
    overview: areas.find((x) => x.id === p.id)?.overview ?? '',
    stateId: state.id,
  }))
  const overlap: Record<string, string[]> = additionalDistricts
  const seats = areas.flatMap((area) =>
    area.seats.map((id) => {
      const seat = maps.seats.features.find((f) => f.properties.id === id)
      if (!seat) throw Error('Missing boundaries for ' + id)
      return { ...seat.properties, districtIds: [area.id, ...(overlap[id] ?? [])] }
    }),
  )
  return { states: [state], districts, seats, people }
}
