import { useState } from "react"

const inputStyle = {
  width: "90%",
  padding: "10px 10px",
  borderRadius: 12,
  border: "1px solid #eee",
  outline: "none",
  fontSize: 14,
  lineHeight: 1.4,
  background: "white",
}

export default function Contact() {
  const [status, setStatus] = useState("idle") // idle | sending | success | error

  // Replace with your real Formspree endpoint when ready
  const FORMSPREE_ENDPOINT = "https://formspree.io/f/xykjjrjn"

  async function handleSubmit(e) {
    e.preventDefault()
    setStatus("sending")

    const form = e.currentTarget
    const formData = new FormData(form)

    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" },
      })

      if (res.ok) {
        form.reset()
        setStatus("success")
      } else {
        setStatus("error")
      }
    } catch {
      setStatus("error")
    }
  }

  return (
    <section style={{ display: "grid", gap: 16 }}>
      <div style={{ display: "grid", gap: 12 }}>
        <h1 style={{ marginTop: 0 }}>Contact</h1>
        <p style={{ opacity: 0.9, margin: 0 }}>
          Want to collaborate or chat? Email is best — or send a quick message here.
        </p>
      </div>

      <div className="contact-layout" style={{ display: "grid", gap: 16 }}>
        {/* Left: Form */}
        <div style={{ border: "1px solid #eee", borderRadius: 16, padding: 18 }}>
          <form onSubmit={handleSubmit} style={{ display: "grid", gap: 12 }}>
            {/* Honeypot field (spam trap) */}
            <input
              type="text"
              name="_gotcha"
              tabIndex="-1"
              autoComplete="off"
              style={{ display: "none" }}
            />

            <div className="contact-two-col" style={{ display: "grid", gap: 12 }}>
              <div style={{ display: "grid", gap: 6 }}>
                <label htmlFor="name" style={{ fontWeight: 700 }}>
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  required
                  placeholder="Your name"
                  style={inputStyle}
                />
              </div>

              <div style={{ display: "grid", gap: 6 }}>
                <label htmlFor="email" style={{ fontWeight: 700 }}>
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder="you@email.com"
                  style={inputStyle}
                />
              </div>
            </div>

            <div style={{ display: "grid", gap: 6 }}>
              <label htmlFor="message" style={{ fontWeight: 700 }}>
                Message
              </label>
              <textarea
                id="message"
                name="message"
                required
                placeholder="What would you like to talk about?"
                rows={5}
                style={{ ...inputStyle, resize: "vertical" }}
              />
            </div>

            <button
              type="submit"
              disabled={status === "sending"}
              style={{
                border: "1px solid #111",
                borderRadius: 12,
                padding: "10px 14px",
                fontWeight: 800,
                background: "transparent",
                cursor: status === "sending" ? "not-allowed" : "pointer",
                width: "fit-content",
              }}
            >
              {status === "sending" ? "Sending..." : "Send message"}
            </button>

            {status === "success" && (
              <p style={{ margin: 0, fontWeight: 700 }}>✅ Message sent! Thank you.</p>
            )}
            {status === "error" && (
              <p style={{ margin: 0, fontWeight: 700 }}>
                ❌ Something went wrong. You can also email me directly.
              </p>
            )}
          </form>
        </div>

        {/* Right: Contact info */}
        <aside
          style={{
            border: "1px solid #eee",
            borderRadius: 16,
            padding: 18,
            height: "fit-content",
          }}
        >
          <h2 style={{ marginTop: 0, marginBottom: 10, fontSize: 18 }}>Quick Links</h2>

          <div style={{ display: "grid", gap: 10 }}>
            <p style={{ margin: 0 }}>
              <strong>Email: </strong>
              <a href="mailto:Kazzandrahiggins@gmail.com">
                Kazzandrahiggins@gmail.com
              </a>
            </p>

            <p style={{ margin: 0 }}>
              <strong>LinkedIn: </strong>
              <a
                href="https://www.linkedin.com/in/kazzydh/"
                target="_blank"
                rel="noopener noreferrer"
              >
                kazzydh
              </a>
            </p>

            <p style={{ margin: 0 }}>
              <strong>GitHub: </strong>
              <a
                href="https://github.com/kazzydh"
                target="_blank"
                rel="noopener noreferrer"
              >
                kazzydh
              </a>
            </p>
          </div>

          <div style={{ marginTop: 14, opacity: 0.85 }}>
            <p style={{ margin: 0 }}>
              I’m open to internships, freelance, and collaborative projects.
            </p>
          </div>
        </aside>
      </div>

      <style>{`
        .contact-layout {
          grid-template-columns: 1fr;
        }
        .contact-two-col {
          grid-template-columns: 1fr;
        }

        @media (min-width: 800px) {
          .contact-layout {
            grid-template-columns: 1.5fr 1fr;
            align-items: start;
          }
          .contact-two-col {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }
      `}</style>
    </section>
  )
}
