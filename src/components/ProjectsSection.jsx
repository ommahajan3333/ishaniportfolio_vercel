import { projects } from '../data/projects.js'
import ProjectRow from './ProjectRow.jsx'

export default function ProjectsSection() {
  return (
    <section id="projects" className="section">
      <div data-reveal>
        <h2 className="section-title">
          <span className="h-mark">Work</span>
        </h2>
        <p className="mt-4 max-w-[56ch] text-graphite">
          Each project starts with a business problem. Open one to see the problem, how it was built and what it changed.
        </p>
      </div>
      <ul className="mt-8 border-t border-rule">
        {projects.map((p, i) => (
          <ProjectRow key={p.slug} project={p} delay={i * 70} />
        ))}
      </ul>
    </section>
  )
}
