import { useState, useRef } from "react";

const API_BASE = (import.meta.env.VITE_API_BASE || "http://localhost:8080").replace(/\/+$/, "");
const INIT = { name: "", email: "", message: "" };

export default function Contact() {
  const [form, setForm] = useState(INIT);
  const [state, setState] = useState("idle");
  const [err, setErr] = useState("");
  const nameRef = useRef(null);

  function onChange(e) { setForm(f => ({ ...f, [e.target.name]: e.target.value })); }

  async function onSubmit(e) {
    e.preventDefault();
    if (state === "loading") return;
    setState("loading"); setErr("");
    try {
      const res = await fetch(`${API_BASE}/api/v1/contact`, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setState("success"); setForm(INIT);
    } catch (e) {
      setState("error");
      setErr(e.message?.includes("fetch") ? "Cannot reach server. Email me directly." : "Something went wrong. Try again.");
    }
  }

  if (state === "success") return (
    <div>
      <h1 className="page-title">Get in touch</h1>
      <div className="contact-success-wrap">
        <h3>Message sent ✓</h3>
        <p>Thanks — I'll reply within a day.</p>
        <button className="btn-ghost" onClick={() => { setState("idle"); setTimeout(() => nameRef.current?.focus(), 0); }}>
          Send another
        </button>
      </div>
    </div>
  );

  return (
    <div>
      <h1 className="page-title">Get in touch</h1>
      <p className="page-sub">// open to backend, full-stack &amp; cloud roles in Canada</p>
      <div className="contact-grid">
        <aside>
          <p className="contact-aside-lead">
            Looking for backend-focused engineering roles in Montreal or remote within Canada.
          </p>
          <p className="contact-aside-body">
            I'm especially interested in teams building distributed systems, APIs, or cloud infrastructure.
            Reach out for opportunities, collaborations, or just to say hi.
          </p>
          <a href="mailto:rasame587@gmail.com" className="contact-email">
            rasame587@gmail.com ↗
          </a>
        </aside>

        <form className="form" onSubmit={onSubmit} noValidate>
          <div className="form-field">
            <label className="form-label" htmlFor="name">Name</label>
            <input ref={nameRef} id="name" name="name" className="form-input"
              value={form.name} onChange={onChange} placeholder="Your name" required autoComplete="name" />
          </div>
          <div className="form-field">
            <label className="form-label" htmlFor="email">Email</label>
            <input id="email" name="email" type="email" className="form-input"
              value={form.email} onChange={onChange} placeholder="you@example.com" required autoComplete="email" />
          </div>
          <div className="form-field">
            <label className="form-label" htmlFor="message">Message</label>
            <textarea id="message" name="message" className="form-textarea"
              value={form.message} onChange={onChange} placeholder="What's on your mind?" required />
          </div>
          <button type="submit" className="form-btn" disabled={state === "loading"}>
            {state === "loading" ? "Sending…" : "Send message →"}
          </button>
          {state === "error" && <p className="form-error-msg">{err}</p>}
        </form>
      </div>
    </div>
  );
}
