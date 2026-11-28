import { useMemo, type FC } from 'react'
import { Link } from 'react-router-dom'
import { computeDashboardStats, computeMonthlyAdditions, skillCategoryBreakdown } from '../data/dashboardStats'
import { skills } from '../data/skill_data'
import { prompts } from '../data/prompts'
import StatCard from '../components/StatCard'
import PageShell from '../layouts/PageShell'
import ActivityChart from '../components/ActivityChart'
import CategoryPieChart from '../components/CategoryPieChart'
import LiveClock from '../components/LiveClock'
import { Badge } from '../components/ui/badge'
import { ArrowRight } from 'lucide-react'

const RECENT_COUNT = 5

const DashboardPage: FC = () => {
  // Computed on render so the "Added (30d)" stat stays accurate as real time passes.
  const stats = useMemo(() => computeDashboardStats(), [])
  const monthlyAdditions = useMemo(() => computeMonthlyAdditions(), [])
  const recentSkills = skills.slice(0, RECENT_COUNT) // already sorted newest-first by dateAdded

  return (
    <PageShell width="wide" className="space-y-8">

      {/* Live status line */}
      <div className="flex items-center justify-between">
        <p className="text-white/40 text-sm">
          Every number below is computed from {skills.length} skill summaries and {prompts.length} prompt
          files in this repo — nothing here is simulated.
        </p>
        <LiveClock className="font-mono text-xs text-white/50 flex-shrink-0" />
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <StatCard key={stat.label} stat={stat} />
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Activity Bar Chart */}
        <div className="lg:col-span-2 rounded-xl p-8" style={{ backgroundColor: 'var(--color-surface-container-low)' }}>
          <div className="flex items-center gap-2 mb-1">
            <span className="material-symbols-outlined text-sm" style={{ color: 'var(--color-primary)' }} aria-hidden="true">show_chart</span>
            <h2 className="font-headline text-xl font-black text-white">Additions Over Time</h2>
          </div>
          <p className="text-[var(--color-on-surface-variant)] text-sm mb-8">
            Skills and prompts grouped by the month each one was added
          </p>
          {monthlyAdditions.length > 0 ? (
            <ActivityChart data={monthlyAdditions} />
          ) : (
            <p className="text-white/30 text-sm py-16 text-center">No dated content yet.</p>
          )}
        </div>

        {/* Category Donut */}
        <div className="rounded-xl p-8 flex flex-col" style={{ backgroundColor: 'var(--color-surface-container-low)' }}>
          <div className="flex items-center gap-2 mb-1">
            <span className="material-symbols-outlined text-sm" style={{ color: 'var(--color-secondary)' }} aria-hidden="true">pie_chart</span>
            <h2 className="font-headline text-xl font-black text-white">By Category</h2>
          </div>
          <p className="text-[var(--color-on-surface-variant)] text-sm mb-6">Skill library breakdown</p>
          <CategoryPieChart data={skillCategoryBreakdown} unit="skills" />
        </div>
      </div>

      {/* Recently Added Skills */}
      <section className="rounded-xl overflow-hidden" style={{ backgroundColor: 'var(--color-surface-container-low)' }}>
        <div className="px-8 py-6 flex justify-between items-center border-b border-white/5">
          <div>
            <h2 className="font-headline text-xl font-black text-white">Recently Added</h2>
            <p className="text-[var(--color-on-surface-variant)] text-sm">Newest skills in the library, by date added</p>
          </div>
          <Link
            to="/library"
            className="font-headline flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-white/40 hover:text-[var(--color-primary)] transition-colors rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-primary)]"
          >
            View all {skills.length}
            <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr style={{ backgroundColor: 'rgba(25,25,25,0.3)' }}>
                {['Skill', 'Group', 'Loads', 'Version', 'Added', ''].map((h) => (
                  <th key={h} className="font-headline px-8 py-4 text-[10px] font-black uppercase tracking-widest text-[var(--color-on-surface-variant)]">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {recentSkills.map((skill) => (
                <tr key={skill.id} className="border-t border-white/5 hover:bg-[var(--color-surface-container-high)]/50 transition-colors group">
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0" style={{ backgroundColor: 'var(--color-surface-container-highest)' }}>
                        <span className="material-symbols-outlined text-[var(--color-primary)]" style={{ fontSize: '16px' }} aria-hidden="true">{skill.icon}</span>
                      </div>
                      <div className="min-w-0">
                        <span className="block text-sm text-white font-medium truncate">{skill.title}</span>
                        <span className="block font-mono text-[10px] text-white/30 truncate">{skill.id}</span>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-5">
                    <Badge variant="secondary">{skill.category}</Badge>
                  </td>
                  <td className="px-8 py-5 text-sm text-[var(--color-on-surface-variant)]">
                    {skill.hub ? 'Via hub' : 'Directly'}
                  </td>
                  <td className="px-8 py-5 text-sm text-[var(--color-on-surface-variant)]">
                    v{skill.version}
                  </td>
                  <td className="px-8 py-5 text-sm text-[var(--color-on-surface-variant)]">
                    {skill.dateAdded}
                  </td>
                  <td className="px-8 py-5 text-right">
                    <Link
                      to={`/library/${skill.id}`}
                      className="text-[10px] font-black uppercase tracking-widest transition-colors hover:text-[var(--color-primary)] text-white/40 rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)]"
                    >
                      View →
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </PageShell>
  )
}

export default DashboardPage
