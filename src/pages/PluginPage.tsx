import type { FC, ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ExternalLink } from 'lucide-react'
import PageShell from '../layouts/PageShell'
import Breadcrumbs from '../components/Breadcrumbs'
import PageHeader from '../components/PageHeader'
import CodeBlock from '../components/CodeBlock'
import { installCommands, invokeCommand, plugin, updateCommand } from '../data/plugin'
import { activeSkills, hubs, skills, spokesOf } from '../data/skill_data'

const cloneBash = `git clone ${plugin.repoUrl}.git ~/.claude/agent-skill
sh ~/.claude/agent-skill/scripts/install.sh`

const clonePowerShell = `git clone ${plugin.repoUrl}.git $HOME\\.claude\\agent-skill
powershell -ExecutionPolicy Bypass -File $HOME\\.claude\\agent-skill\\scripts\\install.ps1`

const zipCommand = 'python scripts/build-claude-ai.py'

const settingsSnippet = `{
  "skillListingBudgetFraction": 0.03
}`

const linkClass = 'text-white/80 hover:text-[var(--color-primary)] underline underline-offset-2 transition-colors'

const Code: FC<{ children: ReactNode }> = ({ children }) => (
  <code className="font-mono text-white/80 break-all">{children}</code>
)

const Section: FC<{ id: string; title: string; children: ReactNode }> = ({ id, title, children }) => (
  <section id={id} className="scroll-mt-28 space-y-5">
    <h2 className="font-headline text-2xl font-black flex items-center gap-3 text-white uppercase tracking-widest">
      {title}
      <span className="h-px flex-1 bg-outline-variant/20" aria-hidden="true" />
    </h2>
    {children}
  </section>
)

const Text: FC<{ children: ReactNode }> = ({ children }) => (
  <p className="text-white/70 leading-7 font-light">{children}</p>
)

const PluginPage: FC = () => (
  <PageShell width="prose">
    <Breadcrumbs trail={[{ label: 'Plugin' }]} />

    <PageHeader
      badge="Plugin"
      meta={`${skills.length} skills · ${activeSkills.length} load directly`}
      title={<>Install <span className="text-[var(--color-primary)]">{plugin.name}</span></>}
      description={
        <>
          Add the marketplace once, install one plugin, then describe your task. Claude Code reads each
          skill's description and opens the one that matches.
        </>
      }
      actions={
        <a
          href={plugin.repoUrl}
          target="_blank"
          rel="noreferrer"
          className="font-headline inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white/50 hover:text-white transition-colors"
        >
          {plugin.repo}
          <ExternalLink size={14} aria-hidden="true" />
        </a>
      }
    />

    <div className="space-y-16">
      <Section id="install" title="1. Install">
        <Text>
          Run these inside Claude Code, one at a time. Claude Code clones the repository and keeps it
          updated.
        </Text>
        {installCommands.map((command, index) => (
          <CodeBlock key={command} value={command} title={index === 0 ? 'Add the marketplace' : 'Install the plugin'} />
        ))}
      </Section>

      <Section id="use" title="2. Use">
        <Text>
          You do not need to remember skill names. Say what you want. Only the four hubs are worth
          knowing, and each opens its own specialists.
        </Text>
        <ul className="space-y-3 list-none p-0 m-0">
          {hubs.map((hub) => {
            const count = spokesOf(hub.id).length
            return (
              <li key={hub.id} className="p-5 rounded-2xl bg-white/5 border border-white/10">
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <Link to={`/library/${hub.id}`} className="font-headline font-black text-white hover:text-[var(--color-primary)] transition-colors">
                    {hub.title}
                  </Link>
                  <span className="text-[10px] uppercase tracking-widest text-white/40 font-bold">
                    {count > 0 ? `${count} specialists` : 'standalone'}
                  </span>
                </div>
                <p className="text-sm text-white/50 leading-relaxed mt-2">{hub.summary}</p>
                <p className="font-mono text-xs text-white/70 mt-3 break-words">
                  Try: “{hub.triggers[0]}”
                </p>
              </li>
            )
          })}
        </ul>
        <Text>
          To open a skill by name, use its namespaced command. A hub's specialists have no command of
          their own.
        </Text>
        <CodeBlock value={invokeCommand('promethean-parthenon')} title="Open a skill by name" />
      </Section>

      <Section id="update" title="3. Update">
        <CodeBlock value={updateCommand} title="Inside Claude Code" />
      </Section>

      <Section id="other-routes" title="Other routes">
        <Text>
          Clone and link keeps a normal git checkout you can <Code>git pull</Code>. The script links the{' '}
          {activeSkills.length} direct skills into <Code>~/.claude/skills/</Code> and leaves existing
          folders alone.
        </Text>
        <CodeBlock value={cloneBash} title="macOS / Linux" />
        <CodeBlock value={clonePowerShell} title="Windows PowerShell" />
        <Text>
          To install into one project, pass a path such as <Code>./.claude/skills</Code> to either
          script. For claude.ai, build one zip per direct skill from a checkout and upload the ones you
          want. The files appear in <Code>dist/claude-ai/</Code>.
        </Text>
        <CodeBlock value={zipCommand} title="Run in the repository root" />
      </Section>

      <Section id="troubleshooting" title="If a skill does not fire">
        <Text>
          Claude Code gives all installed skill descriptions a shared budget. When many plugins
          overflow it, some skills are listed by name only and fire only when typed. Raise the budget in{' '}
          <Code>~/.claude/settings.json</Code> by adding this key, or turn off plugins you do not use.
          A larger budget uses more context.
        </Text>
        <CodeBlock value={settingsSnippet} title="~/.claude/settings.json" />
        <Text>
          Install through one route only. Two installs of the same library count its descriptions twice.
        </Text>
      </Section>

      <div className="pt-8 border-t border-white/5">
        <Link to="/library" className={`${linkClass} no-underline inline-flex items-center gap-3 font-headline font-black text-sm uppercase tracking-widest`}>
          Browse all {skills.length} skills
          <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </div>
    </div>
  </PageShell>
)

export default PluginPage
