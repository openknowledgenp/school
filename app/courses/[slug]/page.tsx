import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CourseDetailScreen from "@/components/screens/CourseDetailScreen";
import JsonLd from "@/components/JsonLd";
import { COURSES } from "@/lib/data";

const SITE_URL = "https://schoolofdata.oknp.org";

export const dynamicParams = false;

export function generateStaticParams() {
  return COURSES.map((c) => ({ slug: c.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const course = COURSES.find((c) => c.slug === slug);
  if (!course) return {};
  const url = `${SITE_URL}/courses/${course.slug}`;
  return {
    title: course.title,
    description: course.summary,
    alternates: { canonical: url },
    openGraph: { url, title: `${course.title} | School of Data Nepal`, description: course.summary },
  };
}

export default async function CoursePage({ params }: Props) {
  const { slug } = await params;
  const course = COURSES.find((c) => c.slug === slug);
  if (!course) notFound();
  const url = `${SITE_URL}/courses/${course.slug}`;

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "Course",
      name: course.title,
      description: course.desc,
      url,
      provider: { "@type": "Organization", name: "Open Knowledge Foundation Nepal", url: "https://oknp.org" },
      educationalLevel: course.level,
      isAccessibleForFree: true,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Courses", item: `${SITE_URL}/courses` },
        { "@type": "ListItem", position: 3, name: course.title, item: url },
      ],
    },
  ];

  return (
    <>
      <JsonLd data={schema} />
      <CourseDetailScreen course={course} />
    </>
  );
}
