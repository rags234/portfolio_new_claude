import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="nav" aria-label="Main navigation">
      <div className="nav-inner">
        <NavLink to="/" className="nav-brand" aria-label="Home">
          <span className="nav-name">RAJAT SAGAR MEHTA</span>
          <span className="nav-role">Backend Engineer · Java &amp; Spring Boot</span>
        </NavLink>
        <div className="nav-links">
          {[
            { to: "/", label: "Resume", end: true },
            { to: "/projects", label: "Projects" },
            { to: "/contact", label: "Contact" },
          ].map(({ to, label, end }) => (
            <NavLink
              key={to} to={to} end={end}
              className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
            >
              {label}
            </NavLink>
          ))}
        </div>
      </div>
    </nav>
  );
}
