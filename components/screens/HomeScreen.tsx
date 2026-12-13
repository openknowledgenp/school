"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "@/components/Img";
import Reveal from "@/components/Reveal";
import CountUp from "@/components/CountUp";
import CourseCard from "@/components/CourseCard";
import { COURSES, PROJECTS, STATS } from "@/lib/data";

const LITERACIES = [
  {
    color: "var(--cat-digital)",
    title: "Digital literacy",
    desc: "Use everyday digital tools with confidence, protect your accounts and devices, and stay safe online.",
    tags: ["Digital Security", "Online Safety", "Productivity Tools"],
    href: "/courses#digital",
  },
  {
    color: "var(--cat-data)",
    title: "Data literacy",
    desc: "Find, read and question data, from everyday spreadsheets to open government datasets, and turn it into clear, honest stories.",
    tags: ["Open Data", "Data Visualization", "Spreadsheets"],
    href: "/courses#data",
  },
  {
    color: "var(--cat-ai)",
    title: "AI literacy",
    desc: "Understand what AI can and cannot do, spot its risks, and use it critically and ethically.",
    tags: ["Prompting", "AI Safety", "Verification", "Tackling Misinformation"],
    href: "/courses#ai",
  },
];

const VALUES = [
  {
    title: "Open by default",
    desc: "Every course, slide deck, toolkit and dataset we publish is freely licensed, so any teacher, journalist or community leader can pick it up and run their own session.",
  },
  {
    title: "Practical and local",
    desc: "We teach with real Nepali datasets, real Nepali stories and real Nepali examples. Materials are increasingly bilingual in Nepali and English.",
  },
  {
    title: "Inclusive community",
    desc: "We focus on people often left out of data and tech conversations: women, youth outside the Valley, persons with disabilities and underserved local governments.",
  },
];

