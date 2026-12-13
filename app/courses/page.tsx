import type { Metadata } from "next";
import CoursesScreen from "@/components/screens/CoursesScreen";
import JsonLd from "@/components/JsonLd";
import { COURSES } from "@/lib/data";

const SITE_URL = "https://schoolofdata.oknp.org";
const PAGE_URL = `${SITE_URL}/courses`;

export const metadata: Metadata = {
  title: "Courses",
  description:
    "Free, openly licensed courses in open data, data visualisation, gender data, AI, digital security, and data journalism. Built from real Nepali examples.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    url: PAGE_URL,
    title: "Free Data & Digital Literacy Courses | School of Data Nepal",
    description:
      "Free courses covering open data, AI literacy, data journalism, gender data, digital security, and more. Designed for Nepal, open to all.",
  },
};

const courseList = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "School of Data Nepal: Free Courses",
  url: PAGE_URL,
  description: "Free data, digital and AI literacy courses by Open Knowledge Foundation Nepal",
  numberOfItems: COURSES.length,
  itemListElement: COURSES.map((c, i) => ({
    "@type": "ListItem",
    position: i + 1,
    url: `${PAGE_URL}/${c.slug}`,
    item: {
      "@type": "Course",
      name: c.title,
      description: c.summary,
      url: `${PAGE_URL}/${c.slug}`,
      provider: { "@type": "Organization", name: "Open Knowledge Foundation Nepal" },
      educationalLevel: c.level,
      isAccessibleForFree: true,
    },
  })),
};

const breadcrumb = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
    { "@type": "ListItem", position: 2, name: "Courses", item: PAGE_URL },
  ],
};

export default function CoursesPage() {
  return (
    <>
      <JsonLd data={[courseList, breadcrumb]} />
      <CoursesScreen />
    </>
  );
}
