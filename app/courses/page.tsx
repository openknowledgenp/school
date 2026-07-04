import type { Metadata } from "next";
import CoursesScreen from "@/components/screens/CoursesScreen";
import JsonLd from "@/components/JsonLd";

const SITE_URL = "https://schoolofdata.oknp.org";
const PAGE_URL = `${SITE_URL}/courses`;

export const metadata: Metadata = {
  title: "Courses",
  description:
    "Free, openly licensed courses in open data, data visualisation, gender data, AI, digital security, and data journalism — built from real Nepali examples.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    url: PAGE_URL,
    title: "Free Data & Digital Literacy Courses | School of Data Nepal",
    description:
      "Eleven free courses covering open data, AI literacy, data journalism, gender data, digital security, and more — designed for Nepal, open to all.",
  },
};

const courseList = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "School of Data Nepal — Free Courses",
  url: PAGE_URL,
  description: "Free data, digital and AI literacy courses by Open Knowledge Foundation Nepal",
  numberOfItems: 11,
  itemListElement: [
    { "@type": "ListItem", position: 1, item: { "@type": "Course", name: "Everyday AI", description: "Practical AI literacy for everyday use", provider: { "@type": "Organization", name: "Open Knowledge Foundation Nepal" }, educationalLevel: "Beginner", inLanguage: "en", isAccessibleForFree: true } },
    { "@type": "ListItem", position: 2, item: { "@type": "Course", name: "Digital Security and Online Safety", description: "Protect your accounts and data online", provider: { "@type": "Organization", name: "Open Knowledge Foundation Nepal" }, educationalLevel: "Beginner", inLanguage: "en", isAccessibleForFree: true } },
    { "@type": "ListItem", position: 3, item: { "@type": "Course", name: "Data and Digital Literacy for Local Government", description: "Practical data skills for public sector staff", provider: { "@type": "Organization", name: "Open Knowledge Foundation Nepal" }, educationalLevel: "Beginner", inLanguage: "en", isAccessibleForFree: true } },
    { "@type": "ListItem", position: 4, item: { "@type": "Course", name: "Open Data Fundamentals", description: "Introduction to open data concepts and practice", provider: { "@type": "Organization", name: "Open Knowledge Foundation Nepal" }, educationalLevel: "Beginner", inLanguage: "en", isAccessibleForFree: true } },
    { "@type": "ListItem", position: 5, item: { "@type": "Course", name: "Data Visualization", description: "Communicate data clearly with charts and maps", provider: { "@type": "Organization", name: "Open Knowledge Foundation Nepal" }, educationalLevel: "Intermediate", inLanguage: "en", isAccessibleForFree: true } },
    { "@type": "ListItem", position: 6, item: { "@type": "Course", name: "Data for Journalism", description: "Find, clean, and tell stories with data", provider: { "@type": "Organization", name: "Open Knowledge Foundation Nepal" }, educationalLevel: "Intermediate", inLanguage: "en", isAccessibleForFree: true } },
    { "@type": "ListItem", position: 7, item: { "@type": "Course", name: "Gender Data 101", description: "Collect, analyse and communicate gender-disaggregated data", provider: { "@type": "Organization", name: "Open Knowledge Foundation Nepal" }, educationalLevel: "Beginner", inLanguage: "en", isAccessibleForFree: true } },
    { "@type": "ListItem", position: 8, item: { "@type": "Course", name: "AI Literacy: From Access to Agency", description: "Critical AI literacy for informed citizens", provider: { "@type": "Organization", name: "Open Knowledge Foundation Nepal" }, educationalLevel: "Beginner", inLanguage: "en", isAccessibleForFree: true } },
  ],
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
