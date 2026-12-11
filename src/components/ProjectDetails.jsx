import { Link } from 'react-router-dom'
import WorkflowDiagram from './WorkflowDiagram.jsx'
import ProjectVisual from './ProjectVisual.jsx'
import PlaceholderFlag from './PlaceholderFlag.jsx'
import Footer from './Footer.jsx'
import useReveal from '../hooks/useReveal.js'

const toc = [
  { id: 'overview', label: 'Overview' },
  { id: 'problem', label: 'The problem' },
  { id: 'architecture', label: 'How it is built' },
  { id: 'workflow', label: 'Workflow' },
  { id: 'impact', label: 'What changed' },
  { id: 'links', label: 'Links' },
]

function Block({ id, title, children }) {
  return (
    <section id={id} className="scroll-mt-24 border-t border-rule py-12 first:border-t-0 first:pt-0" data-reveal>
      <h2 className="text-3xl sm:text-4xl">
        <span className="h-mark">{title}</span>
      </h2>
      <div className="mt-6">{children}</div>
    </section>
  )
}

// label / text pairs, ruled like a report table
function Pairs({ items }) {
  return (
    <dl className="border-b border-rule">
      {items.map(([label, text], i) => (
        <div key={i} className="grid gap-1 border-t border-rule py-4 sm:grid-cols-[12rem_1fr] sm:gap-6">
          <dt className="font-medium">{label}</dt>
          <dd className="max-w-[62ch] text-graphite">{text}</dd>
        </div>
      ))}
    </dl>
  )
}

function ExtLink({ href, children }) {
  const external = /^https?:/.test(href)
  return (
    <a href={href} className="link" {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}>
      {children}
      <PlaceholderFlag value={href} />
    </a>
  )
}

export default function ProjectDetails({ project: p, prev, next }) {
  const { overview, architecture, impact, links } = p
  useReveal(p.slug)

  return (
    <main>
      <div className="wrap pb-10 pt-28">
        <Link to="/" state={{ scrollTo: 'projects' }} className="link text-[15px]">
          Back to work
        </Link>

        <header className="mt-8 grid items-end gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <h1 className="text-[clamp(2.6rem,6vw,4.75rem)] leading-[1] tracking-tight">{p.title}</h1>
            <p className="mt-6 max-w-[36ch] font-serif text-2xl leading-snug">{p.tagline}</p>
            <p className="mt-5 text-graphite">{p.tags.join(', ')}</p>
          </div>
          <div className="aspect-[40/22] bg-rule/40">
            <ProjectVisual type={p.visual} image={p.image} title={p.title} />
          </div>
        </header>

        <div className="mt-14 grid gap-12 lg:grid-cols-[180px_1fr]">
          <aside className="hidden lg:block">
            <nav aria-label="On this page" className="sticky top-28 space-y-2 text-[15px]">
              {toc.map((t) => (
                <a key={t.id} href={`#${t.id}`} className="block text-graphite transition-colors hover:text-ink">
                  <span className="u-grow">{t.label}</span>
                </a>
              ))}
            </nav>
          </aside>

          <div className="min-w-0">
            <Block id="overview" title="Overview">
              <Pairs
                items={[
                  ['Purpose', overview.purpose],
                  ['Problem', overview.problem],
                  ['Who it is for', overview.audience],
                ]}
              />
              <h3 className="mb-4 mt-10 text-xl">Objectives</h3>
              <ul className="max-w-[66ch] list-disc space-y-2 pl-5 text-graphite marker:text-rule">
                {overview.objectives.map((o) => (
                  <li key={o}>{o}</li>
                ))}
              </ul>
            </Block>

            <Block id="problem" title="The problem">
              <div className="space-y-5">
                {p.problemIdentification.map((t) => (
                  <p key={t} className="prose-serif">
                    {t}
                  </p>
                ))}
              </div>
            </Block>

            <Block id="architecture" title="How it is built">
              <p className="prose-serif">{architecture.summary}</p>

              <h3 className="mb-4 mt-10 text-xl">Components</h3>
              <Pairs items={architecture.components.map((c) => [<code>{c.name}</code>, c.detail])} />

              <h3 className="mb-4 mt-10 text-xl">Stack</h3>
              <Pairs items={architecture.stack.map((s) => [s.group, s.items.join(', ')])} />

              <h3 className="mb-4 mt-10 text-xl">Key decisions</h3>
              <Pairs items={architecture.decisions.map((d) => [d.title, d.detail])} />
            </Block>

            <Block id="workflow" title="Workflow">
              <WorkflowDiagram steps={p.workflow} />
            </Block>

            <Block id="impact" title="What changed">
              <div className="grid sm:grid-cols-2">
                <div className="pb-6 sm:pb-0 sm:pr-8">
                  <h3 className="text-xl">Before</h3>
                  <p className="mt-3 font-serif text-lg leading-relaxed">{impact.solved}</p>
                </div>
                <div className="border-t border-rule pt-6 sm:border-l sm:border-t-0 sm:pl-8 sm:pt-0">
                  <h3 className="text-xl">After</h3>
                  <p className="mt-3 font-serif text-lg leading-relaxed">{impact.operational}</p>
                </div>
              </div>

              {impact.metrics.length > 0 ? (
                <dl className="mt-12 grid gap-8 sm:grid-cols-3">
                  {impact.metrics.map((m) => (
                    <div key={m.label} className="border-t-4 border-accent pt-4">
                      <dd className="text-5xl font-medium tracking-tight">{m.value}</dd>
                      <dt className="mt-2 font-medium">{m.label}</dt>
                      {m.note && <p className="mt-1 text-[15px] text-graphite">{m.note}</p>}
                    </div>
                  ))}
                </dl>
              ) : (
                import.meta.env.DEV && (
                  <p className="mt-10 max-w-[62ch] border border-dashed border-accent p-4 text-[15px] text-graphite">
                    Developer note, hidden in the built site: add measured numbers to <code>impact.metrics</code> in src/data/projects.js. They show here as large figures.
                  </p>
                )
              )}

              <div className="mt-12">
                <Pairs
                  items={[
                    ['Time and cost', impact.efficiency],
                    ['Productivity', impact.productivity],
                    ['Decisions', impact.decisions],
                    ['Scale', impact.scalability],
                  ]}
                />
              </div>
            </Block>

            <Block id="links" title="Links">
              <ul className="space-y-2">
                <li>
                  <ExtLink href={links.github}>Source code on GitHub</ExtLink>
                </li>
                {links.demo && (
                  <li>
                    <ExtLink href={links.demo}>Live demo</ExtLink>
                  </li>
                )}
                {links.docs && (
                  <li>
                    <ExtLink href={links.docs}>Documentation</ExtLink>
                  </li>
                )}
              </ul>
            </Block>

            <nav aria-label="Project navigation" className="grid gap-6 border-t border-rule pt-10 sm:grid-cols-2">
              <Link to={`/project/${prev.slug}`} className="group">
                <span className="text-[15px] text-graphite">Previous project</span>
                <span className="mt-1 block text-xl transition-colors group-hover:text-accent-ink">
                  <span className="u-grow">{prev.title}</span>
                </span>
              </Link>
              <Link to={`/project/${next.slug}`} className="group sm:text-right">
                <span className="text-[15px] text-graphite">Next project</span>
                <span className="mt-1 block text-xl transition-colors group-hover:text-accent-ink">
                  <span className="u-grow">{next.title}</span>
                </span>
              </Link>
            </nav>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  )
}
