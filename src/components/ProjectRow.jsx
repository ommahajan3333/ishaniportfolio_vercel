import { Link } from 'react-router-dom'
import ProjectVisual from './ProjectVisual.jsx'

// One row of the work index. Reads only the `project` object from data/projects.js.
export default function ProjectRow({ project: p, delay = 0 }) {
  return (
    <li className="border-b border-rule" data-reveal style={{ transitionDelay: `${delay}ms` }}>
      <Link
        to={`/project/${p.slug}`}
        className="group -mx-4 grid gap-5 px-4 py-7 transition-colors duration-300 hover:bg-ink/[0.03] sm:grid-cols-[10rem_1fr] md:grid-cols-[12rem_1fr_14rem] md:gap-8"
      >
        <div className="aspect-[40/22] w-40 bg-rule/40 transition-colors duration-300 group-hover:bg-second/25 md:w-48">
          <ProjectVisual type={p.visual} image={p.image} title={p.title} interactive />
        </div>
        <div>
          <h3 className="text-2xl transition-colors duration-300 group-hover:text-accent-ink sm:text-[1.7rem]">
            <span className="u-grow">{p.title}</span>
          </h3>
          <p className="mt-2 max-w-[52ch] text-graphite">{p.tagline}</p>
        </div>
        <p className="text-[15px] text-graphite md:pt-1.5">{p.tags.join(', ')}</p>
      </Link>
    </li>
  )
}
