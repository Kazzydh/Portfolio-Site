export default function Resume() {
    return (
        <section style={{ display: "grid", gap: 12 }}>
            <h1 style={{ marginTop: 0 }}>Resume</h1>
            <p style={{ opacity: 0.9 }}>
                Download my resume or view it below.
            </p>

            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                <a
                    href="./resume.pdf"
                    download
                    style={{
                        textDecoration: "none",
                        border: "1px solid #111",
                        padding: "10px 14px",
                        borderRadius: 12,
                        fontWeight: 700,
                    }}
                >
                    Download Resume
                </a>

                <a
                    href="./resume.pdf"
                    target="_blank"
                    rel="noreferrer"
                    style={{
                        textDecoration: "none",
                        border: "1px solid #eee",
                        padding: "10px 14px",
                        borderRadius: 12,
                        fontWeight: 700,
                    }}
                >
                    Open in New Tab
                </a>
            </div>

            <div style={{ border: "1px solid #eee", borderRadius: 14, overflow: "hidden" }}>
                <iframe
                    title="Resume"
                    src="./resume.pdf"
                    style={{ width: "100%", height: "75vh", border: "none" }}
                />
            </div>
        </section>
    )
}
