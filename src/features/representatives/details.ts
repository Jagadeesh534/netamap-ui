import type { Representative } from '../../types'
export function details(p: Representative) {
  const election = p.elections.find((e) => e.won)
  const declaration = p.assets.find((a) => a.year === election?.year)
  const assets =
    declaration && declaration.immovable != null && declaration.movable != null
      ? declaration.immovable + declaration.movable
      : undefined
  const attendance = p.performance.length
    ? Math.round(p.performance.reduce((n, s) => n + s.attendance, 0) / p.performance.length)
    : undefined
  return { election, party: election?.party, declaration, assets, attendance }
}
