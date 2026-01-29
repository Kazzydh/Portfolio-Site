import { projects } from "../data/Projects"
import ProjectCard from "../components/ProjectCard"

export default function Projects() {
  return (
    <section>
      <h1 style={{ marginTop: 0 }}>Projects</h1>
      <p style={{ opacity: 0.85, maxWidth: 720 }}>
        A selection of my work across design, development, and coursework.
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: 12,
          marginTop: 16,
        }}
      >
        {projects.map((p) => (
          <ProjectCard key={p.slug} project={p} />
        ))}
      </div>
    </section>
  )
}
