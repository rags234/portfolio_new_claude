import { useEffect, useMemo, useState } from "react";

const API_BASE = (import.meta.env.VITE_API_BASE || "http://localhost:8080").replace(/\/+$/, "");
const PROJECTS_API = `${API_BASE}/api/v1/projects`;
const LOGIN_API = `${API_BASE}/api/v1/auth/login`;
const EMPTY = { name: "", tech: "", description: "", githubUrl: "", liveUrl: "" };

function getToken() { return localStorage.getItem("admin_token") || ""; }
function saveToken(t) { localStorage.setItem("admin_token", t); }
function removeToken() { localStorage.removeItem("admin_token"); }

export default function AdminProjects() {
  const [token, setToken] = useState(getToken());
  const [loginForm, setLoginForm] = useState({ username: "admin", password: "" });
  const [projects, setProjects] = useState([]);
  const [form, setForm] = useState(EMPTY);
  const [editId, setEditId] = useState(null);
  const [msg, setMsg] = useState({ type: "idle", text: "" });
  const [refresh, setRefresh] = useState(0);
  const isLoggedIn = !!token;
  const isEditing = editId !== null;

  useEffect(() => {
    setMsg({ type: "load", text: "Loading…" });
    fetch(PROJECTS_API)
      .then(r => r.json()).then(d => { setProjects(Array.isArray(d) ? d : []); setMsg({ type: "idle", text: "" }); })
      .catch(() => setMsg({ type: "err", text: "Failed to load projects." }));
  }, [refresh]);

  async function login(e) {
    e.preventDefault(); setMsg({ type: "load", text: "Logging in…" });
    const res = await fetch(LOGIN_API, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(loginForm) }).catch(() => null);
    if (!res) return setMsg({ type: "err", text: "Cannot reach server." });
    const d = await res.json().catch(() => ({}));
    if (d?.status === "ok" && d?.token) { saveToken(d.token); setToken(d.token); setMsg({ type: "ok", text: "Logged in." }); }
    else setMsg({ type: "err", text: d?.message || "Login failed." });
  }

  function logout() { removeToken(); setToken(""); setMsg({ type: "idle", text: "" }); }

  async function save(e) {
    e.preventDefault();
    if (!token) return setMsg({ type: "err", text: "Login required." });
    setMsg({ type: "load", text: isEditing ? "Updating…" : "Creating…" });
    const url = isEditing ? `${PROJECTS_API}/${editId}` : PROJECTS_API;
    const res = await fetch(url, { method: isEditing ? "PUT" : "POST", headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` }, body: JSON.stringify(form) }).catch(() => null);
    if (!res) return setMsg({ type: "err", text: "Request failed." });
    if (!res.ok) { if (res.status === 401 || res.status === 403) { removeToken(); setToken(""); } return setMsg({ type: "err", text: `Error ${res.status}` }); }
    setMsg({ type: "ok", text: isEditing ? "Project updated." : "Project created." });
    setForm(EMPTY); setEditId(null); setRefresh(r => r + 1);
  }

  async function del(id) {
    if (!token) return setMsg({ type: "err", text: "Login required." });
    if (!window.confirm("Delete this project?")) return;
    const res = await fetch(`${PROJECTS_API}/${id}`, { method: "DELETE", headers: { Authorization: `Bearer ${token}` } }).catch(() => null);
    if (!res || !res.ok) return setMsg({ type: "err", text: "Delete failed." });
    setMsg({ type: "ok", text: "Deleted." }); setRefresh(r => r + 1);
  }

  function startEdit(p) { setEditId(p.id); setForm({ name: p.name||"", tech: p.tech||"", description: p.description||"", githubUrl: p.githubUrl||"", liveUrl: p.liveUrl||"" }); window.scrollTo({ top: 0, behavior: "smooth" }); }

  const MsgEl = () => {
    if (msg.type === "idle") return null;
    const cls = msg.type === "ok" ? "admin-msg-ok" : msg.type === "err" ? "admin-msg-err" : "admin-msg-load";
    return <p className={cls}>{msg.text}</p>;
  };

  return (
    <div className="admin-shell">
      <div className="card">
        <div className="admin-topbar">
          <span className="card-title" style={{marginBottom:0}}>
            Admin Panel
            {isLoggedIn && <span className="admin-badge">logged in</span>}
          </span>
          {isLoggedIn && <button className="btn-outline" onClick={logout}>Logout</button>}
        </div>

        {!isLoggedIn && (
          <form onSubmit={login} style={{maxWidth:340,display:"flex",flexDirection:"column",gap:"1rem"}}>
            <div className="admin-field">
              <label className="admin-label">Username</label>
              <input className="admin-input" name="username" value={loginForm.username}
                onChange={e => setLoginForm(f => ({...f, username: e.target.value}))} required />
            </div>
            <div className="admin-field">
              <label className="admin-label">Password</label>
              <input className="admin-input" name="password" type="password" value={loginForm.password}
                onChange={e => setLoginForm(f => ({...f, password: e.target.value}))} required />
            </div>
            <button className="btn-primary" type="submit" style={{alignSelf:"flex-start"}}>Login →</button>
            <MsgEl />
          </form>
        )}
      </div>

      {isLoggedIn && (
        <div className="card">
          <p className="card-title">{isEditing ? "Edit Project" : "Add Project"}</p>
          <form onSubmit={save}>
            <div className="admin-row">
              <div className="admin-field">
                <label className="admin-label">Name *</label>
                <input className="admin-input" value={form.name} onChange={e => setForm(f=>({...f,name:e.target.value}))} required />
              </div>
              <div className="admin-field">
                <label className="admin-label">Tech *</label>
                <input className="admin-input" value={form.tech} onChange={e => setForm(f=>({...f,tech:e.target.value}))} placeholder="React · Spring Boot · MySQL" required />
              </div>
            </div>
            <div className="admin-field">
              <label className="admin-label">Description *</label>
              <textarea className="admin-textarea" value={form.description} onChange={e => setForm(f=>({...f,description:e.target.value}))} required />
            </div>
            <div className="admin-row">
              <div className="admin-field">
                <label className="admin-label">GitHub URL</label>
                <input className="admin-input" value={form.githubUrl} onChange={e => setForm(f=>({...f,githubUrl:e.target.value}))} placeholder="https://github.com/..." />
              </div>
              <div className="admin-field">
                <label className="admin-label">Live URL</label>
                <input className="admin-input" value={form.liveUrl} onChange={e => setForm(f=>({...f,liveUrl:e.target.value}))} placeholder="https://..." />
              </div>
            </div>
            <div style={{display:"flex",gap:"0.75rem",marginTop:"0.5rem"}}>
              <button className="btn-primary" type="submit">{isEditing ? "Update →" : "Create →"}</button>
              {isEditing && <button className="btn-outline" type="button" onClick={() => { setEditId(null); setForm(EMPTY); }}>Cancel</button>}
            </div>
            <MsgEl />
          </form>
        </div>
      )}

      <div className="card">
        <p className="card-title">Projects ({projects.length})</p>
        {projects.length === 0 ? (
          <p style={{fontSize:"13px",color:"var(--text3)",fontFamily:"var(--mono)"}}>// no projects yet</p>
        ) : (
          projects.map(p => (
            <div key={p.id} className="proj-row">
              <div className="proj-row-info">
                <p className="proj-row-name">{p.name}</p>
                <p className="proj-row-tech">{p.tech}</p>
                <p className="proj-row-desc">{p.description}</p>
              </div>
              {isLoggedIn && (
                <div className="proj-row-actions">
                  <button className="btn-outline" onClick={() => startEdit(p)}>Edit</button>
                  <button className="btn-danger" onClick={() => del(p.id)}>Delete</button>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
