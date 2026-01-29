import NavBar from "./NavBar" //IGNORE ERROR -- THIS WORKS

export default function Layout({ children }) {
  return (
    <div style={{ minHeight: "100vh" }}>
      <div style={{ maxWidth: 980, margin: "0 auto", padding: "0 16px" }}>
        <NavBar />
        <main style={{ padding: "24px 0 56px", minHeight: "70vh" }}>
          {children}
        </main>

        <footer style={{ padding: "24px 0", borderTop: "1px solid #eee" }}>
          <small>© {new Date().getFullYear()} Kazzy</small>
        </footer>
      </div>
    </div>
  )
}
