"use client";
import { useState } from "react";
import Image from "@/components/Img";
import Reveal from "@/components/Reveal";
import CountUp from "@/components/CountUp";
import { TIMELINE_YEARS } from "@/lib/data";

const DIGITAL = "var(--cat-digital)";
const DATA = "var(--cat-data)";
const AI = "var(--cat-ai)";
const OTHER = "var(--cat-other)";

const TAG_COLORS: Record<string, string> = {
  Youth: OTHER,
  "Open Data": DATA,
  Training: OTHER,
  Journalism: DIGITAL,
  "Data Viz": DATA,
  Gender: AI,
  Data: DATA,
  Environment: DATA,
  Community: OTHER,
  Fellowship: OTHER,
  OpenStreetMap: DATA,
  "Local Government": AI,
  Governance: AI,
  AI: AI,
  Digital: DIGITAL,
  Livelihoods: DIGITAL,
};

const tagColor = (t: string) => TAG_COLORS[t] ?? "var(--surface)";

const ALL_FILTER_TAGS = [
  "All",
  "Training",
  "Open Data",
  "Gender",
  "AI",
  "Digital",
  "Journalism",
  "Local Government",
  "Youth",
  "Community",
  "Data",
  "Fellowship",
  "Governance",
];

const SUMMARY_STATS = [
  { num: "25+", label: "programmes & events" },
  { num: "10", label: "years of work (2017–2026)" },
  { num: "15", label: "districts reached" },
  { num: "2,000+", label: "people trained" },
];

export default function ProjectsScreen() {
  const [activeTag, setActiveTag] = useState("All");

  const filtered = TIMELINE_YEARS.map((yr) => ({
    ...yr,
    events:
      activeTag === "All"
        ? yr.events
        : yr.events.filter((e) => e.tags.includes(activeTag)),
  }))
    .filter((yr) => yr.events.length > 0)
    .slice()
    .reverse();

  const totalVisible = filtered.reduce((sum, yr) => sum + yr.events.length, 0);

  return (
    <div className="animate-fade-up">
      {/* ── Header + stats ───────────────────────────────────────── */}
      <section className="section--hero">
        <div className="wrap">
          <div className="rg-hero" style={{ gap: 56, alignItems: "center" }}>
            <div>
              <div className="eyebrow">Our work</div>
              <h1 className="t-h1" style={{ marginBottom: 24 }}>
                Ten years of digital, data and AI literacy
              </h1>
              <p className="t-lead">
                A track record of data, digital and AI literacy programmes across Nepal,
                from community datathons to national conferences to hands-on training
                for local government.
              </p>
              <div className="hero-facts">
                {SUMMARY_STATS.slice(1, 3).map((s) => (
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
              <div className="photo photo--zoom" style={{ aspectRatio: "3/2" }}>
                <Image
                  src="/uploads/photo-conference.jpg"
                  alt="Open Data conference Nepal"
                  fill
                  style={{ objectFit: "cover", objectPosition: "center 40%" }}
                />
              </div>
              <div className="float-stat float-stat--a">
                <div className="float-stat__num">
                  <CountUp value={SUMMARY_STATS[0].num} />
                </div>
                <div className="float-stat__label">{SUMMARY_STATS[0].label}</div>
              </div>
              <div className="float-stat float-stat--b">
                <div className="float-stat__num">
                  <CountUp value={SUMMARY_STATS[3].num} />
                </div>
                <div className="float-stat__label">{SUMMARY_STATS[3].label}</div>
              </div>
            </figure>
          </div>
        </div>
      </section>

      {/* ── Filter + timeline ────────────────────────────────────── */}
      <section className="section section--surface section--after-hero">
        <div className="wrap">
          <div style={{ marginBottom: 24 }}>
            <div className="eyebrow eyebrow--plain" style={{ marginBottom: 14 }}>
              Filter by topic
            </div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {ALL_FILTER_TAGS.map((tag) => (
                <button
                  key={tag}
                  className="filter-btn"
                  aria-pressed={tag === activeTag}
                  onClick={() => setActiveTag(tag)}
                >
                  {tag}
                </button>
              ))}
            </div>
            <div className="t-small" style={{ marginTop: 16, minHeight: 24 }} aria-live="polite">
              {activeTag !== "All" && (
                <>
                  Showing <strong>{totalVisible}</strong>{" "}
                  {totalVisible === 1 ? "programme" : "programmes"} tagged{" "}
                  <strong>{activeTag}</strong>
                  {" · "}
                  <button onClick={() => setActiveTag("All")} className="link">
                    Clear filter
                  </button>
                </>
              )}
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="t-body" style={{ textAlign: "center", padding: "64px 0" }}>
              No programmes found for &ldquo;{activeTag}&rdquo;.{" "}
              <button onClick={() => setActiveTag("All")} className="link">
                Show all
              </button>
            </div>
          ) : (
            <div>
              {filtered.map((yearGroup) => (
                <Reveal key={`${activeTag}-${yearGroup.year}`} className="year">
                  <div className="year__label">
                    <div className="year__num">{yearGroup.year}</div>
                    <div className="year__count">
                      {yearGroup.events.length}{" "}
                      {yearGroup.events.length === 1 ? "programme" : "programmes"}
                    </div>
                  </div>

                  <div>
                    {yearGroup.events.map((event) => (
                      <article key={event.title} className="event">
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 16, flexWrap: "wrap" }}>
                          <h3 className="t-h3" style={{ flex: 1 }}>
                            {event.title}
                          </h3>
                          {event.highlight && <span className="tag tag--outline">{event.highlight}</span>}
                        </div>
                        <p className="t-body" style={{ maxWidth: "46em" }}>
                          {event.desc}
                        </p>
                        {event.tags.length > 0 && (
                          <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginTop: 4 }}>
                            {event.tags.map((t) => (
                              <button
                                key={t}
                                onClick={() => setActiveTag(t)}
                                className="tag"
                                title={`Show ${t} programmes`}
                                style={{
                                  background: tagColor(t),
                                  boxShadow: activeTag === t ? "inset 0 0 0 1.5px var(--ink)" : undefined,
                                  cursor: "pointer",
                                }}
                              >
                                {t}
                              </button>
                            ))}
                          </div>
                        )}
                      </article>
                    ))}
                  </div>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
