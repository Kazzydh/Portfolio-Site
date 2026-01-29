import { NavLink } from "react-router-dom"

const navStyle = {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "18px 0",
    borderBottom: "1px solid #eee",
}

const linksStyle = { display: "flex", gap: 16 }

const linkStyle = ({ isActive }) => ({
    textDecoration: "none",
    fontWeight: isActive ? 700 : 600,
    opacity: isActive ? 1 : 0.8,
})

export default function NavBar() {
    return (
        <header style={navStyle}>
            <NavLink to="/" style={{ ...linkStyle({ isActive: false }), fontSize: 16 }} end>
                Kazzy
            </NavLink>

            <nav style={linksStyle}>
                <NavLink to="/projects" style={linkStyle}>Projects</NavLink>
                <NavLink to="/about" style={linkStyle}>About</NavLink>
                <NavLink to="/contact" style={linkStyle}>Contact</NavLink>
                <NavLink to="/resume" style={linkStyle}>Resume</NavLink>

            </nav>
        </header>
    )
}
