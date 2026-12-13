import Link from "next/link";
import type { Course } from "@/lib/data";

/** Compact course card: tag, title and one-line summary, linking to the course page. */
export default function CourseCard({ course: c, compact = false }: { course: Course; compact?: boolean }) {
  return (
    <Link href={`/courses/${c.slug}`} className="card card--hover course-card">
      <div className="card__body">
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }}>
          <span className="tag" style={{ background: c.status ? "var(--surface)" : c.color }}>
            {c.tag}
          </span>
          {c.status && <span className="tag tag--outline">{c.status}</span>}
        </div>
        <h3 className={compact ? "t-h4" : "t-h3"} style={{ color: c.status ? "var(--subtle)" : undefined }}>
          {c.title}
        </h3>
        <p className="t-small" style={{ flex: 1 }}>
          {c.summary}
        </p>
        <span className="course-card__more">View course</span>
      </div>
    </Link>
  );
}