export default function HomeScreen() {
  const featured = COURSES.slice(0, 4);
  const featuredProjects = PROJECTS.slice(0, 2);
  const [lit, setLit] = useState(0);
  const active = LITERACIES[lit];
  const [peopleStat, districtStat, ...otherStats] = STATS;

  return (
    <div className="animate-fade-up">
      {/* ── Hero ─────────────────────────────────────────────────── */}
      <section className="section--hero">
        <div className="wrap rg-hero" style={{ gap: 56, alignItems: "center" }}>
          <div>
            <h1 className="t-display" style={{ marginBottom: 28 }}>
              Digital, data and AI literacy for everyone in Nepal
            </h1>
            <p className="t-lead" style={{ marginBottom: 36 }}>
              Since 2017, Open Knowledge Foundation Nepal has trained youth,
              women, journalists, civil society and government staff to work
              with data confidently, use digital tools safely, and approach AI
              critically.
            </p>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <Link href="/training#request-training" className="btn btn--primary btn--arrow">
                Request a training
              </Link>
              <Link href="/courses" className="btn btn--secondary">
                Browse courses
              </Link>
            </div>
            <div className="hero-facts">
              {otherStats.map((s) => (
                <div key={s.label} className="hero-facts__item">
                  <span className="hero-facts__num">
                    <CountUp value={s.num} />
                  </span>
                  <span className="hero-facts__label">{s.label}</span>
                </div>
              ))}
            </div>
          </div>

          <figure className="hero-media">
            <div className="photo photo--zoom" style={{ aspectRatio: "4/3.3" }}>
              <Image
                src="/uploads/hero-training.jpg"
                alt="Participants at a School of Data Nepal training session"
                fill
                style={{ objectFit: "cover" }}
                priority
              />
            </div>
            <div className="float-stat float-stat--a">
              <div className="float-stat__num">
                <CountUp value={peopleStat.num} />
              </div>
              <div className="float-stat__label">{peopleStat.label}</div>
            </div>
            <div className="float-stat float-stat--b">
              <div className="float-stat__num">
                <CountUp value={districtStat.num} />
              </div>
              <div className="float-stat__label">{districtStat.label}</div>
            </div>
          </figure>
        </div>
      </section>

      {/* ── Three literacies (interactive) ────────────────────────── */}
      <section className="section section--surface">
        <div className="wrap">
          <Reveal className="section-head">
            <div className="eyebrow">Our focus</div>
            <h2 className="t-h2" style={{ marginBottom: 16 }}>
              Three literacies, one mission
            </h2>
            <p className="t-lead">
              Our work spans three connected skills, each one people can put to use right away.
            </p>
          </Reveal>

          <Reveal className="lit" delay={80}>
            <div className="lit__tabs" role="tablist" aria-label="Literacies">
              {LITERACIES.map((l, i) => (
                <button
                  key={l.title}
                  role="tab"
                  id={`lit-tab-${i}`}
                  aria-selected={lit === i}
                  aria-controls="lit-panel"
                  className="lit__tab"
                  onClick={() => setLit(i)}
                  onMouseEnter={() => setLit(i)}
                  onFocus={() => setLit(i)}
                >
                  <span className="index">0{i + 1}</span>
                  {l.title}
                  <span className="lit__tab-arrow" aria-hidden="true">→</span>
                </button>
              ))}
            </div>

            <div
              key={lit}
              id="lit-panel"
              role="tabpanel"
              aria-labelledby={`lit-tab-${lit}`}
              className="lit__panel"
              style={{ ["--panel" as string]: active.color }}
            >
              <span className="lit__panel-num" aria-hidden="true">0{lit + 1}</span>
              <div style={{ position: "relative" }}>
                <h3>{active.title}</h3>
                <p>{active.desc}</p>
              </div>
              <div style={{ position: "relative", display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: 20, flexWrap: "wrap" }}>
                <div style={{ display: "flex", gap: 6, flexWrap: "wrap", maxWidth: "28em" }}>
                  {active.tags.map((t) => (
                    <span key={t} className="tag">
                      {t}
                    </span>
                  ))}
                </div>
                <Link href={active.href} className="btn btn--primary btn--arrow">
                  See courses
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Featured courses ──────────────────────────────────────── */}
      <section className="section">
        <div className="wrap">
          <Reveal className="section-head section-head--split">
            <div style={{ maxWidth: "40rem" }}>
              <div className="eyebrow">What we teach</div>
              <h2 className="t-h2" style={{ marginBottom: 14 }}>
                Skills you can start using right away
              </h2>
              <p className="t-lead">
                Short, practical courses built from a decade of training rooms across Nepal.
              </p>
            </div>
            <Link href="/courses" className="link-arrow">
              All courses
            </Link>
          </Reveal>

          <div className="rg-4" style={{ gap: 20 }}>
            {featured.map((c, i) => (
              <Reveal key={c.slug} delay={i * 80} style={{ display: "flex" }}>
                <CourseCard course={c} compact />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Values ────────────────────────────────────────────────── */}
      <section className="section section--tint">
        <div className="wrap rg-split" style={{ gap: 64 }}>
          <Reveal>
            <div className="eyebrow">Our values</div>
            <h2 className="t-h2" style={{ marginBottom: 16 }}>
              How we work
            </h2>
            <p className="t-body" style={{ maxWidth: "24em" }}>
              Three commitments shape every course, workshop and resource we make.
            </p>
          </Reveal>
          <div className="rows">
            {VALUES.map((v, i) => (
              <Reveal key={v.title} className="row" delay={i * 90}>
                <span className="index" style={{ paddingTop: 4 }}>
                  0{i + 1}
                </span>
                <div>
                  <h3 className="t-h3" style={{ marginBottom: 8 }}>
                    {v.title}
                  </h3>
                  <p className="t-body">{v.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Featured projects ─────────────────────────────────────── */}
      <section className="section">
        <div className="wrap">
          <Reveal className="section-head section-head--split">
            <div>
              <div className="eyebrow">Key projects</div>
              <h2 className="t-h2">Learning, applied in communities</h2>
            </div>
            <Link href="/our-work" className="link-arrow">
              All projects
            </Link>
          </Reveal>

          <div className="rg-2" style={{ gap: 28 }}>
            {featuredProjects.map((p, i) => (
              <Reveal as="article" key={p.title} delay={i * 100} className="card card--hover zoom-parent" style={{ overflow: "hidden", display: "flex", flexDirection: "column" }}>
                <div className="photo photo--zoom" style={{ aspectRatio: "16/9", borderRadius: 0 }}>
                  <Image src={p.illustration} alt={p.title} fill style={{ objectFit: "cover" }} />
                </div>
                <div className="card__body">
                  <span className="eyebrow eyebrow--dark" style={{ alignSelf: "flex-start", marginBottom: 2 }}>
                    {p.year}
                  </span>
                  <h3 className="t-h3">{p.title}</h3>
                  <p className="t-body">{p.desc}</p>
                  <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginTop: 4 }}>
                    {p.tags.map((t) => (
                      <span key={t} className="tag tag--muted">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Contact CTA ───────────────────────────────────────────── */}
      <section className="section section--ink">
        <div className="wrap rg-split rg-split--flat" style={{ gap: 48, alignItems: "end" }}>
          <div>
            <div className="eyebrow">Trainings &amp; workshops</div>
            <h2 className="t-h2">Contact us for literacy work</h2>
          </div>
          <div>
            <p style={{ fontSize: 18, lineHeight: 1.65, marginBottom: 28, maxWidth: "34em" }}>
              We run tailored digital, data and AI literacy trainings for
              education institutions, newsrooms, governments and civil society,
              in English, Nepali or both.
            </p>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <Link href="/about#contact" className="btn btn--cyan btn--arrow">
                Get in touch
              </Link>
              <a href="mailto:info@oknp.org" className="btn btn--ghost-light">
                info@oknp.org
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
