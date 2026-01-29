export default function Contact() {
  return (
    <section style={{ display: "grid", gap: 12 }}>
      <h1 style={{ marginTop: 0 }}>Contact</h1>
      <p style={{ opacity: 0.9 }}>
        Want to collaborate or chat? Email is best.
      </p>

      <div style={{ display: "grid", gap: 6 }}>
        <p style={{ margin: 0 }}>
          <strong>Email:</strong> your@email.com
        </p>
        <p style={{ margin: 0 }}>
          <strong>LinkedIn:</strong> linkedin.com/in/your-handle
        </p>
        <p style={{ margin: 0 }}>
          <strong>GitHub:</strong> github.com/your-username
        </p>
      </div>
    </section>
  )
}
