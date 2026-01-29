import { NavLink } from "react-router-dom"

const linkStyle = ({ isActive }) => ({
  textDecoration: "none",
  fontWeight: isActive ? 700 : 500,
})

export default function NavBar() {
  return (
    <header style={{ padding: "16px 0" }}>
      <nav style={{ display: "flex", gap: 16 }}>
        <NavLink to="/" style={linkStyle} end>Home</NavLink>
        <NavLink to="/projects" style={linkStyle}>Projects</NavLink>
        <NavLink to="/about" style={linkStyle}>About</NavLink>
        <NavLink to="/contact" style={linkStyle}>Contact</NavLink>
      </nav>
    </header>
  )
}
