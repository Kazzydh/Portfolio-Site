import { Link } from "react-router-dom"
import { projects } from "../data/Projects"
import ProjectCard from "../components/ProjectCard"

export default function Home() {
  const featured = projects.filter((p) => p.featured)

  return (
    <section style={{ display: "grid", gap: 28 }}>
      <div style={{ paddingTop: 10 }}>
        <h1 style={{ margin: "0 0 10px", fontSize: 40, letterSpacing: -0.5 }}>
          Kazzandra “Kazzy” Higgins
        </h1>
        <p style={{ margin: "0 0 16px", fontSize: 18, opacity: 0.85, maxWidth: 720 }}>
          I’m a designer + developer who builds clean, user-friendly experiences.
          Here are a few projects I’m proud of.
        </p>

        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          <Link
            to="/projects"
            style={{
              textDecoration: "none",
              border: "1px solid #111",
              padding: "10px 14px",
              borderRadius: 12,
              fontWeight: 700,
            }}
          >
            View Projects
          </Link>
          <Link
            to="/contact"
            style={{
              textDecoration: "none",
              border: "1px solid #eee",
              padding: "10px 14px",
              borderRadius: 12,
              fontWeight: 700,
            }}
          >
            Contact
          </Link>
        </div>
      </div>

      <div>
        <div className="projects-grid" style={{ marginTop: 16 }}>
          {featured.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>


      </div>

      <section className="container stack">
        <h2>Skills</h2>
        <div className="two-col">
          <div>Design</div>
          <div>Development</div>
        </div>
      </section>


    </section>
  )
}
