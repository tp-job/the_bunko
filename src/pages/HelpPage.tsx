import type { FC } from 'react'
import { Link } from 'react-router-dom'
import { ChevronRight, ArrowLeft } from 'lucide-react'
import { Badge } from '../components/ui/badge'

const faqs = [
  {
    q: 'How do I use something I find here?',
    a: 'Click Copy on any skill, prompt, or rule set — the exact file content goes on your clipboard. Skills also show the path they expect inside a project (e.g. .claude/skills/security/SKILL.md), and most items have a Save/download control if you\'d rather write the file directly.',
  },
  {
    q: 'The Copy button says "Press Ctrl+C" instead of copying — what happened?',
    a: 'Some browsers block clipboard access outside a secure (https) context, or when the page hasn\'t been interacted with yet. Click once anywhere on the page, then try Copy again. If it still fails, select the text in the code block manually and copy it with Ctrl+C / Cmd+C.',
  },
  {
    q: 'What does the ⌘K search bar search?',
    a: 'Everything at once — skill titles, tags, and categories; prompt titles and tags; and rule set names. Press Ctrl+K (or Cmd+K on Mac) from any page in the app to jump to it, or click the search bar directly.',
  },
  {
    q: 'How is the library organized?',
    a: 'Skills live under categories like Frontend, Backend, Design, Security, and DevOps. Prompts are grouped by task (Review, Refactor, Debugging, and so on). Rules are grouped into sets — Code, Git, and Security — each broken into sections.',
  },
  {
    q: 'Do I need an account?',
    a: 'No. Nothing here requires sign-in. The only thing stored locally is your appearance preference (density and reduce-motion), saved in your browser and never sent anywhere.',
  },
  {
    q: 'Where do the dashboard numbers come from?',
    a: 'They\'re computed directly from the skill, prompt, and rule files in the repo every time the page loads — categories, monthly additions, and recent items are all real, not simulated.',
  },
  {
    q: 'I found a bug or want to suggest a skill.',
    a: 'Open an issue on the GitHub repository below with what you found or what you\'d like added.',
  },
]

const HelpPage: FC = () => (
  <div className="relative flex flex-col min-h-screen pb-20" style={{ backgroundColor: 'var(--color-background)' }}>
    <div className="flex-1 px-8 md:px-16 py-12 lg:max-w-3xl mx-auto w-full font-body">

      {/* Breadcrumbs */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[10px] font-headline uppercase tracking-[0.2em] text-white/40 mb-8">
        <Link to="/dashboard" className="hover:text-primary transition-colors rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-primary)]">
          The Bunko
        </Link>
        <ChevronRight size={10} aria-hidden="true" />
        <span className="text-white" aria-current="page">Help</span>
      </nav>

      {/* Hero */}
      <header className="mb-14">
        <Badge variant="primary" className="mb-5">Help</Badge>
        <h1 className="font-headline text-5xl md:text-6xl font-black tracking-tighter mb-4 text-white">
          Questions & answers
        </h1>
        <p className="text-xl text-white/60 font-light leading-relaxed max-w-2xl">
          The short version: find it, copy it, paste it into your project. Here's
          everything else.
        </p>
      </header>

      {/* FAQ */}
      <div className="space-y-4 mb-16">
        {faqs.map((item) => (
          <details
            key={item.q}
            className="group p-6 rounded-2xl bg-white/5 border border-white/10 open:border-white/20 transition-colors"
          >
            <summary className="font-headline font-bold text-white cursor-pointer list-none flex items-center justify-between gap-4">
              {item.q}
              <ChevronRight size={16} className="flex-shrink-0 transition-transform group-open:rotate-90 text-white/30" aria-hidden="true" />
            </summary>
            <p className="text-sm text-white/50 leading-relaxed mt-4 font-light">{item.a}</p>
          </details>
        ))}
      </div>

      {/* Report / contact */}
      <div className="bg-surface-container-high rounded-2xl p-8 border-l-4 border-primary shadow-2xl mb-16">
        <h4 className="font-headline font-black text-primary text-sm uppercase tracking-widest mb-3">
          Still stuck?
        </h4>
        <p className="text-sm text-white/60 leading-relaxed font-light">
          Open an issue on{' '}
          <a
            href="https://github.com/tp-job/the_bunko/issues"
            target="_blank"
            rel="noreferrer"
            className="text-white/80 hover:text-primary underline underline-offset-2 transition-colors"
          >
            github.com/tp-job/the_bunko/issues
          </a>{' '}
          with what you were trying to do and what happened instead.
        </p>
      </div>

      {/* Footer nav */}
      <nav className="pt-8 border-t border-white/5">
        <Link to="/dashboard" className="group inline-flex rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-primary)]">
          <span className="flex items-center gap-3 font-headline font-black text-white group-hover:text-primary transition-colors text-sm uppercase tracking-widest">
            <ArrowLeft size={18} aria-hidden="true" />
            Dashboard
          </span>
        </Link>
      </nav>
    </div>
  </div>
)

export default HelpPage
