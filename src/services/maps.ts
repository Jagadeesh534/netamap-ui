import type { FeatureCollection, MultiPolygon, Polygon } from 'geojson'
import type { Region } from '../types'
export type Layer = FeatureCollection<Polygon | MultiPolygon, Region>
async function layer(name: string): Promise<Layer> {
  const res = await fetch('/maps/' + name + '.json')
  if (!res.ok) throw Error('Map unavailable')
  return res.json()
}
export async function loadMaps() {
  const [india, districts, seats] = await Promise.all(['india', 'districts', 'seats'].map(layer))
  return { india, districts, seats }
}
export type Maps = Awaited<ReturnType<typeof loadMaps>>
