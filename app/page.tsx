import type { Metadata } from "next";
import HomeScreen from "@/components/screens/HomeScreen";
import JsonLd from "@/components/JsonLd";

const SITE_URL = "https://schoolofdata.oknp.org";

export const metadata: Metadata = {
  title: {
    absolute: "School of Data Nepal — Digital, Data and AI Literacy",
  },
  description:
    "Open Knowledge Foundation Nepal builds practical data, digital and AI literacy skills through free courses, workshops and open resources. Training 2,000+ people across 15 districts of Nepal since 2013.",
  alternates: { canonical: SITE_URL },
  openGraph: {
    url: SITE_URL,
    title: "School of Data Nepal — Digital, Data and AI Literacy",
    description:
      "Free courses, workshops and resources in open data, digital literacy and AI — built by Open Knowledge Foundation Nepal for communities across the country.",
  },
};

const breadcrumb = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
  ],
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={breadcrumb} />
      <HomeScreen />
    </>
  );
}
