import { Link } from "react-router-dom"

export default function ProjectCard({ project }) {
    return (
        <Link
            to={`/projects/${project.slug}`}
            style={{
                display: "block",
                width: 420,
                textDecoration: "none",
                border: "1px solid #eee",
                borderRadius: 16,
                overflow: "hidden",
            }}
        >
            {/* Image */}
            <div
                style={{
                    
                    height: 160,
                    overflow: "hidden",
                }}
            >
                <img
                    src={project.image}
                    alt={project.title}
                    style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        display: "block",
                    }}
                />
            </div>


            {/* Content */}
            <div style={{ padding: 16 }}>
                <div style={{ display: "flex", justifyContent: "space-between", gap: 12 }}>
                    <div>
                        <h3 style={{ margin: "0 0 6px", color: "inherit" }}>
                            {project.title}
                        </h3>
                        <p style={{ margin: 0, opacity: 0.8 }}>
                            {project.subtitle}
                        </p>
                    </div>
                    <span style={{ opacity: 0.6 }}>{project.year}</span>
                </div>

                <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 12 }}>
                    {project.tools.map((tool) => (
                        <span
                            key={tool}
                            style={{
                                fontSize: 12,
                                padding: "6px 10px",
                                borderRadius: 999,
                                border: "1px solid #eee",
                                opacity: 0.9,
                            }}
                        >
                            {tool}
                        </span>
                    ))}
                </div>
            </div>
        </Link>
    )
}
