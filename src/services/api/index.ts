import axios from 'axios'
import type {
  State,
  District,
  Constituency,
  Representative,
  Directory,
  LegalCase,
  FinancialDeclaration,
  ElectionResult,
} from '../../types'
const http = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api/v1',
  timeout: 12000,
})
const get = <T>(path: string) => http.get<T>(path).then((r) => r.data)
const rep = (id: string) => '/representatives/' + encodeURIComponent(id)
export const api = {
  states: () => get<State[]>('/states'),
  districts: (id: string) => get<District[]>('/states/' + id + '/districts'),
  seats: (id: string) => get<Constituency[]>('/districts/' + id + '/constituencies'),
  people: (id: string) => get<Representative[]>('/constituencies/' + id + '/representatives'),
  representative: (id: string) => get<Representative>(rep(id)),
  cases: (id: string) => get<LegalCase[]>(rep(id) + '/cases'),
  assets: (id: string) => get<FinancialDeclaration[]>(rep(id) + '/assets'),
  elections: (id: string) => get<ElectionResult[]>(rep(id) + '/elections'),
}
export async function remoteDirectory(): Promise<Directory> {
  const states = await api.states()
  const districts = await api.districts('andhra-pradesh')
  const groups = await Promise.all(districts.map((d) => api.seats(d.id)))
  const seats = Array.from(new Map(groups.flat().map((s) => [s.id, s])).values())
  const people = (await Promise.all(seats.map((s) => api.people(s.id)))).flat()
  return { states, districts, seats, people }
}
