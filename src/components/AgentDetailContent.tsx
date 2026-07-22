import type { FC } from 'react'
import type { Skill } from '../types/skill'
import { Badge } from './ui/badge'
import CodeBlock from './CodeBlock'
import CopyButton from './CopyButton'
import DownloadButton from './DownloadButton'

interface AgentDetailContentProps {
  skill: Skill
}

const installSteps = (skill: Skill) => `# From your project root
mkdir -p .claude/skills/${skill.id}

# Paste the SKILL.md below into:
#   ${skill.path}

# Agents pick it up on the next session — no restart needed.`

const AgentDetailContent: FC<AgentDetailContentProps> = ({ skill }) => (
  <div className="relative flex flex-col items-center">

    {/* Hero */}
    <div className="w-full max-w-6xl px-8 md:px-12 pt-8 pb-24 flex flex-col md:flex-row gap-12 md:gap-16 items-center md:items-start relative mx-auto font-body">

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

            <span className="material-symbols-outlined select-none" style={{ fontSize: '120px', color: 'var(--color-primary)', textShadow: '0 0 20px rgba(230, 253, 84, 0.3)' }}>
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
        <h1 className="font-headline text-4xl md:text-5xl font-black text-white leading-tight mb-4 tracking-tight">
          {skill.title}
        </h1>
        <p className="font-mono text-sm mb-8 text-white/40 break-all">
          {skill.path}
        </p>
        <p className="text-white/50 leading-relaxed mb-10 max-w-lg">
          {skill.description}
        </p>

        <div className="flex flex-wrap items-center justify-center md:justify-start gap-6">
          <CopyButton
            value={skill.content}
            variant="solid"
            label="Copy SKILL.md"
            copiedLabel="Copied to clipboard"
          />
          <DownloadButton
            filename="SKILL.md"
            value={skill.content}
            variant="icon"
          />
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
    <div className="w-full px-6 md:px-12">
      <div className="bg-surface-container-low/60 backdrop-blur-2xl rounded-t-[3rem] border-x border-t border-white/5 p-8 md:p-16 flex flex-col lg:flex-row gap-16 shadow-2xl">

        {/* The skill itself */}
        <div className="flex-1 min-w-0">
          <h2 className="font-headline font-black text-lg mb-8 text-white uppercase tracking-widest flex items-center gap-3">
            Skill Definition
            <span className="h-px flex-1 bg-primary/20" aria-hidden="true" />
          </h2>

          <CodeBlock
            value={skill.content}
            title={skill.path}
            filename="SKILL.md"
            maxHeight="34rem"
          />

          <h2 className="font-headline font-black text-lg mt-16 mb-8 text-white uppercase tracking-widest flex items-center gap-3">
            Install
            <span className="h-px flex-1 bg-primary/20" aria-hidden="true" />
          </h2>

          <CodeBlock value={installSteps(skill)} title="Terminal" />

          <p className="text-white/40 text-sm leading-relaxed mt-6">
            The same file works anywhere skills are read from a directory — Claude
            Code, an agent SDK, or your own loader. Drop it in a shared repo to give
            a whole team the same behaviour.
          </p>
        </div>

        {/* Metadata */}
        <div className="lg:w-72 flex-shrink-0 space-y-12">
          <div>
            <h2 className="font-headline font-black text-sm mb-4 text-white uppercase tracking-widest">Metadata</h2>
            <dl className="space-y-4 m-0">
              {[
                ['Author', skill.author],
                ['Category', skill.category],
                ['Language', skill.language ?? 'Any'],
                ['Updated', skill.dateAdded],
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

          <div>
            <h2 className="font-headline font-black text-sm mb-4 text-white uppercase tracking-widest">Frontmatter</h2>
            <p className="text-white/50 text-[11px] leading-relaxed font-mono bg-white/5 p-4 rounded-xl border border-white/5 break-all">
              name: {skill.id}
            </p>
            <p className="text-white/40 text-xs leading-relaxed mt-4">
              The <code className="font-mono text-white/60">description</code> field is what
              makes an agent load this skill — it is matched against the task, so
              keep its trigger wording intact when editing.
            </p>
          </div>

          <div>
            <h2 className="font-headline font-black text-sm mb-4 text-white uppercase tracking-widest">Copy</h2>
            <div className="flex flex-col items-start gap-3">
              <CopyButton value={skill.content} label="Full SKILL.md" />
              <CopyButton value={skill.body} label="Body only" />
              <CopyButton value={skill.description} label="Description" />
              <DownloadButton filename="SKILL.md" value={skill.content} label="Download file" />
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
)

export default AgentDetailContent
