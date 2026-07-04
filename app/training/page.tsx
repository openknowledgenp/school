import type { Metadata } from "next";
import TrainingScreen from "@/components/screens/TrainingScreen";
import JsonLd from "@/components/JsonLd";

const SITE_URL = "https://schoolofdata.oknp.org";
const PAGE_URL = `${SITE_URL}/training`;

export const metadata: Metadata = {
  title: "Training",
  description:
    "Request a tailored data, digital or AI literacy workshop for your organisation, school, newsroom or local government — delivered across Nepal by Open Knowledge Foundation Nepal.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    url: PAGE_URL,
    title: "Request a Training Workshop | School of Data Nepal",
    description:
      "Hands-on data, digital and AI literacy workshops for organisations, schools, newsrooms, and local governments across Nepal. Free and paid options available.",
  },
};

const service = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Data, Digital and AI Literacy Training",
  serviceType: "Educational Training",
  description:
    "Tailored in-person and virtual workshops in data literacy, digital literacy, AI literacy, data journalism, gender data, digital security and OpenStreetMap — delivered across Nepal.",
  provider: {
    "@type": "EducationalOrganization",
    name: "Open Knowledge Foundation Nepal",
    url: SITE_URL,
    email: "info@oknp.org",
  },
  areaServed: { "@type": "Country", name: "Nepal" },
  availableChannel: {
    "@type": "ServiceChannel",
    serviceUrl: PAGE_URL,
    contactType: "Training requests",
    email: "info@oknp.org",
  },
  audience: [
    { "@type": "Audience", audienceType: "NGOs and development organisations" },
    { "@type": "Audience", audienceType: "Local government" },
    { "@type": "Audience", audienceType: "Journalists and newsrooms" },
    { "@type": "Audience", audienceType: "Youth groups and schools" },
    { "@type": "Audience", audienceType: "Private sector" },
  ],
};

const breadcrumb = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
    { "@type": "ListItem", position: 2, name: "Training", item: PAGE_URL },
  ],
};

export default function TrainingPage() {
  return (
    <>
      <JsonLd data={[service, breadcrumb]} />
      <TrainingScreen />
    </>
  );
}
