import type { FC } from 'react'
import { Navigate, Link, useParams } from 'react-router-dom'
import { ChevronRight, ArrowLeft, ArrowRight } from 'lucide-react'
import { Badge } from '../components/ui/badge'
import { RuleIcon, accentColor, severityBadge } from '../components/RuleIcon'
import CopyButton from '../components/CopyButton'
import DownloadButton from '../components/DownloadButton'
import { ruleSets, getRuleSet } from '../data/rules'
import { ruleSetToMarkdown, sectionToMarkdownDoc } from '../lib/ruleMarkdown'

const RuleDetailPage: FC = () => {
  const { slug } = useParams<{ slug: string }>()
  const ruleSet = getRuleSet(slug)

  if (!ruleSet) {
    return <Navigate to="/rules" replace />
  }

  const index = ruleSets.findIndex((set) => set.slug === ruleSet.slug)
  const previous = index > 0 ? ruleSets[index - 1] : undefined
  const next = index < ruleSets.length - 1 ? ruleSets[index + 1] : undefined
  const accent = accentColor(ruleSet.accent)
  const markdown = ruleSetToMarkdown(ruleSet)

  return (
    <div className="relative flex flex-col min-h-screen pb-20" style={{ backgroundColor: 'var(--color-background)' }}>
      <div className="flex-1 px-8 md:px-16 py-12 lg:max-w-5xl mx-auto w-full font-body">

        {/* Breadcrumbs */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[10px] font-headline uppercase tracking-[0.2em] text-white/40 mb-8">
          <Link to="/dashboard" className="hover:text-primary transition-colors rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-primary)]">
            The Bunko
          </Link>
          <ChevronRight size={10} aria-hidden="true" />
          <Link to="/rules" className="hover:text-primary transition-colors rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-primary)]">
            Rules
          </Link>
          <ChevronRight size={10} aria-hidden="true" />
          <span className="text-white" aria-current="page">{ruleSet.title}</span>
        </nav>

        {/* Hero */}
        <header className="mb-12">
          <div className="flex items-center gap-4 mb-5">
            <span
              className="w-12 h-12 rounded-xl flex items-center justify-center"
              style={{ backgroundColor: `color-mix(in srgb, ${accent} 15%, transparent)`, color: accent }}
            >
              <RuleIcon name={ruleSet.icon} size={24} />
            </span>
            <Badge variant="primary">Rules</Badge>
          </div>
          <h1 className="font-headline text-5xl md:text-6xl font-black tracking-tighter mb-4 text-white">
            {ruleSet.title}
          </h1>
          <p className="text-[10px] uppercase tracking-[0.3em] font-bold mb-6" style={{ color: accent }}>
            {ruleSet.tagline}
          </p>
          <p className="text-xl text-white/60 font-light leading-relaxed max-w-2xl mb-8">
            {ruleSet.description}
          </p>

          <div className="flex flex-wrap items-center gap-6">
            <CopyButton
              value={markdown}
              variant="solid"
              label="Copy as markdown"
              copiedLabel="Copied to clipboard"
            />
            <DownloadButton filename={`${ruleSet.slug}-rules.md`} value={markdown} label="Save .md" />
          </div>
          <p className="text-white/40 text-sm leading-relaxed mt-5 max-w-2xl">
            Drop the copied markdown into <code className="font-mono text-white/60">AGENTS.md</code>,{' '}
            <code className="font-mono text-white/60">CLAUDE.md</code>, or{' '}
            <code className="font-mono text-white/60">.cursorrules</code> at your repo root — agents and
            contributors then work to the same standard.
          </p>
        </header>

        {/* On this page */}
        <nav aria-labelledby="toc-heading" className="mb-16 p-6 rounded-2xl bg-white/5 border border-white/10">
          <h2 id="toc-heading" className="text-[10px] font-headline font-bold uppercase tracking-[0.2em] text-white/30 mb-4">
            On this page
          </h2>
          <ul className="flex flex-wrap gap-x-8 gap-y-2 list-none p-0">
            {ruleSet.sections.map((section) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  className="font-headline text-[11px] font-bold uppercase tracking-widest text-white/60 hover:text-[var(--color-primary)] transition-colors rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-primary)]"
                >
                  {section.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Sections */}
        <div className="space-y-16">
          {ruleSet.sections.map((section) => (
            <section key={section.id} id={section.id} aria-labelledby={`${section.id}-heading`} className="scroll-mt-28">
              <div className="flex items-center gap-4 mb-3">
                <h2
                  id={`${section.id}-heading`}
                  className="font-headline text-2xl font-black flex items-center gap-3 text-white uppercase tracking-widest"
                >
                  {section.title}
                </h2>
                <span className="h-px flex-1 bg-outline-variant/20" aria-hidden="true" />
                <CopyButton
                  value={sectionToMarkdownDoc(ruleSet, section)}
                  label="Copy section"
                  title={`Copy the ${section.title} section as markdown`}
                />
              </div>
              <p className="text-white/50 leading-7 font-light mb-8">{section.summary}</p>

              <ul className="space-y-4 list-none p-0">
                {section.rules.map((rule) => {
                  const severity = severityBadge[rule.severity]
                  return (
                    <li
                      key={rule.id}
                      className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-white/20 transition-colors"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                        <h3 className="font-headline font-black text-white uppercase tracking-wider text-sm">
                          {rule.title}
                        </h3>
                        <Badge variant={severity.variant}>{severity.label}</Badge>
                      </div>
                      <p className="text-sm text-white/60 leading-relaxed font-light">
                        {rule.description}
                      </p>

                      {rule.example && (
                        <figure className="mt-5 m-0 rounded-xl overflow-hidden border border-outline-variant/30 bg-surface-container-lowest">
                          <figcaption className="px-5 py-3 bg-surface-container-high border-b border-outline-variant/20 font-headline text-[10px] uppercase tracking-widest text-white/40 flex items-center justify-between gap-4">
                            {rule.example.label}
                            <CopyButton
                              value={rule.example.code}
                              label="Copy"
                              title={`Copy the ${rule.title} example`}
                            />
                          </figcaption>
                          <pre className="p-5 m-0 font-mono text-xs leading-relaxed overflow-x-auto text-white/80">
                            {rule.example.code}
                          </pre>
                        </figure>
                      )}
                    </li>
                  )
                })}
              </ul>
            </section>
          ))}
        </div>

        {/* Prev / next */}
        <nav aria-label="Rule sets" className="flex flex-wrap justify-between gap-6 pt-16 mt-16 border-t border-white/5">
          {previous ? (
            <Link to={`/rules/${previous.slug}`} className="group rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-primary)]">
              <span className="block text-[10px] uppercase tracking-[0.3em] text-white/30 mb-2 font-bold font-headline">Previous</span>
              <span className="flex items-center gap-3 font-headline font-black text-white group-hover:text-primary transition-colors text-sm uppercase tracking-widest">
                <ArrowLeft size={18} aria-hidden="true" />
                {previous.title}
              </span>
            </Link>
          ) : (
            <Link to="/rules" className="group rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-primary)]">
              <span className="block text-[10px] uppercase tracking-[0.3em] text-white/30 mb-2 font-bold font-headline">Back</span>
              <span className="flex items-center gap-3 font-headline font-black text-white group-hover:text-primary transition-colors text-sm uppercase tracking-widest">
                <ArrowLeft size={18} aria-hidden="true" />
                All Rules
              </span>
            </Link>
          )}

          {next && (
            <Link to={`/rules/${next.slug}`} className="group text-right ml-auto rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-primary)]">
              <span className="block text-[10px] uppercase tracking-[0.3em] text-white/30 mb-2 font-bold font-headline">Next</span>
              <span className="flex items-center gap-3 font-headline font-black text-white group-hover:text-primary transition-colors text-sm uppercase tracking-widest">
                {next.title}
                <ArrowRight size={18} aria-hidden="true" />
              </span>
            </Link>
          )}
        </nav>
      </div>
    </div>
  )
}

export default RuleDetailPage
