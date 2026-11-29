import type { FC, ReactNode } from 'react'
import { Link } from 'react-router-dom'
import Footer from '../layouts/Footer'
import { activeSkills, hubs, skills, spokesOf } from '../data/skill_data'
import { installCommands, plugin } from '../data/plugin'
import CodeBlock from '../components/CodeBlock'
import { prompts } from '../data/prompts'
import { ruleSets } from '../data/rules'
import { tools } from '../data/tools'
import { ArrowRight, Download, MessageSquare, Store } from 'lucide-react'

const totalRules = ruleSets.reduce(
  (n, set) => n + set.sections.reduce((m, section) => m + section.rules.length, 0),
  0
)

const sections = [
  {
    to: '/library',
    icon: 'bolt',
    title: 'Skills',
    count: skills.length,
    desc: 'Summaries of every skill in the agent-skill plugin: what it does, what to say, and what it leaves alone.',
  },
  {
    to: '/prompts',
    icon: 'edit_note',
    title: 'Prompts',
    count: prompts.length,
    desc: 'Reusable prompts for code review, debugging, refactors, and audits. Copy the text, paste it in.',
  },
  {
    to: '/rules',
    icon: 'gavel',
    title: 'Rules',
    count: totalRules,
    desc: 'Code, git, security, database, and CI conventions, exportable as an AGENTS.md your whole team and agents can share.',
  },
  {
    to: '/tools',
    icon: 'construction',
    title: 'Tools',
    count: tools.length,
    desc: 'Curated libraries, UI kits, and generators worth bookmarking — every entry links straight to the source.',
  },
]

const steps = [
  { icon: <Store size={18} />, title: 'Add', desc: 'Add the marketplace inside Claude Code with one command.' },
  { icon: <Download size={18} />, title: 'Install', desc: 'Install the plugin once to get the whole skill set.' },
  { icon: <MessageSquare size={18} />, title: 'Ask', desc: 'Describe the task in plain words. The matching skill opens.' },
]

const totalEntries = skills.length + prompts.length + totalRules + tools.length

/* ────────────────────────────────────────────────────────────────────────────
 * Grid primitives.
 *
 * The whole page is one centered sheet — `max-w-6xl` matching PageShell's
 * `wide`, with hairline left/right edges so the frame is visible. Inside it,
 * every band is a 12-column grid and every seam is a 1px rule; there are no
 * gaps, no radii, and no shadows. Structure comes from the rules themselves,
 * which is what makes it read as a dashboard rather than a landing page.
 * ──────────────────────────────────────────────────────────────────────────── */

const RULE = 'border-white/10'

/** Metadata line: the small mono label used for indices, units, and captions. */
const Meta: FC<{ children: ReactNode; className?: string }> = ({ children, className = '' }) => (
  <span className={`font-mono text-[10px] uppercase tracking-[0.18em] ${className}`}>{children}</span>
)

/** Band header — numbered index, label, and an optional right-aligned readout. */
const BandBar: FC<{ index: string; label: string; readout?: string }> = ({ index, label, readout }) => (
  <div className={`grid grid-cols-12 h-11 border-b ${RULE}`}>
    <div className={`col-span-2 flex items-center px-4 border-r ${RULE}`}>
      <Meta className="text-white/25">{index}</Meta>
    </div>
    <div className="col-span-7 sm:col-span-6 flex items-center px-4">
      <Meta className="text-white/45">{label}</Meta>
    </div>
    <div className={`col-span-3 sm:col-span-4 hidden sm:flex items-center justify-end px-4 border-l ${RULE}`}>
      {readout && <Meta className="text-white/25">{readout}</Meta>}
    </div>
  </div>
)

/** One row of the hero spec sheet: key on the left, value flush right. */
const SpecRow: FC<{ k: string; v: string }> = ({ k, v }) => (
  <div className={`flex items-baseline justify-between gap-4 px-6 h-11 border-b ${RULE}`}>
    <Meta className="text-white/30">{k}</Meta>
    <span className="font-mono text-xs tabular-nums text-white/70">{v}</span>
  </div>
)

