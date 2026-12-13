"use client";
import Link from "next/link";
import Image from "@/components/Img";
import ContactSection from "@/components/ContactSection";
import Reveal from "@/components/Reveal";

const FORMATS = [
  {
    meta: "Half or full day",
    title: "One-day workshops",
    desc: "Half-day or full-day sessions on a single topic, built for teams that want focused, practical skills fast. Ideal for newsrooms, ward offices, campus groups and NGO staff.",
  },
  {
    meta: "2 to 3 days",
    title: "Multi-day bootcamps",
    desc: "Two to three-day intensive or residential programmes with hands-on practice, group projects and facilitated reflection. Best when a team wants to go from beginner to confident on a subject.",
  },
  {
    meta: "Remote or blended",
    title: "Online and hybrid sessions",
    desc: "Webinars, guided self-study and blended programmes in English, Nepali or both, reaching participants anywhere in the country.",
  },
];

const AUDIENCES = [
  {
    title: "Civil society and NGOs",
    desc: "Gender data, AI ethics, campaign data, online safety and digital security for organisations working on rights, health and development.",
  },
  {
    title: "Local government officials",
    desc: "Data management, evidence-based reporting, open data, public budget transparency and everyday digital tools for ward and municipal work.",
  },
  {
    title: "Youth and community groups",
    desc: "Digital literacy for daily life, staying safe with money online, open data for advocacy, and practical, responsible AI use.",
  },
  {
    title: "Journalists and media",
    desc: "Data-driven storytelling, fact-checking, data analysis, right-to-information requests, and data visualization for print and broadcast.",
  },
];

const DATA = "var(--cat-data)";
const DIGITAL = "var(--cat-digital)";
const AI = "var(--cat-ai)";

const TOPICS = [
  { label: "Open Data", color: DATA },
  { label: "Data Cleaning", color: DATA },
  { label: "Data Analysis", color: DATA },
  { label: "Data Visualization", color: DATA },
  { label: "Data for Journalism", color: DIGITAL },
  { label: "Gender Data", color: AI },
  { label: "AI Literacy", color: AI },
  { label: "Misinformation and Verification", color: AI },
  { label: "Digital Security", color: DIGITAL },
  { label: "Online Safety", color: DIGITAL },
  { label: "OpenStreetMap and Mapping", color: DATA },
  { label: "Right to Information", color: DATA },
  { label: "Local Governance", color: AI },
  { label: "Digital Livelihoods", color: DIGITAL },
];

export default function TrainingScreen() {
  return (
    <div className="animate-fade-up">
      {/* ── Hero ─────────────────────────────────────────────────── */}
      <section className="section--hero">
        <div className="wrap rg-2" style={{ gap: 64, alignItems: "center" }}>
          <div>
            <div className="eyebrow">Training &amp; capacity building</div>
            <h1 className="t-h1" style={{ marginBottom: 24 }}>
              Tailor-made training for your team or
              community
            </h1>
            <p className="t-lead" style={{ marginBottom: 36 }}>
              We work with governments, journalists, civil society organisations
              and communities across Nepal to build practical skills in digital
              tools, data literacy and artificial intelligence. Every session is
              grounded in Nepal&apos;s context, delivered in English, Nepali or
              both, and openly licensed, so your team can reuse the materials
              long after the workshop ends.
            </p>
            <Link href="#request-training" className="btn btn--primary btn--arrow">
              Request a training
            </Link>
          </div>

          <figure style={{ margin: 0 }}>
            <div className="photo photo--zoom" style={{ aspectRatio: "4/3" }}>
              <Image
                src="/uploads/photo-tulsipur-training.jpg"
                alt="Training session at Tulsipur Sub-Metropolitan City"
                fill
                style={{ objectFit: "cover", objectPosition: "center 45%" }}
              />
            </div>
            <figcaption className="photo-caption">Training at Tulsipur Sub-Metropolitan City</figcaption>
          </figure>
        </div>
      </section>

      {/* ── Training formats ─────────────────────────────────────── */}
      <section className="section section--surface">
        <div className="wrap">
          <Reveal className="section-head">
            <div className="eyebrow">How we deliver</div>
            <h2 className="t-h2">Training formats</h2>
          </Reveal>
          <div className="rg-3" style={{ gap: 20 }}>
            {FORMATS.map((f, i) => (
              <Reveal as="article" key={f.title} delay={i * 90} className="card card--hover" style={{ display: "flex", flexDirection: "column" }}>
                <div className="card__body">
                  <span className="t-mono" style={{ color: "var(--subtle)" }}>
                    {f.meta}
                  </span>
                  <h3 className="t-h3">{f.title}</h3>
                  <p className="t-body">{f.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Who we train ─────────────────────────────────────────── */}
      <section className="section">
        <div className="wrap rg-split" style={{ gap: 64 }}>
          <Reveal>
            <div className="eyebrow">Who we work with</div>
            <h2 className="t-h2">We train across sectors</h2>
          </Reveal>
          <div className="rows">
            {AUDIENCES.map((a, i) => (
              <Reveal key={a.title} className="row" delay={i * 80}>
                <span className="index" style={{ paddingTop: 4 }}>
                  0{i + 1}
                </span>
                <div>
                  <h3 className="t-h3" style={{ marginBottom: 8 }}>
                    {a.title}
                  </h3>
                  <p className="t-body">{a.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Topics ───────────────────────────────────────────────── */}
      <section className="section section--tint">
        <div className="wrap rg-split" style={{ gap: 64, alignItems: "start" }}>
          <div>
            <div className="eyebrow">Curriculum</div>
            <h2 className="t-h2" style={{ marginBottom: 16 }}>
              Topics we cover
            </h2>
            <p className="t-body" style={{ maxWidth: "26em" }}>
              Mix and match any of these to fit your organisation&apos;s needs.
              We also design entirely new curricula on request.
            </p>
          </div>
          <div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {TOPICS.map((t) => (
                <span key={t.label} className="chip">
                  <span className="chip__dot" style={{ background: t.color }} aria-hidden="true" />
                  {t.label}
                </span>
              ))}
            </div>
            <div className="t-mono" style={{ display: "flex", gap: 20, flexWrap: "wrap", marginTop: 24, color: "var(--subtle)", fontSize: 12 }}>
              {[
                { label: "Data", color: DATA },
                { label: "Digital", color: DIGITAL },
                { label: "AI, gender & governance", color: AI },
              ].map((k) => (
                <span key={k.label} style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
                  <span className="chip__dot" style={{ background: k.color, boxShadow: "inset 0 0 0 1px rgba(11,14,19,.15)" }} aria-hidden="true" />
                  {k.label}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Request a training ───────────────────────────────────── */}
      <ContactSection
        id="request-training"
        eyebrow="Get in touch"
        title="Request a training for your team"
        intro="Tell us who you are, what skills your team needs, and where you are based. We will reply within three working days."
        subject="Training request via OKN School website"
        typeLabel="Type of training"
        typeOptions={["One-day workshop", "Multi-day bootcamp", "Online / hybrid", "Custom curriculum design"]}
        messageLabel="Details"
        messagePlaceholder="Describe what your team needs, how many participants, and your preferred location or dates."
        submitLabel="Send training request"
      />
    </div>
  );
}
