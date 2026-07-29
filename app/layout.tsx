import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import PageHeader from "@/components/widget/page-header";
import Footer from "./components/Footer";
import {
  SITE_URL,
  SITE_NAME,
  AUTHOR_NAME,
  JOB_TITLE,
  SITE_DESCRIPTION,
  CONTACT_EMAIL,
  LINKEDIN_URL,
  GITHUB_URL,
  TWITTER_URL,
  LOCATION_CITY,
  COMPANY_NAME,
} from "@/lib/seo-config";
import "./globals.scss";

const inter = Inter({ subsets: ["latin"] });

const titleDefault = `${AUTHOR_NAME} — ${JOB_TITLE}`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: titleDefault,
    template: `%s | ${AUTHOR_NAME}`,
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "Can Yigit",
    "Can Yigit Bremen",
    "Can Yigit Developer",
    "Can Yigit Portfolio",
    "Full-Stack Developer",
    "Shopware Developer",
    "Next.js Developer",
  ],
  authors: [{ name: AUTHOR_NAME, url: SITE_URL }],
  creator: AUTHOR_NAME,
  publisher: AUTHOR_NAME,
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: titleDefault,
    description: SITE_DESCRIPTION,
    locale: "en_US",
    images: [
      {
        url: "/profile.png",
        width: 1900,
        height: 1899,
        alt: AUTHOR_NAME,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: titleDefault,
    description: SITE_DESCRIPTION,
    images: ["/profile.png"],
    creator: `@${TWITTER_URL.split("/").pop()}`,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: AUTHOR_NAME,
      url: SITE_URL,
      image: `${SITE_URL}/profile.png`,
      jobTitle: JOB_TITLE,
      email: `mailto:${CONTACT_EMAIL}`,
      worksFor: {
        "@type": "Organization",
        name: COMPANY_NAME,
      },
      address: {
        "@type": "PostalAddress",
        addressLocality: LOCATION_CITY,
        addressCountry: "DE",
      },
      sameAs: [LINKEDIN_URL, GITHUB_URL, TWITTER_URL],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: SITE_NAME,
      url: SITE_URL,
      author: { "@id": `${SITE_URL}/#person` },
      inLanguage: "en",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body className={`${inter.className} antialiased`}>
        <PageHeader />
        {children}
        <Footer />
      </body>
    </html>
  );
}
