import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import resume from "../data/resume.json";
import profilePhoto from "../assets/profile.jpeg";

const TYPING_PHRASES = [
  "Backend Engineer",
  "Java & Spring Boot Dev",
  "AWS Cloud Developer",
  "Available for Freelance",
  "Canada PR · Remote Ready",
];

function TypingText() {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const phrase = TYPING_PHRASES[phraseIndex];
    let timeout;
    if (!deleting && displayed.length < phrase.length) {
      timeout = setTimeout(() => setDisplayed(phrase.slice(0, displayed.length + 1)), 60);
    } else if (!deleting && displayed.length === phrase.length) {
      timeout = setTimeout(() => setDeleting(true), 1800);
    } else if (deleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 35);
    } else if (deleting && displayed.length === 0) {
      setDeleting(false);
      setPhraseIndex((i) => (i + 1) % TYPING_PHRASES.length);
    }
    return () => clearTimeout(timeout);
  }, [displayed, deleting, phraseIndex]);

  return (
    <span className="typing-text">
      {displayed}<span className="typing-cursor">|</span>
    </span>
  );
}

function SectionHead({ label }) {
  return (
    <div className="section-head">
      <span className="section-label">{label}</span>
      <div className="section-rule" />
    </div>
  );
}

const CERT_LOGOS = {
  "AWS": "https://upload.wikimedia.org/wikipedia/commons/9/93/Amazon_Web_Services_Logo.svg",
  "Azure": "https://upload.wikimedia.org/wikipedia/commons/f/fa/Microsoft_Azure.svg",
  "Google": "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg",
  "TCF": null,
};

function getCertLogo(cert) {
  for (const [key, url] of Object.entries(CERT_LOGOS)) {
    if (cert.includes(key) && url) return url;
  }
  return null;
}

const SERVICES = [
  { icon: "⚙️", title: "REST API Development", desc: "Production-ready Spring Boot APIs with JWT auth, PostgreSQL, and full documentation." },
  { icon: "☁️", title: "Cloud Setup & Deployment", desc: "Deploy your app on AWS, Azure or GCP with Docker, CI/CD pipelines and monitoring." },
  { icon: "🏗️", title: "Backend Architecture", desc: "Design scalable microservices, event-driven systems with Kafka, and database schemas." },
  { icon: "🚀", title: "MVP Development", desc: "Full backend for your startup idea — fast, clean, and ready to scale." },
];

export default function Resume() {
  const navigate = useNavigate();
  return (
    <div>
      {/* Hero */}
      <header className="hero">
        <div className="hero-top">
          <div className="hero-text">
            <h1 className="hero-name">
              {resume.name.split(" ").map((w, i) =>
                i === 0 ? <strong key={i}>{w} </strong> : <span key={i}>{w} </span>
              )}
            </h1>
            <p className="hero-tagline">
              <TypingText />
            </p>
            <p className="hero-sub">
              4+ years building scalable APIs, CRM systems, and cloud-native services with Java &amp; Spring Boot.
            </p>
            <div className="hero-meta">
              {["Canada Permanent Resident", "English · French (TCF)", "Open to Remote"].map((b) => (
                <span key={b} className="hero-badge">{b}</span>
              ))}
            </div>
            <div className="hero-links">
              {resume.links.map((l) => (
                <a key={l.label} href={l.href} target="_blank" rel="noreferrer" className="hero-link">
                  {l.label} ↗
                </a>
              ))}
              <button onClick={() => navigate('/contact')} className="hero-link hire-link">Hire Me ↗</button>
              <a href="/resume.pdf" download className="hero-link download-link">⬇ Resume PDF</a>
            </div>
          </div>
          <div className="hero-photo-wrap">
            <img src={profilePhoto} alt="Rajat Sagar Mehta" className="hero-photo" />
          </div>
        </div>
      </header>

      {/* Services */}
      <section className="section">
        <SectionHead label="What I Do" />
        <div className="services-grid">
          {SERVICES.map((s, i) => (
            <div key={i} className="service-card">
              <span className="service-icon">{s.icon}</span>
              <p className="service-title">{s.title}</p>
              <p className="service-desc">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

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
              {e.note && <p className="edu-note">{e.note}</p>}
            </div>
          ))}
        </div>
      </section>

      {/* Certifications */}
      <section className="section">
        <SectionHead label="Certifications" />
        <div className="cert-badges-grid">
          {resume.certifications.map((c, i) => {
            const logo = getCertLogo(c);
            return (
              <div key={i} className="cert-badge-card">
                {logo && <img src={logo} alt="" className="cert-logo" />}
                {!logo && <span className="cert-dot-lg" />}
                <span className="cert-badge-text">{c}</span>
              </div>
            );
          })}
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
