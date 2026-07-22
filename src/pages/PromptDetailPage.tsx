import type { FC } from 'react'
import { Navigate, Link, useParams } from 'react-router-dom'
import { ChevronRight, ArrowLeft } from 'lucide-react'
import { Badge } from '../components/ui/badge'
import CodeBlock from '../components/CodeBlock'
import CopyButton from '../components/CopyButton'
import { getPrompt } from '../data/prompts'

const PromptDetailPage: FC = () => {
  const { slug } = useParams<{ slug: string }>()
  const prompt = getPrompt(slug)

  if (!prompt) {
    return <Navigate to="/prompts" replace />
  }

  return (
    <div className="relative flex flex-col min-h-screen pb-20" style={{ backgroundColor: 'var(--color-background)' }}>
      <div className="flex-1 px-8 md:px-16 py-12 lg:max-w-4xl mx-auto w-full font-body">

        {/* Breadcrumbs */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[10px] font-headline uppercase tracking-[0.2em] text-white/40 mb-8">
          <Link to="/dashboard" className="hover:text-primary transition-colors rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-primary)]">
            The Bunko
          </Link>
          <ChevronRight size={10} aria-hidden="true" />
          <Link to="/prompts" className="hover:text-primary transition-colors rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-primary)]">
            Prompts
          </Link>
          <ChevronRight size={10} aria-hidden="true" />
          <span className="text-white" aria-current="page">{prompt.title}</span>
        </nav>

        {/* Hero */}
        <header className="mb-12">
          <div className="flex items-center gap-4 mb-5">
            <Badge variant="secondary">{prompt.category}</Badge>
            <span className="text-[10px] uppercase tracking-[0.2em] text-white/30 font-headline">
              Added {prompt.dateAdded}
            </span>
          </div>
          <h1 className="font-headline text-5xl md:text-6xl font-black tracking-tighter mb-6 text-white">
            {prompt.title}
          </h1>
          <p className="text-xl text-white/60 font-light leading-relaxed max-w-2xl mb-6">
            {prompt.description}
          </p>
          <div className="flex flex-wrap gap-2 mb-8">
            {prompt.tags.map((tag) => (
              <span key={tag} className="text-[9px] font-bold uppercase tracking-widest text-white/40 bg-white/5 px-2.5 py-1 rounded-full">
                {tag}
              </span>
            ))}
          </div>

          <CopyButton
            value={prompt.body}
            variant="solid"
            label="Copy prompt"
            copiedLabel="Copied to clipboard"
          />
        </header>

        {/* Prompt body */}
        <CodeBlock
          value={prompt.body}
          title="Prompt text"
          filename={`${prompt.slug}.md`}
        />

        <p className="text-white/40 text-sm leading-relaxed mt-6">
          Paste this as your first message, then add your code, diff, or file tree
          underneath. Everything here is plain text — it works in any assistant, and
          drops into <code className="font-mono text-white/60">.claude/commands/</code> as a
          slash command unchanged.
        </p>

        {/* Back */}
        <nav className="pt-16 mt-16 border-t border-white/5">
          <Link to="/prompts" className="group inline-flex rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-primary)]">
            <span className="flex items-center gap-3 font-headline font-black text-white group-hover:text-primary transition-colors text-sm uppercase tracking-widest">
              <ArrowLeft size={18} aria-hidden="true" />
              All Prompts
            </span>
          </Link>
        </nav>
      </div>
    </div>
  )
}

export default PromptDetailPage
