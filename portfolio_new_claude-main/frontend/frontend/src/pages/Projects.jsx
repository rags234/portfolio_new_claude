import { useEffect, useState } from "react";

const API_BASE = (import.meta.env.VITE_API_BASE || "http://localhost:8080").replace(/\/+$/, "");

const FALLBACK = [
  { id: 1, name: "Portfolio Backend API", tech: "Spring Boot · PostgreSQL · JWT · Docker",
    description: "Production REST API with JWT-secured admin endpoints, contact form persistence, Swagger/OpenAPI docs, and Docker deployment on Render.",
    githubUrl: "https://github.com/rags234", liveUrl: null },
  { id: 2, name: "MERN Online Bookstore", tech: "MongoDB · Express.js · React.js · Node.js",
    description: "Full-stack bookstore with user authentication, cart management, and complete CRUD operations on a book catalog.",
    githubUrl: "https://github.com/rags234", liveUrl: null },
  { id: 3, name: "Event-Driven Currency Microservices", tech: "Spring Boot · Apache Kafka · REST APIs",
    description: "Currency conversion service demonstrating event-driven architecture with Kafka pub/sub messaging between decoupled microservices.",
    githubUrl: "https://github.com/rags234", liveUrl: null },
];

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [state, setState] = useState("loading");

  useEffect(() => {
    let cancelled = false;
    const ctrl = new AbortController();
    setTimeout(() => ctrl.abort(), 8000);

    fetch(`${API_BASE}/api/v1/projects`, { signal: ctrl.signal })
      .then(r => { if (!r.ok) throw new Error(); return r.json(); })
      .then(data => {
        if (cancelled) return;
        setProjects(Array.isArray(data) && data.length ? data : FALLBACK);
        setState("ok");
      })
      .catch(() => {
        if (cancelled) return;
        setProjects(FALLBACK);
        setState("fallback");
      });

    return () => { cancelled = true; ctrl.abort(); };
  }, []);

  return (
    <div>
      <h1 className="page-title">Projects</h1>
      <p className="page-sub">// things I've shipped</p>

      {state === "loading" && (
        <div className="status-wrap">
          <div className="status-dots"><span/><span/><span/></div>
        </div>
      )}

      {(state === "ok" || state === "fallback") && (
        <>
          {state === "fallback" && (
            <p className="status-note">// api offline — showing cached projects</p>
          )}
          <div className="project-grid">
            {projects.map(p => (
              <div key={p.id} className="project-card">
                <div className="project-card-top">
                  <p className="project-name">{p.name}</p>
                  {p.tech && <p className="project-tech">{p.tech}</p>}
                </div>
                {p.description && <p className="project-desc">{p.description}</p>}
                {(p.githubUrl || p.liveUrl) && (
                  <div className="project-links">
                    {p.githubUrl && <a href={p.githubUrl} target="_blank" rel="noreferrer" className="project-link">GitHub ↗</a>}
                    {p.liveUrl && <a href={p.liveUrl} target="_blank" rel="noreferrer" className="project-link">Live demo ↗</a>}
                  </div>
                )}
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
