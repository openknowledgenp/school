import type { Metadata } from "next";
import ProjectsScreen from "@/components/screens/ProjectsScreen";
import JsonLd from "@/components/JsonLd";

const SITE_URL = "https://schoolofdata.oknp.org";
const PAGE_URL = `${SITE_URL}/our-work`;

export const metadata: Metadata = {
  title: "Our Work",
  description:
    "Ten years of data, digital and AI literacy programmes across Nepal — from community datathons to national conferences to hands-on training for local government. 2,000+ people trained across 15 districts.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    url: PAGE_URL,
    title: "Our Work — Ten Years of Data Literacy in Nepal | School of Data Nepal",
    description:
      "A track record of 25+ data literacy programmes across Nepal: datathons, fellowships, conferences, and hands-on training for local governments, journalists, youth and NGOs.",
  },
};

const breadcrumb = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
    { "@type": "ListItem", position: 2, name: "Our Work", item: PAGE_URL },
  ],
};

const eventSeries = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "School of Data Nepal — Programmes and Events",
  url: PAGE_URL,
  description:
    "Programmes, events, fellowships and conferences run by Open Knowledge Foundation Nepal since 2017",
  numberOfItems: 25,
};

export default function OurWorkPage() {
  return (
    <>
      <JsonLd data={[breadcrumb, eventSeries]} />
      <ProjectsScreen />
    </>
  );
}
