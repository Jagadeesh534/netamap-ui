import { useSuspenseQuery } from '@tanstack/react-query'
import { loadMaps } from './maps'
export const demo = import.meta.env.VITE_USE_MOCK_DATA !== 'false'
async function load() {
  const maps = await loadMaps()
  const directory = demo
    ? await (await import('./mock')).mockDirectory(maps)
    : await (await import('./api')).remoteDirectory()
  return { ...directory, maps }
}
export function useDirectory() {
  return useSuspenseQuery({ queryKey: ['directory'], queryFn: load, staleTime: Infinity }).data
}
export function useProfile(id: string) {
  const { people } = useDirectory()
  return useSuspenseQuery({
    queryKey: ['profile', id],
    staleTime: Infinity,
    queryFn: async () => {
      if (demo) return people.find((p) => p.id === id) ?? null
      const { api } = await import('./api')
      const [person, cases, assets, elections] = await Promise.all([
        api.representative(id),
        api.cases(id),
        api.assets(id),
        api.elections(id),
      ])
      return { ...person, cases, assets, elections }
    },
  }).data
}
