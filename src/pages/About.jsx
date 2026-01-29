export default function About() {
    return (
        <section style={{ display: "grid", gap: 14 }}>
            <h1 style={{ marginTop: 0 }}>About</h1>
            <p style={{ maxWidth: 820, opacity: 0.9 }}>
                I’m Kazzy — I like building projects that feel organized, welcoming, and easy to use.
                My work sits at the intersection of design and development.
            </p>

            <div style={{ display: "grid", gap: 8 }}>
                <h2 style={{ margin: "12px 0 0" }}>Skills</h2>
                <ul style={{ margin: 0, paddingLeft: 18, display: "grid", gap: 6, opacity: 0.9 }}>
                    <li>UI/UX: wireframes, prototypes, usability</li>
                    <li>Web dev: React, APIs, responsive layouts</li>
                    <li>Branding/content: visual systems, product pages, marketing assets</li>
                </ul>
            </div>
        </section>
    )
}
