import type { FC } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ChevronRight, ScrollText } from 'lucide-react'
import { Badge } from '../components/ui/badge'
import { RuleIcon, accentColor } from '../components/RuleIcon'
import CopyButton from '../components/CopyButton'
import DownloadButton from '../components/DownloadButton'
import { ruleSets } from '../data/rules'
import { allRuleSetsToMarkdown, ruleSetToMarkdown } from '../lib/ruleMarkdown'

const RulesPage: FC = () => {
  const totalRules = ruleSets.reduce(
    (sum, set) => sum + set.sections.reduce((n, section) => n + section.rules.length, 0),
    0
  )

  return (
    <div className="relative flex flex-col min-h-screen pb-20" style={{ backgroundColor: 'var(--color-background)' }}>
      <div className="flex-1 px-8 md:px-16 py-12 lg:max-w-5xl mx-auto w-full font-body">

        {/* Breadcrumbs */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[10px] font-headline uppercase tracking-[0.2em] text-white/40 mb-8">
          <Link to="/dashboard" className="hover:text-primary transition-colors rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-primary)]">
            The Bunko
          </Link>
          <ChevronRight size={10} aria-hidden="true" />
          <span className="text-white" aria-current="page">Rules</span>
        </nav>

        {/* Hero */}
        <header className="mb-14">
          <div className="flex items-center gap-4 mb-4">
            <Badge variant="primary">Governance</Badge>
            <span className="text-[10px] uppercase tracking-[0.3em] text-white/30 font-headline">
              {totalRules} Active Rules
            </span>
          </div>
          <h1 className="font-headline text-5xl md:text-6xl font-black tracking-tighter mb-6 text-white">
            Engineering <span className="text-[var(--color-primary)]">Rules</span>
          </h1>
          <p className="text-xl text-white/60 font-light leading-relaxed max-w-2xl mb-8">
            The standards every contributor and agent operates under. Three rule sets, one shared
            expectation: decisions are written down before they are argued about.
          </p>

          <div className="flex flex-wrap items-center gap-6">
            <CopyButton
              value={allRuleSetsToMarkdown(ruleSets)}
              variant="solid"
              label="Copy all rules"
              copiedLabel="Copied to clipboard"
            />
            <DownloadButton
              filename="AGENTS.md"
              value={allRuleSetsToMarkdown(ruleSets)}
              label="Save AGENTS.md"
            />
          </div>
        </header>

        {/* Rule set menu */}
        <section aria-labelledby="rule-sets-heading">
          <h2
            id="rule-sets-heading"
            className="font-headline text-2xl font-black mb-6 flex items-center gap-3 text-white uppercase tracking-widest"
          >
            Rule Sets
            <span className="h-px flex-1 bg-outline-variant/20" aria-hidden="true" />
          </h2>

          <ul className="grid grid-cols-1 md:grid-cols-3 gap-6 list-none p-0">
            {ruleSets.map((set) => {
              const count = set.sections.reduce((n, section) => n + section.rules.length, 0)
              return (
                <li
                  key={set.slug}
                  className="group h-full flex flex-col p-6 rounded-2xl bg-white/5 border border-white/10 transition-colors hover:border-white/30"
                >
                  <span
                    className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-transform group-hover:scale-110"
                    style={{ backgroundColor: `color-mix(in srgb, ${accentColor(set.accent)} 15%, transparent)`, color: accentColor(set.accent) }}
                  >
                    <RuleIcon name={set.icon} size={24} />
                  </span>

                  <h3 className="font-headline font-black text-white mb-2 uppercase tracking-wider">
                    <Link
                      to={`/rules/${set.slug}`}
                      className="rounded hover:text-[var(--color-primary)] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-primary)]"
                    >
                      {set.title}
                    </Link>
                  </h3>
                  <p className="text-[10px] uppercase tracking-[0.2em] font-bold mb-4" style={{ color: accentColor(set.accent) }}>
                    {set.tagline}
                  </p>
                  <p className="text-sm text-white/50 leading-relaxed mb-6 flex-1">
                    {set.description}
                  </p>

                  <div className="flex items-center justify-between gap-4 pt-4 border-t border-white/5">
                    <CopyButton
                      value={ruleSetToMarkdown(set)}
                      label={`Copy ${count} rules`}
                      title={`Copy ${set.title} as markdown`}
                    />
                    <Link
                      to={`/rules/${set.slug}`}
                      className="font-headline flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-white/40 hover:text-[var(--color-primary)] transition-colors rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-primary)]"
                    >
                      Read
                      <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
                    </Link>
                  </div>
                </li>
              )
            })}
          </ul>
        </section>

        {/* How to read the rules */}
        <div className="mt-16 bg-surface-container-high rounded-2xl p-8 border-l-4 border-primary shadow-2xl">
          <div className="flex items-start gap-6">
            <ScrollText className="text-primary mt-1 shrink-0" size={28} aria-hidden="true" />
            <div>
              <h2 className="font-headline font-black text-primary text-sm uppercase tracking-widest mb-3">
                How to read these
              </h2>
              <p className="text-sm text-white/60 leading-relaxed font-light">
                <strong className="text-white font-semibold">Required</strong> rules are enforced in review and CI —
                a change that breaks one does not merge. <strong className="text-white font-semibold">Recommended</strong> rules
                are the default you deviate from only with a stated reason.
                <strong className="text-white font-semibold"> Avoid</strong> marks patterns that have caused real
                incidents here.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default RulesPage
