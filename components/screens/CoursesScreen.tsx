"use client";
import { useEffect, useState } from "react";
import Reveal from "@/components/Reveal";
import CourseCard from "@/components/CourseCard";
import { COURSES } from "@/lib/data";

const CATEGORIES = [
  { id: "all", label: "All", color: "" },
  { id: "digital", label: "Digital", color: "#00D1FF" },
  { id: "data", label: "Data", color: "#E4FF36" },
  { id: "ai", label: "AI", color: "#E077FF" },
] as const;

type CategoryId = (typeof CATEGORIES)[number]["id"];

const categoryOf = (color: string): CategoryId =>
  CATEGORIES.find((c) => c.color && c.color.toLowerCase() === color.toLowerCase())?.id ?? "all";

export default function CoursesScreen() {
  const [cat, setCat] = useState<CategoryId>("all");

  // Allow deep links such as /courses#ai from the home page.
  useEffect(() => {
    const fromHash = () => {
      const h = window.location.hash.replace("#", "");
      if (CATEGORIES.some((c) => c.id === h)) setCat(h as CategoryId);
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, []);

  const choose = (id: CategoryId) => {
    setCat(id);
    history.replaceState(null, "", id === "all" ? window.location.pathname : `#${id}`);
  };

  const visible = cat === "all" ? COURSES : COURSES.filter((c) => categoryOf(c.color) === cat);
  const count = (id: CategoryId) =>
    id === "all" ? COURSES.length : COURSES.filter((c) => categoryOf(c.color) === id).length;

  return (
    <div className="animate-fade-up">
      {/* ── Header ───────────────────────────────────────────────── */}
      <section className="section--hero">
        <div className="wrap">
          <div style={{ maxWidth: "50rem" }}>
            <div className="eyebrow">Courses</div>
            <h1 className="t-h1" style={{ marginBottom: 24 }}>
              Skills you can start using right away
            </h1>
            <p className="t-lead" style={{ maxWidth: "40em" }}>
              Our courses are short, modular and built from real Nepali examples.
              They draw on a decade of training rooms in Kathmandu, Pokhara,
              Butwal, Tulsipur, Dang, Birgunj, Janakpurdham, Simta, Lekbeshi,
              Lumbini, Bardiya, Lalitpur and Dhangadhi. Each course is free,
              openly licensed and can be self-taught or facilitated.
            </p>
          </div>
        </div>
      </section>

      {/* ── Course grid ──────────────────────────────────────────── */}
      <section className="section section--surface section--after-hero">
        <div className="wrap">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16, flexWrap: "wrap", marginBottom: 28 }}>
            <div className="seg" role="group" aria-label="Filter courses by literacy">
              {CATEGORIES.map((c) => (
                <button key={c.id} aria-pressed={cat === c.id} onClick={() => choose(c.id)}>
                  {c.color && <span className="chip__dot" style={{ background: c.color }} aria-hidden="true" />}
                  {c.label}
                  <span className="seg__count">{count(c.id)}</span>
                </button>
              ))}
            </div>
            <span className="t-mono" style={{ color: "var(--subtle)" }} aria-live="polite">
              Showing {visible.length} of {COURSES.length}
            </span>
          </div>

          <div className="rg-3" style={{ gap: 20 }}>
            {visible.map((c, i) => (
              <Reveal key={`${cat}-${c.slug}`} delay={(i % 3) * 70} style={{ display: "flex" }}>
                <CourseCard course={c} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
