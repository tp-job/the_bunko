import type { FC } from 'react'
import { Link } from 'react-router-dom'
import { ChevronRight, ArrowLeft, Layers, FolderTree, Wrench } from 'lucide-react'
import { Badge } from '../components/ui/badge'
import CodeBlock from '../components/CodeBlock'
import { skills } from '../data/skill_data'
import { prompts } from '../data/prompts'
import { ruleSets } from '../data/rules'

const projectTree = `src/
├─ data/
│  ├─ skill_data/
│  │  ├─ skills/*.md      # one SKILL.md per skill (frontmatter + body)
│  │  ├─ catalog.ts       # display metadata: category, icon, tags, version
│  │  └─ index.ts         # loads the .md files at build time
│  ├─ prompt_data/
│  │  └─ prompts/*.md     # one prompt per file (frontmatter + body)
│  ├─ rule_data/
│  │  └─ rule_data.json   # rule sets, sections, and individual rules
│  ├─ prompts.ts          # loader for prompt_data
│  ├─ rules.ts            # loader for rule_data
│  └─ dashboardStats.ts   # stats/charts computed from the above
├─ components/            # CopyButton, CodeBlock, cards, charts
├─ pages/                 # one file per route
└─ layouts/                # sidebar, top bar, footer`

const newSkillSteps = `# 1. Create the skill file
touch src/data/skill_data/skills/my-new-skill.md

# 2. Add frontmatter + body
cat > src/data/skill_data/skills/my-new-skill.md <<'EOF'
---
name: my-new-skill
description: What it does. Use when <trigger 1>, <trigger 2>.
---

# My New Skill

...content...
EOF

# 3. Add a catalog entry in src/data/skill_data/catalog.ts
#    (title, category, icon, tags, version, author, dateAdded)

# 4. Restart the dev server — it picks up the new file automatically
npm run dev`

const techStack = [
  { name: 'React 19 + TypeScript', desc: 'Component tree, strict typing throughout' },
  { name: 'Vite', desc: 'Dev server and production build' },
  { name: 'Tailwind CSS v4', desc: 'Utility styling, theme tokens in src/index.css' },
  { name: 'React Router', desc: 'Client-side routing for every page below' },
  { name: 'Recharts', desc: 'Dashboard charts (bar + donut)' },
  { name: 'lucide-react', desc: 'Icon set used across the UI' },
]

