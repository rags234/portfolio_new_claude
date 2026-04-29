import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Navbar from "./components/Navbar";
import Resume from "./pages/Resume";
import Projects from "./pages/Projects";
import Contact from "./pages/Contact";
import AdminProjects from "./pages/AdminProjects";
import "./App.css";

function ScrollTop() {
  const { pathname } = useLocation();
  useEffect(() => window.scrollTo(0, 0), [pathname]);
  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollTop />
      <div className="shell">
        <Navbar />
        <main className="main">
          <Routes>
            <Route path="/" element={<Resume />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/admin" element={<AdminProjects />} />
          </Routes>
        </main>
        <footer className="footer">
          <span style={{fontFamily:"var(--mono)"}}>Rajat Sagar Mehta</span>
          <span className="footer-sep">·</span>
          <span>India · Canada PR</span>
          <span className="footer-sep">·</span>
          <span>Java · Spring Boot · Cloud</span>
          <span className="footer-sep">·</span>
          <span>{new Date().getFullYear()}</span>
        </footer>
      </div>
    </BrowserRouter>
  );
}
