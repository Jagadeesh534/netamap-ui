// Build reproducible fictional examples. No scraped personal data or real parties.
import { readFileSync, writeFileSync } from 'node:fs'
const { areas } = JSON.parse(readFileSync('src/data/geography.json', 'utf8'))
const first =
  'Ananya Kiran Satya Neeraja Vamsi Meera Aravind Divya Sandeep Padma Lalitha Nikhil Ravi Sindhu Harini'.split(
    ' ',
  )
const last = 'Velanuri Navatala Chirumalli Taraveli Nandavolu Sirivanka Amaravalli'.split(' ')
const parties = [
  { id: 'pva', short: 'PVA', name: 'People’s Voice Alliance', color: '#2dd4bf' },
  { id: 'jspa', short: 'JSPa', name: 'Jana Seva Parishad', color: '#82aaff' },
  { id: 'apl', short: 'APL', name: 'Andhra Progress League', color: '#f4b860' },
  { id: 'sdf', short: 'SDF', name: 'Social Development Forum', color: '#b49aff' },
]
const examples = JSON.parse(readFileSync('public/demo/proceedings.json', 'utf8'))
function legalExamples(index, year) {
  if (index % 7 === 6) return null
  if (index % 4 === 2) return []
  return Array.from({ length: index % 5 === 0 ? 2 : 1 }, (_, j) => {
    const { update, ...example } = examples[(index + j) % examples.length]
    const filed = year - 1 + '-04-03'
    return {
      ...example,
      reference: 'DEMO/' + year + '/' + index + '-' + (j + 1),
      filed,
      court: 'Model District Court (fictional)',
      verified: '2026-01-15',
      timeline: [
        { date: filed, description: 'Complaint received and registered.' },
        { date: year + '-02-10', description: update },
      ],
      sources: [{ name: 'Sample case register (fictional JSON)', url: '/demo/proceedings.json' }],
    }
  })
}
const people = []
const source = { name: 'Fictional electoral register (JSON)', url: '/demo/representatives.json' }
for (const [index, constituencyId] of areas.flatMap((area) => area.seats).entries()) {
  for (let n = 0; n < 5; n++) {
    const i = index * 5 + n
    const name = first[i % 15] + ' ' + last[(i * 3) % 7]
    const id = constituencyId + '-' + (2024 - n * 5)
    const party = parties[(index + n) % 4]
    const year = 2024 - n * 5
    const term = year + ' – ' + (n ? year + 5 : 'Present')
    const profession = ['Civil engineer', 'Teacher', 'Agriculturist', 'Advocate', 'Physician'][
      (i * 7) % 5
    ]
    const education = ['B.Tech, Civil Engineering', 'M.Ed', 'B.Sc, Agriculture', 'LL.B', 'MBBS'][
      (i * 7) % 5
    ]
    const interest = [
      'safe drinking water',
      'public transport',
      'school facilities',
      'coastal livelihoods',
      'primary healthcare',
      'irrigation',
      'community libraries',
    ][i % 7]
    const bio =
      name +
      ' began working with community groups on ' +
      interest +
      '. During the ' +
      year +
      ' assembly term, ' +
      name.split(' ')[0] +
      ' represented ' +
      constituencyId.replaceAll('-', ' ').replace(/\b\w/g, (c) => c.toUpperCase()) +
      ' as a member of the ' +
      party.name +
      '.'
    const elections = [],
      assets = []
    for (let j = 0; j <= Math.min(3, 4 - n); j++) {
      const won = j === 0
      const share = won
        ? +(44 + ((i * 3.17) % 14)).toFixed(1)
        : +(7 + ((i * 4.7 + j * 3) % 6)).toFixed(1)
      const margin = won
        ? Math.round(1800 + ((i * 5613 + 7623) % 29500) + (i % 17))
        : -(1800 + i * 54 + j * 1604)
      elections.push({
        representativeId: id,
        constituencyId,
        party,
        year: year - 5 * j,
        share,
        margin,
        won,
      })
      const base = 30 + ((i * 31) % 560)
      assets.push({
        year: year - 5 * j,
        movable: Math.round(base * 0.43 * (1 - j * 0.16)),
        immovable: Math.round(base * (1 - j * 0.21)),
        liabilities: Math.round((base * 0.12 + 4) * (1 - j * 0.11)),
        income: Math.round((7 + base * 0.06) * (1 - j * 0.12)),
      })
    }
    const performance = Array.from({ length: n ? 5 : 2 }, (_, k) => ({
      year: year + k,
      attendance: 69 + ((i * 17 + k * 8 + 14) % 31),
      questions: 17 + ((i * 13 + k * 4) % 32),
      debates: 4 + ((i * 7 + k * 19) % 22),
      bills: (1 + i + k) % 5,
    }))
    people.push({
      id,
      name,
      age: 42 + n * 4 + (i % 16),
      profession,
      education,
      term,
      bio,
      current: n === 0,
      constituencyId,
      verified: '2026-01-15',
      sources: [source],
      elections,
      assets,
      performance,
      cases: legalExamples(i, year),
    })
  }
}
writeFileSync('public/demo/representatives.json', JSON.stringify(people, null, 2) + '\n')
