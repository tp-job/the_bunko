import type { FC } from 'react'
import { Link } from 'react-router-dom'
import Footer from '../layouts/Footer'
import { skills } from '../data/skill_data'
import { prompts } from '../data/prompts'
import { ruleSets } from '../data/rules'
import { tools } from '../data/tools'
import { ArrowRight, Copy, FolderInput, Search } from 'lucide-react'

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
    desc: 'Full SKILL.md files for React, security review, Supabase, deploys, and more — drop straight into .claude/skills/.',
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
    desc: 'Code, git, and security conventions, exportable as an AGENTS.md your whole team and agents can share.',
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
  { icon: <Search size={18} />, title: 'Browse', desc: 'Filter by category or search across everything from one bar.' },
  { icon: <Copy size={18} />, title: 'Copy', desc: 'One click puts the real file — not a snippet — on your clipboard.' },
  { icon: <FolderInput size={18} />, title: 'Paste', desc: 'Drop it into your project. No accounts, no build step, no lock-in.' },
]

/** Thin labeled bar at the top of a full-bleed section — an eyebrow tag + numbered index. */
const SectionBar: FC<{ index: string; label: string }> = ({ index, label }) => (
  <div className="flex items-center gap-3 h-12 px-6 border-b border-white/10">
    <span className="text-[10px] font-mono text-white/25">{index}</span>
    <span className="text-[10px] uppercase tracking-[0.15em] text-white/40">{label}</span>
  </div>
)