const ProjectDocsPage: FC = () => {
  return (
    <div className="relative flex flex-col min-h-screen pb-20" style={{ backgroundColor: 'var(--color-background)' }}>
      <div className="flex-1 px-8 md:px-16 py-12 lg:max-w-4xl mx-auto w-full font-body">

        {/* Breadcrumbs */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[10px] font-headline uppercase tracking-[0.2em] text-white/40 mb-8">
          <Link to="/dashboard" className="hover:text-primary transition-colors rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-primary)]">
            The Bunko
          </Link>
          <ChevronRight size={10} aria-hidden="true" />
          <span className="text-white" aria-current="page">Documentation</span>
        </nav>

        {/* Hero */}
        <header className="mb-16">
          <div className="flex items-center gap-4 mb-5">
            <Badge variant="primary">Documentation</Badge>
          </div>
          <h1 className="font-headline text-5xl md:text-6xl font-black tracking-tighter mb-6 text-white">
            What The Bunko <span className="text-[var(--color-primary)]">is</span>
          </h1>
          <p className="text-xl text-white/60 font-light leading-relaxed max-w-2xl">
            A static library of real, copy-ready files — {skills.length} skills, {prompts.length} prompts,
            and {ruleSets.length} rule sets. Browse it, copy what you need, paste it into your own project.
            There's no backend, no account, and no marketplace lock-in: every item is plain text you keep.
          </p>
        </header>

        <div className="space-y-16">
          {/* How to use it */}
          <section>
            <h2 className="font-headline text-2xl font-black mb-6 flex items-center gap-3 text-white uppercase tracking-widest">
              How to use it
              <span className="h-px flex-1 bg-outline-variant/20" aria-hidden="true" />
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
                <h4 className="font-headline font-black text-white mb-2 uppercase tracking-wider text-sm">1. Find it</h4>
                <p className="text-sm text-white/50 leading-relaxed">
                  Filter by category on the Library, Prompts, or Rules pages, or press{' '}
                  <kbd className="font-mono text-[11px] bg-white/10 px-1.5 py-0.5 rounded">⌘K</kbd> to search everything at once.
                </p>
              </div>
              <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
                <h4 className="font-headline font-black text-white mb-2 uppercase tracking-wider text-sm">2. Copy it</h4>
                <p className="text-sm text-white/50 leading-relaxed">
                  Every item has a Copy button that puts the exact file on your clipboard — the same
                  content you'd get from opening the file directly, frontmatter included for skills.
                </p>
              </div>
              <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
                <h4 className="font-headline font-black text-white mb-2 uppercase tracking-wider text-sm">3. Paste it</h4>
                <p className="text-sm text-white/50 leading-relaxed">
                  Skills show their intended path (e.g. <code className="font-mono text-white/70">.claude/skills/security/SKILL.md</code>).
                  A Save/download control is also available if you'd rather write the file directly.
                </p>
              </div>
            </div>
          </section>

          {/* Project structure */}
          <section>
            <h2 className="font-headline text-2xl font-black mb-6 flex items-center gap-3 text-white uppercase tracking-widest">
              <FolderTree size={20} className="text-primary" aria-hidden="true" />
              Project structure
              <span className="h-px flex-1 bg-outline-variant/20" aria-hidden="true" />
            </h2>
            <p className="mb-6 text-white/70 leading-7 font-light">
              Content is data, not markup. Every skill and prompt is its own markdown file with YAML
              frontmatter; rules live in a single JSON file. Pages read this at build time and render it —
              nothing is hand-typed into a component.
            </p>
            <CodeBlock value={projectTree} title="src/" />
          </section>

          {/* Adding content */}
          <section>
            <h2 className="font-headline text-2xl font-black mb-6 flex items-center gap-3 text-white uppercase tracking-widest">
              <Layers size={20} className="text-primary" aria-hidden="true" />
              Adding a new skill
              <span className="h-px flex-1 bg-outline-variant/20" aria-hidden="true" />
            </h2>
            <p className="mb-6 text-white/70 leading-7 font-light">
              New content is a markdown file plus one catalog entry — no database, no admin panel.
            </p>
            <CodeBlock value={newSkillSteps} title="Terminal" filename="my-new-skill.md" />
          </section>

          {/* Tech stack */}
          <section>
            <h2 className="font-headline text-2xl font-black mb-6 flex items-center gap-3 text-white uppercase tracking-widest">
              <Wrench size={20} className="text-primary" aria-hidden="true" />
              Built with
              <span className="h-px flex-1 bg-outline-variant/20" aria-hidden="true" />
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 list-none p-0">
              {techStack.map((t) => (
                <li key={t.name} className="p-5 rounded-xl bg-white/5 border border-white/10">
                  <p className="font-headline font-black text-white text-sm mb-1">{t.name}</p>
                  <p className="text-xs text-white/50">{t.desc}</p>
                </li>
              ))}
            </ul>
          </section>

          {/* Deployment pointer */}
          <div className="bg-surface-container-high rounded-2xl p-8 border-l-4 border-primary shadow-2xl">
            <h4 className="font-headline font-black text-primary text-sm uppercase tracking-widest mb-3">
              Deploying this site
            </h4>
            <p className="text-sm text-white/60 leading-relaxed font-light">
              This is a static Vite build — <code className="font-mono text-white/80">npm run build</code> outputs
              a <code className="font-mono text-white/80">dist/</code> folder that any static host can serve.
              The repo includes a <code className="font-mono text-white/80">render.yaml</code> for a one-click
              Render.com static site, with a rewrite rule so client-side routes work on refresh.
            </p>
          </div>

          {/* Footer nav */}
          <div className="flex justify-between items-center pt-16 border-t border-white/5">
            <Link to="/dashboard" className="group rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-primary)]">
              <span className="block text-[10px] uppercase tracking-[0.3em] text-white/30 mb-2 font-bold font-headline">Back</span>
              <span className="flex items-center gap-3 font-headline font-black text-white group-hover:text-primary transition-all text-sm uppercase tracking-widest">
                <ArrowLeft size={18} aria-hidden="true" />
                Dashboard
              </span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProjectDocsPage
