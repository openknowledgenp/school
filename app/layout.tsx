import type { Metadata } from "next";
import { Poppins, Space_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";

// Brand typography shared with oknp.org: Poppins for text and headings,
// Space Mono for labels, figures and metadata (echoing OKFN's mono accents).
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  style: ["normal", "italic"],
  variable: "--font-sans",
  display: "swap",
});

const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-mono",
  display: "swap",
});

const SITE_URL = "https://schoolofdata.oknp.org";
const OG_IMAGE = `${SITE_URL}/uploads/photo-conference.jpg`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    template: "%s | School of Data Nepal",
    default: "School of Data Nepal",
  },
  description:
    "Open Knowledge Foundation Nepal builds practical data, digital and AI literacy skills through free courses, workshops and open resources. Training 2,000+ people across 15 districts of Nepal.",
  keywords: [
    "data literacy Nepal",
    "digital literacy Nepal",
    "AI literacy Nepal",
    "open data Nepal",
    "School of Data Nepal",
    "OKNP",
    "Open Knowledge Nepal",
    "data training Nepal",
    "data journalism Nepal",
    "free online courses Nepal",
    "capacity building Nepal",
  ],
  authors: [{ name: "Open Knowledge Foundation Nepal", url: "https://oknp.org" }],
  creator: "Open Knowledge Foundation Nepal",
  publisher: "Open Knowledge Foundation Nepal",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "School of Data Nepal",
    url: SITE_URL,
    title: "School of Data Nepal: Digital, Data and AI Literacy",
    description:
      "Free courses, workshops and resources in open data, digital literacy and AI, built by Open Knowledge Foundation Nepal for communities across the country.",
    images: [{ url: OG_IMAGE, width: 1600, height: 1067, alt: "School of Data Nepal training event" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "School of Data Nepal",
    description: "Free data, digital and AI literacy for everyone in Nepal.",
    images: [OG_IMAGE],
    creator: "@oknp_org",
    site: "@oknp_org",
  },
  alternates: { canonical: SITE_URL },
};

const orgSchema = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  name: "School of Data, Open Knowledge Foundation Nepal",
  alternateName: ["OKNP", "Open Knowledge Nepal", "School of Data Nepal"],
  url: SITE_URL,
  logo: `${SITE_URL}/assets/logo.png`,
  description:
    "Open Knowledge Foundation Nepal is the Nepal chapter of the global Open Knowledge Network. Since 2017 we have trained 2,000+ people across 15 districts in data, digital and AI literacy.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Kathmandu",
    addressCountry: "NP",
  },
  email: "info@oknp.org",
  foundingDate: "2013",
  areaServed: { "@type": "Country", name: "Nepal" },
  knowsAbout: [
    "Open Data",
    "Data Literacy",
    "Digital Literacy",
    "Artificial Intelligence Literacy",
    "Data Journalism",
    "Gender Data",
    "Digital Security",
    "OpenStreetMap",
  ],
  sameAs: [
    "https://oknp.org",
    "https://schoolofdata.org",
    "https://okfn.org",
  ],
  parentOrganization: {
    "@type": "Organization",
    name: "Open Knowledge Foundation",
    url: "https://okfn.org",
  },
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "School of Data Nepal",
  url: SITE_URL,
  description:
    "Free data, digital and AI literacy courses and workshops for everyone in Nepal.",
  publisher: { "@type": "Organization", name: "Open Knowledge Foundation Nepal" },
  potentialAction: {
    "@type": "SearchAction",
    target: { "@type": "EntryPoint", urlTemplate: `${SITE_URL}/courses` },
    "query-input": "required name=search_term_string",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} ${spaceMono.variable}`}
    >
      <body>
        <noscript>
          <style>{`.reveal{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <JsonLd data={[orgSchema, websiteSchema]} />
        <div className="site">
          <Header />
          <main className="site-main">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
