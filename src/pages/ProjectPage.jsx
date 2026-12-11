import { Link, useParams } from 'react-router-dom'
import ProjectDetails from '../components/ProjectDetails.jsx'
import { getNeighbours, getProject } from '../data/projects.js'

export default function ProjectPage() {
  const { slug } = useParams()
  const project = getProject(slug)

  if (!project) {
    return (
      <main className="mx-auto flex min-h-screen max-w-xl flex-col items-center justify-center px-5 text-center">
        <h1 className="text-5xl">Project not found</h1>
        <p className="mt-4 text-graphite">There is no project at this address. It may have been renamed or removed.</p>
        <Link to="/" state={{ scrollTo: 'projects' }} className="btn mt-8">
          Back to work
        </Link>
      </main>
    )
  }

  const { prev, next } = getNeighbours(slug)
  return <ProjectDetails project={project} prev={prev} next={next} />
}
