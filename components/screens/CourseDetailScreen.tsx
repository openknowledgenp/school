import Link from "next/link";
import CourseCard from "@/components/CourseCard";
import { COURSES, type Course } from "@/lib/data";

export default function CourseDetailScreen({ course: c }: { course: Course }) {
  // Suggest other courses, same literacy first.
  const related = [
    ...COURSES.filter((o) => o.slug !== c.slug && o.color === c.color),
    ...COURSES.filter((o) => o.slug !== c.slug && o.color !== c.color),
  ].slice(0, 3);

  return (
    <div className="animate-fade-up">
      {/* ── Header ───────────────────────────────────────────────── */}
      <section className="section--hero">
        <div className="wrap">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/courses">Courses</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{c.title}</span>
          </nav>

          <div className="rg-split rg-split--flat" style={{ gap: 56, alignItems: "start" }}>
            <div>
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 18 }}>
                <span className="tag" style={{ background: c.status ? "var(--surface)" : c.color }}>
                  {c.tag}
                </span>
                {c.status && <span className="tag tag--outline">{c.status}</span>}
              </div>
              <h1 className="t-h1">{c.title}</h1>
            </div>

            <div>
              <p className="t-lead" style={{ maxWidth: "none", marginBottom: 32 }}>
                {c.desc}
              </p>

              <dl className="facts">
                <div>
                  <dt>Level</dt>
                  <dd>{c.level}</dd>
                </div>
                <div>
                  <dt>Modules</dt>
                  <dd>{c.modules}</dd>
                </div>
                <div>
                  <dt>Format</dt>
                  <dd>Self-taught or facilitated</dd>
                </div>
                <div>
                  <dt>Cost</dt>
                  <dd>Free, openly licensed</dd>
                </div>
              </dl>

              <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 32 }}>
                <Link href="/training#request-training" className="btn btn--primary btn--arrow">
                  Request this as a training
                </Link>
                <Link href="/courses" className="btn btn--secondary">
                  All courses
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── More courses ─────────────────────────────────────────── */}
      <section className="section section--surface">
        <div className="wrap">
          <div className="section-head section-head--split">
            <h2 className="t-h2">More courses</h2>
            <Link href="/courses" className="link-arrow">
              See all
            </Link>
          </div>
          <div className="rg-3" style={{ gap: 20 }}>
            {related.map((o) => (
              <CourseCard key={o.slug} course={o} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
