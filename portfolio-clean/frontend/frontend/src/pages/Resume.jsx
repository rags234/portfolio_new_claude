import resume from "../data/resume.json";

function SectionHead({ label }) {
  return (
    <div className="section-head">
      <span className="section-label">{label}</span>
      <div className="section-rule" />
    </div>
  );
}

export default function Resume() {
  return (
    <div>
      {/* Hero */}
      <header className="hero">
        <h1 className="hero-name">
          {resume.name.split(" ").map((w, i) =>
            i === 0 ? <strong key={i}>{w} </strong> : <span key={i}>{w} </span>
          )}
        </h1>
        <p className="hero-tagline">
          Backend-focused Software Engineer · 4+ years building scalable APIs,
          CRM systems, and cloud-native services with Java & Spring Boot.
        </p>
        <div className="hero-meta">
          {[resume.locationLine, "Permanent Resident — Canada", "English · French"].map((b) => (
            <span key={b} className="hero-badge">{b}</span>
          ))}
        </div>
        <div className="hero-links">
          {resume.links.map((l) => (
            <a key={l.label} href={l.href} target="_blank" rel="noreferrer" className="hero-link">
              {l.label} ↗
            </a>
          ))}
          <a href="mailto:rasame587@gmail.com" className="hero-link">Email ↗</a>
        </div>
      </header>

      {/* Work */}
      <section className="section">
        <SectionHead label="Work Experience" />
        <div className="work-list">
          {resume.workExperience.map((w, i) => (
            <div key={i} className="work-item">
              <div className="work-top">
                <span className="work-company">{w.company}</span>
                <span className="work-dates">{w.dates}</span>
              </div>
              <p className="work-role">{w.role} <span className="work-loc">· {w.location}</span></p>
              <ul className="work-bullets">
                {w.bullets.map((b, j) => <li key={j}>{b}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Education */}
      <section className="section">
        <SectionHead label="Education" />
        <div className="edu-list">
          {resume.education.map((e, i) => (
            <div key={i} className="edu-item">
              <div className="work-top">
                <span className="edu-school">{e.school}</span>
                <span className="work-dates">{e.dates}</span>
              </div>
              <p className="edu-program">{e.program}</p>
              <p className="edu-meta">{e.location}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Certifications */}
      <section className="section">
        <SectionHead label="Certifications" />
        <div className="cert-list">
          {resume.certifications.map((c, i) => (
            <div key={i} className="cert-item">
              <span className="cert-dot" />
              <span>{c}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Skills */}
      <section className="section">
        <SectionHead label="Technical Skills" />
        <div className="skills-grid">
          {Object.entries(resume.skills).map(([group, items]) => (
            <div key={group} className="skill-group">
              <p className="skill-group-name">{group}</p>
              <div className="skill-tags">
                {items.map((s) => <span key={s} className="skill-tag">{s}</span>)}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section className="section">
        <SectionHead label="Selected Projects" />
        <div className="rproj-list">
          {resume.projects.map((p, i) => (
            <div key={i}>
              <p className="rproj-name">{p.name}</p>
              <p className="rproj-tech">{p.tech.join(" · ")}</p>
              {p.bullets.map((b, j) => <p key={j} className="rproj-desc">{b}</p>)}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
