import type { FC } from 'react'
import type { StatData } from '../types/skill'

interface StatCardProps {
  stat: StatData
}

const colorMap = {
  primary: { bg: 'rgba(230,253,84,0.1)', text: 'var(--color-primary)' },
  secondary: { bg: 'rgba(248,212,254,0.1)', text: 'var(--color-secondary)' },
  error: { bg: 'rgba(255,115,81,0.1)', text: 'var(--color-error)' },
} as const

const StatCard: FC<StatCardProps> = ({ stat }) => {
  const colors = colorMap[stat.color]

  return (
    <div
      className="p-6 rounded-xl transition-colors"
      style={{ backgroundColor: 'var(--color-surface-container-low)' }}
    >
      <div className="flex justify-between items-start mb-4">
        <div className="p-2 rounded-lg" style={{ backgroundColor: colors.bg }}>
          <span className="material-symbols-outlined" style={{ color: colors.text, fontSize: '22px' }} aria-hidden="true">
            {stat.icon}
          </span>
        </div>
        <span className="font-headline text-[10px] font-bold uppercase tracking-widest text-white/30">
          {stat.meta}
        </span>
      </div>
      <p className="font-headline text-xs font-bold uppercase tracking-widest mb-1 text-[var(--color-on-surface-variant)]">
        {stat.label}
      </p>
      <h3 className="font-headline text-3xl font-black text-white tracking-tight">
        {stat.value}
      </h3>
    </div>
  )
}

export default StatCard
