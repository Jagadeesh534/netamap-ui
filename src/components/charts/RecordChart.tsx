import {
  BarChart,
  Bar,
  Line,
  LineChart,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Legend,
} from 'recharts'
import { useReducedMotion } from 'motion/react'
import { unavailable } from '../../utils/format'
type Series = [string, string]
interface Props {
  data: { year: number }[]
  series: Series[]
  line?: boolean
  unit?: string
}
export function RecordChart({ data, series, line, unit = '' }: Props) {
  const reduce = useReducedMotion()
  if (!data.length) return <p>{unavailable}</p>
  const Chart = line ? LineChart : BarChart
  return (
    <div className="chart">
      <ResponsiveContainer width="100%" height="100%" minWidth={0}>
        <Chart data={data} margin={{ top: 10, right: 16, bottom: 0, left: 0 }}>
          <CartesianGrid stroke="var(--line)" vertical={false} strokeDasharray="3 4" />
          <XAxis dataKey="year" tickLine={false} axisLine={false} tickMargin={8} />
          <YAxis axisLine={false} tickLine={false} unit={unit} width={48} />
          <Tooltip
            cursor={line ? { stroke: 'var(--line)' } : { fill: 'var(--surface)' }}
            contentStyle={{ background: 'var(--bg)', borderColor: 'var(--line)', borderRadius: 10 }}
          />
          {series.length > 1 && (
            <Legend iconType="circle" iconSize={8} wrapperStyle={{ paddingTop: 14 }} />
          )}
          {series.map(([key, name], i) => {
            const color =
              key === 'assets' || key === 'liabilities'
                ? 'var(--' + key + ')'
                : ['var(--assets)', 'var(--appeal)', 'var(--liabilities)'][i]
            const common = {
              name,
              dataKey: key,
              unit,
              isAnimationActive: !reduce,
              animationDuration: 750,
            }
            return line ? (
              <Line
                key={key}
                {...common}
                strokeWidth={3}
                stroke={color}
                dot={{ r: 4, fill: color }}
              />
            ) : (
              <Bar key={key} {...common} maxBarSize={48} fill={color} radius={[5, 5, 0, 0]} />
            )
          })}
        </Chart>
      </ResponsiveContainer>
    </div>
  )
}
