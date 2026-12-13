"use client";
import { useState } from "react";

interface Props {
  id: string;
  eyebrow: string;
  title: string;
  intro: string;
  subject: string;
  typeLabel: string;
  typeOptions: string[];
  messageLabel: string;
  messagePlaceholder: string;
  submitLabel: string;
}

export default function ContactSection({
  id,
  eyebrow,
  title,
  intro,
  subject,
  typeLabel,
  typeOptions,
  messageLabel,
  messagePlaceholder,
  submitLabel,
}: Props) {
  const [form, setForm] = useState({ name: "", org: "", email: "", type: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const body = encodeURIComponent(
      `Name: ${form.name}\nOrganisation: ${form.org}\nEmail: ${form.email}\n${typeLabel}: ${form.type}\n\n${messageLabel}:\n${form.message}`
    );
    window.open(`mailto:info@oknp.org?subject=${encodeURIComponent(subject)}&body=${body}`);
  };

  const fid = (name: string) => `${id}-${name}`;

  return (
    <section id={id} className="section section--ink" style={{ scrollMarginTop: 72 }}>
      <div className="wrap rg-2" style={{ gap: 64, alignItems: "start" }}>
        <div>
          <div className="eyebrow">{eyebrow}</div>
          <h2 className="t-h2" style={{ marginBottom: 18 }}>
            {title}
          </h2>
          <p style={{ fontSize: 17, lineHeight: 1.65, maxWidth: "30em" }}>{intro}</p>

          <dl className="contact-list">
            <div>
              <dt>Email</dt>
              <dd>
                <a href="mailto:info@oknp.org">info@oknp.org</a>
              </dd>
            </div>
            <div>
              <dt>Office</dt>
              <dd>Kathmandu, Nepal</dd>
            </div>
            <div>
              <dt>Web</dt>
              <dd>
                <a href="https://oknp.org" target="_blank" rel="noopener noreferrer">
                  oknp.org
                </a>
              </dd>
            </div>
          </dl>
        </div>

        <form className="form" onSubmit={handleSubmit}>
          <div className="rg-2" style={{ gap: 16 }}>
            <label className="field" htmlFor={fid("name")}>
              <span className="field__label">Name</span>
              <input
                id={fid("name")}
                className="input"
                autoComplete="name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </label>
            <label className="field" htmlFor={fid("org")}>
              <span className="field__label">Organisation</span>
              <input
                id={fid("org")}
                className="input"
                autoComplete="organization"
                value={form.org}
                onChange={(e) => setForm({ ...form, org: e.target.value })}
              />
            </label>
          </div>
          <label className="field" htmlFor={fid("email")}>
            <span className="field__label">Email</span>
            <input
              id={fid("email")}
              className="input"
              type="email"
              autoComplete="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
          </label>
          <label className="field" htmlFor={fid("type")}>
            <span className="field__label">{typeLabel}</span>
            <select
              id={fid("type")}
              className="input"
              value={form.type}
              onChange={(e) => setForm({ ...form, type: e.target.value })}
              style={{ color: form.type ? "var(--ink)" : "var(--faint)" }}
            >
              <option value="">Choose one</option>
              {typeOptions.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          </label>
          <label className="field" htmlFor={fid("message")}>
            <span className="field__label">{messageLabel}</span>
            <textarea
              id={fid("message")}
              className="input"
              rows={4}
              placeholder={messagePlaceholder}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
            />
          </label>
          <div>
            <button type="submit" className="btn btn--cyan" style={{ marginTop: 4 }}>
              {submitLabel}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