const HomePage: FC = () => (
  <div className="min-h-screen" style={{ backgroundColor: 'var(--color-background)', color: 'var(--color-on-surface)' }}>
    {/* Nav — inner rail aligns to the same 6xl sheet as the content below it. */}
    <nav
      className={`fixed top-0 w-full z-50 h-16 border-b ${RULE}`}
      style={{ backgroundColor: 'rgba(14,14,14,0.92)', backdropFilter: 'blur(8px)' }}
    >
      <div className={`mx-auto w-full max-w-6xl h-full flex items-center justify-between px-6 lg:border-x ${RULE}`}>
        <Link to="/" className="flex items-center gap-2.5">
          <div
            className="w-8 h-8 flex items-center justify-center"
            style={{ backgroundColor: 'var(--color-primary)' }}
          >
            <span className="font-headline text-lg font-black" style={{ color: 'var(--color-on-primary)' }}>文</span>
          </div>
          <span className="font-headline text-base font-black text-white tracking-tight">The Bunko</span>
        </Link>

        <div className="hidden md:flex items-center gap-7">
          <Link to="/plugin" className="text-white/50 hover:text-white transition-colors">
            <Meta>Plugin</Meta>
          </Link>
          {sections.map((s) => (
            <Link key={s.to} to={s.to} className="text-white/50 hover:text-white transition-colors">
              <Meta>{s.title}</Meta>
            </Link>
          ))}
          <Link to="/docs" className="text-white/50 hover:text-white transition-colors">
            <Meta>Docs</Meta>
          </Link>
        </div>

        <Link
          to="/dashboard"
          className="font-headline flex items-center px-5 h-9 text-[11px] font-bold uppercase tracking-[0.12em] transition-colors hover:bg-[var(--color-primary-dim)]"
          style={{ backgroundColor: 'var(--color-primary)', color: 'var(--color-on-primary)' }}
        >
          Open App
        </Link>
      </div>
    </nav>

    {/* The sheet. One centered frame; every band below is a 12-column grid. */}
    <main className={`mx-auto w-full max-w-6xl pt-16 lg:border-x ${RULE}`}>
      {/* 01 — Index */}
      <section className={`border-b ${RULE}`}>
        <BandBar index="01" label="Index" readout={`${totalEntries} entries`} />

        <div className="grid grid-cols-12">
          {/* Statement — 8 of 12, flush left against the frame's inner edge. */}
          <div className={`col-span-12 lg:col-span-8 px-6 py-14 lg:py-20 lg:border-r ${RULE}`}>
            <Meta className="text-white/25">N.01 / {plugin.name} plugin</Meta>

            <h1
              className="font-headline font-black text-white mt-6 mb-6 tracking-tight leading-[0.96]"
              style={{ fontSize: 'clamp(2.5rem, 6vw, 4.5rem)' }}
            >
              {skills.length} agent skills,
              <br />
              <span style={{ color: 'var(--color-primary)' }}>one plugin.</span>
            </h1>

            <p className="text-white/50 text-base font-light leading-relaxed max-w-xl">
              A Claude Code skill library for engineering, design, AI agents and time management. Install it once, then describe your task.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mt-10">
              <Link
                to="/plugin"
                className="font-headline flex items-center justify-center gap-2 px-7 h-13 font-bold uppercase text-sm tracking-[0.05em] transition-colors hover:bg-[var(--color-primary-dim)]"
                style={{ backgroundColor: 'var(--color-primary)', color: 'var(--color-on-primary)' }}
              >
                Install the plugin
                <ArrowRight size={16} />
              </Link>
              <Link
                to="/library"
                className={`font-headline flex items-center justify-center gap-2 px-7 h-13 font-bold uppercase text-sm tracking-[0.05em] text-white border ${RULE} transition-colors hover:border-white/40`}
              >
                Browse the skills
              </Link>
            </div>
          </div>

          {/* Spec sheet — 4 of 12. Reads like a panel readout, not a sidebar. */}
          <div className="col-span-12 lg:col-span-4 flex flex-col">
            <div className={`h-11 flex items-center px-6 border-b ${RULE}`}>
              <Meta className="text-white/25">Specification</Meta>
            </div>
            {sections.map((s, i) => (
              <SpecRow key={s.to} k={`0${i + 1} · ${s.title}`} v={String(s.count).padStart(2, '0')} />
            ))}
            <SpecRow k="Plugin" v={plugin.name} />
            <SpecRow k="Load directly" v={String(activeSkills.length)} />
            <SpecRow k="License" v="MIT" />
            <div className="flex-1 min-h-11" />
          </div>
        </div>
      </section>

      {/* 02 — Plugin: the install commands and the four hubs worth remembering. */}
      <section className={`border-b ${RULE}`}>
        <BandBar index="02" label="Plugin" readout={`${hubs.length} hubs`} />
        <div className="grid grid-cols-12">
          <div className={`col-span-12 lg:col-span-5 min-w-0 px-6 py-10 space-y-4 lg:border-r ${RULE}`}>
            <h2 className="font-headline font-black text-3xl text-white tracking-tight leading-[1.02]">
              Install inside Claude Code.
            </h2>
            {installCommands.map((command, i) => (
              <CodeBlock key={command} value={command} title={`Step ${i + 1}`} />
            ))}
            <Link to="/plugin" className="inline-flex items-center gap-2 text-white/60 hover:text-white transition-colors">
              <Meta>Full guide</Meta>
              <ArrowRight size={12} aria-hidden="true" />
            </Link>
          </div>

          <div className="col-span-12 lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 divide-x divide-y divide-white/10">
            {hubs.map((hub) => {
              const count = spokesOf(hub.id).length
              return (
                <Link
                  key={hub.id}
                  to={`/library/${hub.id}`}
                  className="flex flex-col px-6 py-7 transition-colors hover:bg-white/[0.03]"
                >
                  <span
                    className="material-symbols-outlined text-[var(--color-primary)]"
                    style={{ fontSize: '24px' }}
                    aria-hidden="true"
                  >
                    {hub.icon}
                  </span>
                  <h3 className="font-headline font-black text-white mt-4">{hub.title}</h3>
                  <p className="text-white/50 text-sm leading-relaxed mt-2 flex-1">{hub.summary}</p>
                  <Meta className="text-white/30 mt-5">
                    {count > 0 ? `Opens ${count} specialists` : 'Standalone'}
                  </Meta>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* 03 — Readout: four KPI tiles on the same 12-column rhythm. */}
      <section className={`border-b ${RULE}`}>
        <BandBar index="03" label="Readout" readout="Counts · live from data" />
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-y lg:divide-y-0 divide-white/10">
          {sections.map((s, i) => (
            <Link
              key={s.to}
              to={s.to}
              className="group flex flex-col justify-between px-6 py-7 transition-colors hover:bg-white/[0.03]"
            >
              <Meta className="text-white/25">0{i + 1}</Meta>
              <span
                className="font-headline font-black text-4xl lg:text-5xl tabular-nums leading-none mt-6"
                style={{ color: 'var(--color-primary)' }}
              >
                {s.count}
              </span>
              <div className="flex items-center justify-between mt-3">
                <Meta className="text-white/45">{s.title}</Meta>
                <ArrowRight
                  size={12}
                  className="text-white/20 group-hover:text-[var(--color-primary)] transition-colors"
                  aria-hidden="true"
                />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 04 — Contents */}
      <section className={`border-b ${RULE}`}>
        <BandBar index="04" label="Contents" readout="04 collections" />

        <div className="grid grid-cols-12">
          <div className={`col-span-12 lg:col-span-4 px-6 py-12 lg:border-r ${RULE}`}>
            <h2 className="font-headline font-black text-3xl lg:text-4xl text-white tracking-tight leading-[1.02]">
              Four libraries,
              <br />
              one place to look.
            </h2>
            <p className="text-white/40 text-sm font-light leading-relaxed mt-5 max-w-sm">
              Each collection is a flat, browsable index — no nesting, no dashboards to configure before you can read it.
            </p>
          </div>

          <div className="col-span-12 lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 divide-x divide-y divide-white/10">
            {sections.map((s, i) => (
              <Link
                key={s.to}
                to={s.to}
                className="group flex flex-col px-6 py-8 transition-colors hover:bg-white/[0.03]"
              >
                <div className="flex items-center justify-between mb-6">
                  <span
                    className="material-symbols-outlined text-[var(--color-primary)]"
                    style={{ fontSize: '24px' }}
                    aria-hidden="true"
                  >
                    {s.icon}
                  </span>
                  <Meta className="text-white/20">0{i + 1}</Meta>
                </div>
                <div className="flex items-baseline gap-2 mb-3">
                  <h3 className="font-headline font-black text-lg text-white">{s.title}</h3>
                  <span className="font-mono text-xs tabular-nums text-white/30">{s.count}</span>
                </div>
                <p className="text-white/50 text-sm leading-relaxed flex-1">{s.desc}</p>
                <div className={`flex items-center justify-between mt-6 pt-4 border-t ${RULE}`}>
                  <Meta className="text-white/30">Browse</Meta>
                  <ArrowRight
                    size={12}
                    className="text-white/25 group-hover:text-[var(--color-primary)] transition-colors"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 05 — Procedure */}
      <section className={`border-b ${RULE}`} style={{ backgroundColor: 'var(--color-surface-container-low)' }}>
        <BandBar index="05" label="Procedure" readout="Three steps" />
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/10">
          {steps.map((step, i) => (
            <div key={step.title} className="flex flex-col px-6 py-10">
              <div className={`w-10 h-10 flex items-center justify-center border ${RULE} text-[var(--color-primary)]`}>
                {step.icon}
              </div>
              <div className="flex items-baseline gap-2 mt-6">
                <Meta className="text-white/25">0{i + 1}</Meta>
                <h3 className="font-headline font-black text-white">{step.title}</h3>
              </div>
              <p className="text-white/50 text-sm leading-relaxed mt-2 max-w-xs">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 06 — Entry */}
      <section>
        <BandBar index="06" label="Entry" readout="Start here" />
        <div className="grid grid-cols-12">
          <div className={`col-span-12 lg:col-span-8 px-6 py-16 lg:border-r ${RULE}`}>
            <h2 className="font-headline font-black text-3xl lg:text-4xl tracking-tight text-white leading-[1.02]">
              Install once.
              <br />
              Just ask.
            </h2>
          </div>
          <div className="col-span-12 lg:col-span-4 flex flex-col justify-center px-6 py-8 lg:py-0">
            <Link
              to="/plugin"
              className="font-headline flex items-center justify-between gap-2 px-6 h-14 font-bold uppercase text-sm tracking-[0.05em] transition-colors hover:bg-[var(--color-primary-dim)]"
              style={{ backgroundColor: 'var(--color-primary)', color: 'var(--color-on-primary)' }}
            >
              Install the plugin
              <ArrowRight size={18} />
            </Link>
            <Meta className="text-white/25 mt-4">Open source · MIT · No account on this site</Meta>
          </div>
        </div>
      </section>
    </main>

    <Footer />
  </div>
)

export default HomePage
