import { useParams, Link } from "react-router-dom"
import { projects } from "../data/Projects"

export default function ProjectDetail() {
  const { slug } = useParams()
  const project = projects.find((p) => p.slug === slug)

  if (!project) {
    return (
      <section>
        <h1>Project not found</h1>
        <Link to="/projects">Back to Projects</Link>
      </section>
    )
  }

  return (
    <section>
      <img
        src={project.image}
        alt={project.title}
        style={{
          width: "100%",
          maxHeight: 220,
          objectFit: "cover",
          borderRadius: 16,
        }}
      />
      <h1>{project.title}</h1>
      <p>{project.overview}</p>

      <Link to="/projects">← Back to Projects</Link>
    </section>
  )
}
