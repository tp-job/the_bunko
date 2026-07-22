import type { FC } from 'react'
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts'
import type { CategoryDataPoint } from '../types/skill'

interface CategoryPieChartProps {
  data: CategoryDataPoint[]
  /** Label for the raw count, e.g. "skills". */
  unit?: string
}

const CategoryPieChart: FC<CategoryPieChartProps> = ({ data, unit = 'items' }) => {
  const total = data.reduce((sum, d) => sum + d.value, 0)

  return (
    <div className="flex flex-col items-center">
      {/* Donut */}
      <div className="relative w-48 h-48">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={56}
              outerRadius={80}
              dataKey="value"
              strokeWidth={0}
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip
              content={({ active, payload }) => {
                if (active && payload && payload.length) {
                  const d = payload[0].payload as CategoryDataPoint
                  return (
                    <div className="rounded-lg px-3 py-2 border border-white/10" style={{ backgroundColor: 'var(--color-surface-container-highest)', fontFamily: 'Space Grotesk, sans-serif' }}>
                      <p className="text-sm font-bold text-white">{d.name}</p>
                      <p className="text-xs text-[var(--color-on-surface-variant)]">{d.value} {unit}</p>
                    </div>
                  )
                }
                return null
              }}
            />
          </PieChart>
        </ResponsiveContainer>
        {/* Center label */}
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <span className="text-2xl font-black text-white" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            {total}
          </span>
          <span className="text-[10px] text-[var(--color-on-surface-variant)] font-bold uppercase" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            {unit}
          </span>
        </div>
      </div>

      {/* Legend */}
      <div className="w-full space-y-3 mt-6">
        {data.map((d) => (
          <div key={d.name} className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: d.color }} />
              <span className="text-sm text-white">{d.name}</span>
            </div>
            <span className="text-sm font-black text-white" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              {d.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default CategoryPieChart
