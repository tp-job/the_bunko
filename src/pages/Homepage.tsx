import type { FC } from 'react'
import { Link } from 'react-router-dom'
import Footer from '../layouts/Footer'
import { skills } from '../data/skill_data'
import { prompts } from '../data/prompts'
import { ruleSets } from '../data/rules'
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
]

const steps = [
  { icon: <Search size={20} />, title: 'Browse', desc: 'Filter by category or search across everything from one bar.' },
  { icon: <Copy size={20} />, title: 'Copy', desc: 'One click puts the real file — not a snippet — on your clipboard.' },
  { icon: <FolderInput size={20} />, title: 'Paste', desc: 'Drop it into your project. No accounts, no build step, no lock-in.' },
]

const HomePage: FC = () => (
  <div className="min-h-screen" style={{ backgroundColor: 'var(--color-background)', color: 'var(--color-on-surface)' }}>
    {/* Nav */}
    <nav className="fixed top-0 w-full z-50 flex justify-between items-center px-6 md:px-10 py-5 border-b border-white/5"
      style={{ backgroundColor: 'rgba(14,14,14,0.85)', backdropFilter: 'blur(16px)' }}>
      <Link to="/" className="flex items-center gap-2.5">
        <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: 'var(--color-primary)' }}>
          <span className="font-headline text-lg font-black" style={{ color: 'var(--color-on-primary)' }}>文</span>
        </div>
        <span className="font-headline text-lg font-black text-white tracking-tight">The Bunko</span>
      </Link>
      <div className="hidden md:flex items-center gap-8">
        {sections.map((s) => (
          <Link key={s.to} to={s.to} className="font-headline text-sm text-white/60 hover:text-white transition-colors">
            {s.title}
          </Link>
        ))}
        <Link to="/docs" className="font-headline text-sm text-white/60 hover:text-white transition-colors">
          Docs
        </Link>
      </div>
      <Link
        to="/dashboard"
        className="font-headline px-5 py-2.5 rounded-full text-sm font-bold transition-transform hover:scale-105 active:scale-95"
        style={{ backgroundColor: 'var(--color-primary)', color: 'var(--color-on-primary)' }}
      >
        Open App
      </Link>
    </nav>

    <main>
      {/* Hero */}
      <section className="min-h-screen flex flex-col items-center justify-center px-6 pt-20 relative overflow-hidden">
        <div
          className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[500px] h-[500px] rounded-full blur-[160px] opacity-[0.07] pointer-events-none"
          style={{ backgroundColor: 'var(--color-primary)' }}
          aria-hidden="true"
        />

        <div className="relative z-10 text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/10 text-white/50 text-xs font-bold uppercase tracking-widest mb-8">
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

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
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
        </div>
      </section>

      {/* What's here */}
      <section className="py-28 px-6 border-t border-white/5">
        <div className="max-w-5xl mx-auto">
          <h2 className="font-headline font-black text-3xl md:text-4xl text-white text-center mb-16 tracking-tight">
            What's in it
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {sections.map((s) => (
              <Link
                key={s.to}
                to={s.to}
                className="group p-8 rounded-2xl border border-white/10 hover:border-white/20 transition-colors"
                style={{ backgroundColor: 'var(--color-surface-container-low)' }}
              >
                <span className="material-symbols-outlined text-[var(--color-primary)] mb-6 block" style={{ fontSize: '32px' }} aria-hidden="true">
                  {s.icon}
                </span>
                <div className="flex items-baseline gap-2 mb-3">
                  <h3 className="font-headline font-black text-2xl text-white">{s.title}</h3>
                  <span className="font-headline text-sm text-white/30">{s.count}</span>
                </div>
                <p className="text-white/50 text-sm leading-relaxed mb-6">{s.desc}</p>
                <span className="font-headline flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white/40 group-hover:text-[var(--color-primary)] transition-colors">
                  Browse
                  <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-28 px-6 border-t border-white/5" style={{ backgroundColor: 'var(--color-surface-container-low)' }}>
        <div className="max-w-4xl mx-auto">
          <h2 className="font-headline font-black text-3xl md:text-4xl text-white text-center mb-16 tracking-tight">
            How it works
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {steps.map((step, i) => (
              <div key={step.title} className="text-center">
                <div className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-5 text-[var(--color-primary)]"
                  style={{ backgroundColor: 'rgba(230,253,84,0.1)' }}>
                  {step.icon}
                </div>
                <h3 className="font-headline font-black text-white mb-2">
                  <span className="text-white/20 mr-1">{i + 1}.</span> {step.title}
                </h3>
                <p className="text-white/50 text-sm leading-relaxed max-w-xs mx-auto">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-28 px-6 text-center border-t border-white/5">
        <div className="max-w-2xl mx-auto">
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
