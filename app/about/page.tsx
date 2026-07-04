import type { Metadata } from "next";
import AboutScreen from "@/components/screens/AboutScreen";
import JsonLd from "@/components/JsonLd";

const SITE_URL = "https://schoolofdata.oknp.org";
const PAGE_URL = `${SITE_URL}/about`;

export const metadata: Metadata = {
  title: "About",
  description:
    "Open Knowledge Foundation Nepal is the Nepal chapter of the global Open Knowledge Network. Building data, digital and AI literacy since 2013 — 2,000+ people trained, 15 districts reached.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    url: PAGE_URL,
    title: "About Open Knowledge Foundation Nepal | School of Data Nepal",
    description:
      "Learn about OKNP — who we are, our three data literacies framework, our global network connections, and how to get in touch.",
  },
};

const breadcrumb = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
    { "@type": "ListItem", position: 2, name: "About", item: PAGE_URL },
  ],
};

const aboutPage = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  name: "About Open Knowledge Foundation Nepal",
  url: PAGE_URL,
  description:
    "Open Knowledge Foundation Nepal builds practical data, digital and AI literacy skills for communities across Nepal.",
  mainEntity: {
    "@type": "EducationalOrganization",
    name: "Open Knowledge Foundation Nepal",
    alternateName: "OKNP",
    url: SITE_URL,
    foundingDate: "2013",
    email: "info@oknp.org",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Kathmandu",
      addressCountry: "NP",
    },
    memberOf: {
      "@type": "Organization",
      name: "Open Knowledge Network",
      url: "https://okfn.org",
    },
  },
};

export default function AboutPage() {
  return (
    <>
      <JsonLd data={[breadcrumb, aboutPage]} />
      <AboutScreen />
    </>
  );
}