const HomePage: FC = () => (
  <div className="min-h-screen" style={{ backgroundColor: 'var(--color-background)', color: 'var(--color-on-surface)' }}>
    {/* Nav */}
    <nav className="fixed top-0 w-full z-50 flex justify-between items-center px-6 md:px-10 h-16 border-b border-white/5"
      style={{ backgroundColor: 'rgba(14,14,14,0.85)', backdropFilter: 'blur(16px)' }}>
      <Link to="/" className="flex items-center gap-2.5">
        <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: 'var(--color-primary)' }}>
          <span className="font-headline text-lg font-black" style={{ color: 'var(--color-on-primary)' }}>文</span>
        </div>
        <span className="font-headline text-lg font-black text-white tracking-tight">The Bunko</span>
      </Link>
      <div className="hidden md:flex items-center gap-8">
        {sections.map((s) => (
          <Link key={s.to} to={s.to} className="text-[11px] uppercase tracking-[0.1em] text-white/50 hover:text-white transition-colors">
            {s.title}
          </Link>
        ))}
        <Link to="/docs" className="text-[11px] uppercase tracking-[0.1em] text-white/50 hover:text-white transition-colors">
          Docs
        </Link>
      </div>
      <Link
        to="/dashboard"
        className="font-headline px-5 py-2 rounded-full text-sm font-bold transition-transform hover:scale-105 active:scale-95"
        style={{ backgroundColor: 'var(--color-primary)', color: 'var(--color-on-primary)' }}
      >
        Open App
      </Link>
    </nav>

    <main>
      {/* Hero */}
      <section className="min-h-screen flex flex-col items-center justify-center px-6 pt-16 relative overflow-hidden">
        {/* Decorative hairline grid, purely textural */}
        <div
          className="absolute inset-0 z-0 pointer-events-none hidden md:grid"
          style={{ gridTemplateColumns: '148px 1fr 1fr 1fr 148px', gridTemplateRows: '96px 1fr 180px' }}
          aria-hidden="true"
        >
          {Array.from({ length: 15 }).map((_, i) => (
            <div key={i} className="border border-white/[0.04]" />
          ))}
        </div>

        <div
          className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[500px] h-[500px] rounded-full blur-[160px] opacity-[0.07] pointer-events-none"
          style={{ backgroundColor: 'var(--color-primary)' }}
          aria-hidden="true"
        />

        <div className="relative z-10 text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/10 text-white/50 text-xs font-bold uppercase tracking-widest mb-8">
            <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: 'var(--color-primary)' }} aria-hidden="true" />
            {skills.length + prompts.length} real files, ready to copy
          </div>

          <h1 className="font-headline font-black text-white mb-6 tracking-tight leading-[1.05]" style={{ fontSize: 'clamp(2.75rem, 7vw, 5rem)' }}>
            A skill library you actually
            <br />
            <span style={{ color: 'var(--color-primary)' }}>paste into your project.</span>
          </h1>

          <p className="text-white/50 text-lg font-light max-w-xl mx-auto mb-10 leading-relaxed">
            Copy-ready SKILL.md files, prompts, and coding rules — no marketplace,
            no install step, no lock-in. Just the files.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-6">
            <Link
              to="/library"
              className="font-headline flex items-center gap-2 px-7 py-3.5 rounded-full font-bold transition-all hover:scale-105 active:scale-95"
              style={{ backgroundColor: 'var(--color-primary)', color: 'var(--color-on-primary)' }}
            >
              Browse the library
              <ArrowRight size={16} />
            </Link>
            <Link
              to="/dashboard"
              className="font-headline flex items-center gap-2 px-7 py-3.5 rounded-full font-bold text-white border border-white/10 transition-all hover:border-white/30"
            >
              View dashboard
            </Link>
          </div>

          <p className="text-[10px] uppercase tracking-[0.15em] text-white/25">
            No sign-up · No paywall · No lock-in
          </p>
        </div>
      </section>

      {/* What's here */}
      <section className="border-t border-white/10">
        <SectionBar index="01" label="What's in it" />
        <div className="max-w-6xl mx-auto px-6 py-20">
          <h2 className="font-headline font-black text-3xl md:text-4xl text-white text-center mb-16 tracking-tight">
            Four libraries, one place to look.
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-white/10 divide-y sm:divide-y-0 divide-x-0 sm:divide-x divide-white/10">
          {sections.map((s, i) => (
            <Link
              key={s.to}
              to={s.to}
              className="group flex flex-col p-8 transition-colors hover:bg-white/[0.02]"
            >
              <div className="w-full h-24 border border-white/10 flex items-center justify-center mb-6 group-hover:border-white/20 transition-colors">
                <span className="material-symbols-outlined text-[var(--color-primary)]" style={{ fontSize: '30px' }} aria-hidden="true">
                  {s.icon}
                </span>
              </div>
              <span className="text-[10px] font-mono text-white/25 mb-2">0{i + 1}</span>
              <div className="flex items-baseline gap-2 mb-3">
                <h3 className="font-headline font-black text-xl text-white">{s.title}</h3>
                <span className="font-headline text-sm text-white/30">{s.count}</span>
              </div>
              <p className="text-white/50 text-sm leading-relaxed flex-1">{s.desc}</p>
              <div className="flex items-center justify-between mt-6 pt-4 border-t border-white/10">
                <span className="text-[9px] uppercase tracking-[0.15em] text-white/30">Browse</span>
                <span
                  className="w-[18px] h-[18px] flex items-center justify-center text-[10px] border border-white/15 transition-colors group-hover:border-[var(--color-primary)] group-hover:text-[var(--color-primary)]"
                  aria-hidden="true"
                >
                  <ArrowRight size={10} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="border-t border-white/10" style={{ backgroundColor: 'var(--color-surface-container-low)' }}>
        <SectionBar index="02" label="How it works" />
        <div className="max-w-4xl mx-auto px-6 py-20">
          <h2 className="font-headline font-black text-3xl md:text-4xl text-white text-center mb-16 tracking-tight">
            Find it. Copy it. Go.
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/10 border-t border-white/10">
            {steps.map((step, i) => (
              <div key={step.title} className="text-center px-8 py-10">
                <div className="w-11 h-11 rounded-full flex items-center justify-center mx-auto mb-5 text-[var(--color-primary)]"
                  style={{ backgroundColor: 'rgba(230,253,84,0.1)' }}>
                  {step.icon}
                </div>
                <h3 className="font-headline font-black text-white mb-2">
                  <span className="text-white/20 mr-1 font-mono text-sm">0{i + 1}</span> {step.title}
                </h3>
                <p className="text-white/50 text-sm leading-relaxed max-w-xs mx-auto">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-white/10">
        <SectionBar index="03" label="Get started" />
        <div className="max-w-2xl mx-auto px-6 py-28 text-center">
          <h2 className="font-headline font-black text-3xl md:text-5xl tracking-tight text-white mb-8">
            Find what you need. Copy it. Go.
          </h2>
          <Link
            to="/library"
            className="font-headline inline-flex items-center gap-2 px-8 py-4 rounded-full font-bold transition-all hover:scale-105 active:scale-95"
            style={{ backgroundColor: 'var(--color-primary)', color: 'var(--color-on-primary)' }}
          >
            Browse the library
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </main>

    <Footer />
  </div>
)

export default HomePage
