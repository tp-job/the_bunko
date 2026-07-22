import type { FC } from 'react'
import { Link } from 'react-router-dom'
import { ChevronRight, RotateCcw } from 'lucide-react'
import { Badge } from '../components/ui/badge'
import { usePreferences, type Density } from '../lib/preferences'
import { skills } from '../data/skill_data'
import { prompts } from '../data/prompts'
import { ruleSets } from '../data/rules'
import pkg from '../../package.json'

const totalRules = ruleSets.reduce(
  (n, set) => n + set.sections.reduce((m, section) => m + section.rules.length, 0),
  0
)

const Toggle: FC<{ checked: boolean; onChange: (v: boolean) => void; label: string }> = ({ checked, onChange, label }) => (
  <button
    type="button"
    role="switch"
    aria-checked={checked}
    aria-label={label}
    onClick={() => onChange(!checked)}
    className="relative w-11 h-6 rounded-full transition-colors flex-shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)]"
    style={{ backgroundColor: checked ? 'var(--color-primary)' : 'rgba(255,255,255,0.15)' }}
  >
    <span
      className="absolute top-0.5 w-5 h-5 rounded-full bg-white transition-transform"
      style={{ transform: checked ? 'translateX(22px)' : 'translateX(2px)' }}
    />
  </button>
)

const densityOptions: { value: Density; label: string; desc: string }[] = [
  { value: 'comfortable', label: 'Comfortable', desc: 'Full descriptions and tags, fewer columns' },
  { value: 'compact', label: 'Compact', desc: 'More items per screen, titles only' },
]

const SettingsPage: FC = () => {
  const { density, setDensity, reduceMotion, setReduceMotion, reset } = usePreferences()

  return (
    <div className="relative flex flex-col min-h-screen pb-20" style={{ backgroundColor: 'var(--color-background)' }}>
      <div className="flex-1 px-8 md:px-16 py-12 lg:max-w-3xl mx-auto w-full font-body">

        {/* Breadcrumbs */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[10px] font-headline uppercase tracking-[0.2em] text-white/40 mb-8">
          <Link to="/dashboard" className="hover:text-primary transition-colors rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-primary)]">
            The Bunko
          </Link>
          <ChevronRight size={10} aria-hidden="true" />
          <span className="text-white" aria-current="page">Settings</span>
        </nav>

        {/* Hero */}
        <header className="mb-14">
          <Badge variant="primary" className="mb-5">Settings</Badge>
          <h1 className="font-headline text-5xl md:text-6xl font-black tracking-tighter mb-4 text-white">
            Preferences
          </h1>
          <p className="text-xl text-white/60 font-light leading-relaxed max-w-2xl">
            There's no account here — these are saved to this browser only, and take
            effect immediately.
          </p>
        </header>

        <div className="space-y-12">
          {/* Appearance */}
          <section>
            <h2 className="font-headline text-2xl font-black mb-6 flex items-center gap-3 text-white uppercase tracking-widest">
              Appearance
              <span className="h-px flex-1 bg-outline-variant/20" aria-hidden="true" />
            </h2>

            <div className="p-6 rounded-2xl bg-white/5 border border-white/10 mb-4">
              <h3 className="font-headline font-black text-white text-sm uppercase tracking-widest mb-4">
                Library density
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {densityOptions.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setDensity(opt.value)}
                    aria-pressed={density === opt.value}
                    className="text-left p-4 rounded-xl border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)]"
                    style={{
                      borderColor: density === opt.value ? 'var(--color-primary)' : 'rgba(255,255,255,0.1)',
                      backgroundColor: density === opt.value ? 'rgba(230,253,84,0.06)' : 'transparent',
                    }}
                  >
                    <span className="block font-headline font-bold text-sm mb-1" style={{ color: density === opt.value ? 'var(--color-primary)' : 'white' }}>
                      {opt.label}
                    </span>
                    <span className="block text-xs text-white/40">{opt.desc}</span>
                  </button>
                ))}
              </div>
              <p className="text-xs text-white/30 mt-4">Applies to the Skill Library and Prompts grids.</p>
            </div>

            <div className="p-6 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-between gap-6">
              <div>
                <h3 className="font-headline font-black text-white text-sm uppercase tracking-widest mb-1">
                  Reduce motion
                </h3>
                <p className="text-xs text-white/40">
                  Turns off transitions and animations across the app. Your OS-level
                  "reduce motion" setting is always respected too.
                </p>
              </div>
              <Toggle checked={reduceMotion} onChange={setReduceMotion} label="Reduce motion" />
            </div>
          </section>

          {/* Reset */}
          <section>
            <button
              type="button"
              onClick={reset}
              className="font-headline flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white/40 hover:text-white transition-colors rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)]"
            >
              <RotateCcw size={14} aria-hidden="true" />
              Reset preferences to default
            </button>
          </section>

          {/* About */}
          <section>
            <h2 className="font-headline text-2xl font-black mb-6 flex items-center gap-3 text-white uppercase tracking-widest">
              About
              <span className="h-px flex-1 bg-outline-variant/20" aria-hidden="true" />
            </h2>
            <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
              <dl className="grid grid-cols-2 sm:grid-cols-4 gap-6 mb-6">
                {[
                  ['Version', `v${pkg.version}`],
                  ['Skills', String(skills.length)],
                  ['Prompts', String(prompts.length)],
                  ['Rules', String(totalRules)],
                ].map(([label, value]) => (
                  <div key={label}>
                    <dt className="text-[10px] text-white/40 font-bold uppercase tracking-widest mb-1">{label}</dt>
                    <dd className="text-xl font-headline font-black text-white m-0">{value}</dd>
                  </div>
                ))}
              </dl>
              <p className="text-xs text-white/40 leading-relaxed">
                Built with React, TypeScript, Vite, and Tailwind CSS. Source at{' '}
                <a
                  href="https://github.com/tp-job/the_bunko"
                  target="_blank"
                  rel="noreferrer"
                  className="text-white/70 hover:text-[var(--color-primary)] underline underline-offset-2 transition-colors"
                >
                  github.com/tp-job/the_bunko
                </a>.
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}

export default SettingsPage
