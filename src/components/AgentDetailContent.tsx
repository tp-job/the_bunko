import type { FC, ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ExternalLink } from 'lucide-react'
import type { Skill } from '../types/skill'
import { installCommands } from '../data/plugin'
import { spokesOf } from '../data/skill_data'
import { Badge } from './ui/badge'
import CodeBlock from './CodeBlock'
import CopyButton from './CopyButton'

interface AgentDetailContentProps {
  skill: Skill
}

const SectionTitle: FC<{ children: ReactNode }> = ({ children }) => (
  <h2 className="font-headline font-black text-lg mb-6 text-white uppercase tracking-widest flex items-center gap-3">
    {children}
    <span className="h-px flex-1 bg-primary/20" aria-hidden="true" />
  </h2>
)

const skillLinkClass =
  'text-white/80 hover:text-[var(--color-primary)] underline underline-offset-2 transition-colors'

const AgentDetailContent: FC<AgentDetailContentProps> = ({ skill }) => {
  const spokes = spokesOf(skill.id)

  return (
    <div className="relative flex flex-col">

      {/* Hero */}
      <div className="w-full pb-16 flex flex-col md:flex-row gap-12 md:gap-16 items-center md:items-start relative">

        {/* Skill "cover" */}
        <div className="flex-shrink-0 z-10">
          <div
            className="relative w-64 h-80 md:w-72 md:h-[420px] rounded-sm overflow-hidden transition-transform hover:scale-105 duration-500 shadow-2xl"
            style={{
              boxShadow: '30px 30px 80px rgba(0,0,0,0.8), -5px 0 20px rgba(0,0,0,0.4)',
              backgroundColor: 'var(--color-surface-container-highest)',
            }}
          >
            <div className="w-full h-full flex flex-col items-center justify-center gap-6 p-8 relative overflow-hidden">
              <div className="absolute -top-12 -right-12 w-48 h-48 rounded-full blur-[60px]" style={{ backgroundColor: 'var(--color-primary)', opacity: 0.1 }} />
              <div className="absolute -bottom-12 -left-12 w-48 h-48 rounded-full blur-[60px]" style={{ backgroundColor: 'var(--color-secondary)', opacity: 0.1 }} />

              <span className="material-symbols-outlined select-none" aria-hidden="true" style={{ fontSize: '120px', color: 'var(--color-primary)', textShadow: '0 0 20px rgba(230, 253, 84, 0.3)' }}>
                {skill.icon}
              </span>
              <div className="text-center z-10">
                <p className="text-xs font-black uppercase tracking-[0.3em] text-white/40 mb-1" style={{ fontFamily: 'var(--font-headline)' }}>
                  {skill.category}
                </p>
                <div className="h-px w-8 bg-primary/30 mx-auto" />
              </div>
              <p className="absolute bottom-6 left-0 right-0 text-center font-mono text-[10px] text-white/25 px-6 truncate">
                {skill.id}
              </p>
            </div>

            <div className="absolute top-0 left-0 w-1.5 h-full bg-black/40" />
            <div className="absolute top-0 left-1.5 w-px h-full bg-white/5" />
          </div>
        </div>

        {/* Header info */}
        <div className="pt-4 max-w-xl text-center md:text-left">
          <Badge variant="primary" className="mb-6">{skill.category}</Badge>
          <h1 className="font-headline text-5xl md:text-6xl font-black text-white leading-tight mb-4 tracking-tighter">
            {skill.title}
          </h1>
          <p className="font-mono text-sm mb-8 text-white/40 break-all">
            {skill.path}
          </p>
          <p className="text-white/60 leading-relaxed mb-10 max-w-lg">
            {skill.summary}
          </p>

          <div className="flex flex-wrap items-center justify-center md:justify-start gap-6">
            <CopyButton
              value={skill.command}
              variant="solid"
              label={skill.hub ? 'Copy hub command' : 'Copy command'}
              copiedLabel="Copied to clipboard"
            />
            <a
              href={skill.sourceUrl}
              target="_blank"
              rel="noreferrer"
              className="font-headline inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white/50 hover:text-white transition-colors rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-primary)]"
            >
              Read the SKILL.md
              <ExternalLink size={14} aria-hidden="true" />
            </a>
          </div>

          <div className="flex flex-wrap gap-2 justify-center md:justify-start mt-8">
            {skill.tags.map((tag) => (
              <span key={tag} className="text-[9px] font-bold uppercase tracking-widest text-white/40 bg-white/5 px-2.5 py-1 rounded-full">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Detail surface */}
      <div className="w-full">
        <div className="bg-surface-container-low/60 backdrop-blur-2xl rounded-3xl border border-white/5 p-8 md:p-12 flex flex-col lg:flex-row gap-16 shadow-2xl">

          <div className="flex-1 min-w-0 space-y-14">
            <section>
              <SectionTitle>Say this</SectionTitle>
              <ul className="space-y-3 list-none p-0 m-0">
                {skill.triggers.map((phrase) => (
                  <li key={phrase} className="flex items-center justify-between gap-4 px-5 py-4 rounded-xl bg-white/5 border border-white/5">
                    <span className="font-mono text-sm text-white/80 min-w-0 break-words">“{phrase}”</span>
                    <CopyButton value={phrase} label="Copy" title={`Copy the phrase ${phrase}`} />
                  </li>
                ))}
              </ul>
              <p className="text-white/40 text-sm leading-relaxed mt-5">
                {skill.hub ? (
                  <>
                    You never need this skill's name. Describe the task and{' '}
                    <Link to={`/library/${skill.hub}`} className={skillLinkClass}>{skill.hub}</Link>{' '}
                    opens it for you.
                  </>
                ) : (
                  <>
                    Describe the task in plain language and Claude Code opens the skill. To force it,
                    run <code className="font-mono text-white/70">{skill.command}</code>.
                  </>
                )}
              </p>
            </section>

            {spokes.length > 0 && (
              <section>
                <SectionTitle>Opens {spokes.length} specialists</SectionTitle>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 list-none p-0 m-0">
                  {spokes.map((spoke) => (
                    <li key={spoke.id}>
                      <Link
                        to={`/library/${spoke.id}`}
                        className="flex items-center gap-3 px-4 py-3 h-full rounded-xl bg-white/5 border border-white/5 hover:border-white/20 transition-colors"
                      >
                        <span className="material-symbols-outlined text-[var(--color-primary)]" style={{ fontSize: '18px' }} aria-hidden="true">{spoke.icon}</span>
                        <span className="text-sm text-white/80">{spoke.title}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            <section>
              <SectionTitle>Install</SectionTitle>
              <CodeBlock value={installCommands.join('\n')} title="Inside Claude Code · one command at a time" />
              <p className="text-white/40 text-sm leading-relaxed mt-5">
                One plugin installs every skill. See the{' '}
                <Link to="/plugin" className={skillLinkClass}>plugin guide</Link>{' '}
                for updates and other install routes.
              </p>
            </section>

            <section>
              <SectionTitle>Not for</SectionTitle>
              <p className="text-white/60 text-sm leading-relaxed">{skill.notFor}</p>
            </section>
          </div>

          {/* Metadata */}
          <div className="lg:w-72 flex-shrink-0">
            <h2 className="font-headline font-black text-sm mb-4 text-white uppercase tracking-widest">Metadata</h2>
            <dl className="space-y-4 m-0">
              {[
                ['Group', skill.category],
                ['Loads', skill.hub ? 'Via a hub' : 'Directly'],
                ['Added', skill.dateAdded],
              ].map(([label, value]) => (
                <div key={label} className="flex justify-between items-start gap-4">
                  <dt className="text-xs text-white/40 font-bold uppercase tracking-widest">{label}</dt>
                  <dd className="text-xs text-white/80 font-bold m-0 text-right">{value}</dd>
                </div>
              ))}
              <div className="flex justify-between items-start gap-4">
                <dt className="text-xs text-white/40 font-bold uppercase tracking-widest">Version</dt>
                <dd className="text-xs font-bold m-0 text-right" style={{ color: 'var(--color-primary)' }}>
                  v{skill.version}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AgentDetailContent
