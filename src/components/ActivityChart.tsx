import type { FC } from 'react'
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from 'recharts'
import type { TooltipContentProps } from 'recharts'
import type { NameType, ValueType } from 'recharts/types/component/DefaultTooltipContent'
import type { ChartDataPoint } from '../types/skill'

interface ActivityChartProps {
  data: ChartDataPoint[]
}

const CustomTooltip = ({ active, payload, label }: TooltipContentProps<ValueType, NameType>) => {
  if (active && payload && payload.length) {
    return (
      <div className="rounded-lg px-4 py-3 border border-white/10" style={{ backgroundColor: 'var(--color-surface-container-highest)' }}>
        <p className="text-white/60 text-[10px] uppercase tracking-widest font-bold mb-2">{label}</p>
        {payload.map((p) => (
          <p key={String(p.dataKey)} className="text-sm font-bold" style={{ color: p.fill }}>
            {p.name}: {p.value}
          </p>
        ))}
      </div>
    )
  }
  return null
}

const ActivityChart: FC<ActivityChartProps> = ({ data }) => {
  return (
    <div className="w-full h-64">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }} barGap={4}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
          <XAxis
            dataKey="month"
            tick={{ fill: '#ababab', fontSize: 10, fontWeight: 700 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fill: '#ababab', fontSize: 10 }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip content={CustomTooltip} cursor={{ fill: 'rgba(255,255,255,0.03)' }} />
          <Legend
            wrapperStyle={{ paddingTop: '16px', fontSize: '10px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#ababab' }}
          />
          <Bar dataKey="skills" name="Skills" fill="#e6fd54" radius={[4, 4, 0, 0]} />
          <Bar dataKey="prompts" name="Prompts" fill="#f8d4fe" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}

export default ActivityChart
