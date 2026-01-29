import { Routes, Route } from "react-router-dom"
import NavBar from "./components/Navbar"

import Home from "./pages/Home"
import Projects from "./pages/Projects"
import About from "./pages/About"
import Contact from "./pages/Contact"

export default function App() {
  return (
    <div style={{ maxWidth: 960, margin: "0 auto", padding: "0 16px" }}>
      <NavBar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />

        {/* Optional: basic 404 */}
        <Route path="*" element={<p>Page not found.</p>} />
      </Routes>
    </div>
  )
}
