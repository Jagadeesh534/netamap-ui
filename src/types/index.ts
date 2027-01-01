export interface Region {
  id: string
  name: string
}
export interface State extends Region {
  overview: string
}
export interface District extends Region {
  stateId: string
  overview: string
}
export interface Constituency extends Region {
  districtIds: string[]
}
export interface PoliticalParty extends Region {
  color: string
  short: string
}
export interface Election {
  year: number
  constituencyId: string
}
export interface ElectionResult extends Election {
  representativeId: string
  share: number
  margin: number
  won: boolean
  party: PoliticalParty
}
export interface FinancialDeclaration {
  year: number
  movable: number
  immovable: number
  liabilities: number
  income: number
}
export interface CaseTimelineEvent {
  date: string
  description: string
}
export interface DataSource {
  name: string
  url: string
}
export type Status = 'Pending' | 'Conviction' | 'Acquittal' | 'Quashed' | 'Appeal'
export interface LegalCase {
  reference: string
  description: string
  allegation: string
  authority: string
  legislation: string
  filed: string
  court: string
  status: Status
  corruptionRelated: boolean
  timeline: CaseTimelineEvent[]
  sources: DataSource[]
  verified: string
}
export interface AssemblyPerformance {
  attendance: number
  questions: number
  debates: number
  bills: number
  year: number
}
export interface Representative extends Region {
  constituencyId: string
  current: boolean
  age: number
  education: string
  profession: string
  bio: string
  verified: string
  sources: DataSource[]
  elections: ElectionResult[]
  assets: FinancialDeclaration[]
  cases: LegalCase[] | null
  performance: AssemblyPerformance[]
  term: string
}
export interface Directory {
  states: State[]
  districts: District[]
  seats: Constituency[]
  people: Representative[]
}
