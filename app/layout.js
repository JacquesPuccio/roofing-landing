import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Script from "next/script";
import { FAQS } from "./faqs";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const SITE_URL = "https://orlando-roofrepair.com";
const SITE_NAME = "Icon Roofing Group";
const TITLE = "Roof Repair Orlando | 24/7 Emergency Service";
const DESCRIPTION =
  "Roof leak or storm damage in Orlando? Icon Roofing Group offers same-day response, free inspections and written estimates. Licensed & insured. (407) 476-9166.";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: "/" },
  title: TITLE,
  description: DESCRIPTION,
  applicationName: SITE_NAME,
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
    ],
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    type: "website",
    url: "/",
    siteName: SITE_NAME,
    locale: "en_US",
    title: TITLE,
    description: DESCRIPTION,
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Icon Roofing Group — roof repair in Orlando, FL",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/og-image.jpg"],
  },
};

// Structured data: the business, the site name Google shows, and the FAQ that is visible on the page.
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "RoofingContractor",
      "@id": `${SITE_URL}/#business`,
      name: SITE_NAME,
      alternateName: "Icon Roofing",
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}/logo-icon.png`,
      image: `${SITE_URL}/og-image.jpg`,
      description:
        "Roof leak repair, storm damage repair and shingle replacement in Orlando and Central Florida. Free inspections and written estimates. Florida license #CCC1337836.",
      telephone: "+1-407-476-9166",
      priceRange: "$$",
      address: {
        "@type": "PostalAddress",
        streetAddress: "4700 Millenia Blvd, Suite 500",
        addressLocality: "Orlando",
        addressRegion: "FL",
        postalCode: "32839",
        addressCountry: "US",
      },
      areaServed: [
        "Orlando", "Kissimmee", "Sanford", "Altamonte Springs", "Oviedo", "Winter Park",
        "Maitland", "Apopka", "Clermont", "Lake Mary", "Longwood",
      ].map((name) => ({ "@type": "City", name: `${name}, FL` })),
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Roof Repair Services",
        itemListElement: [
          "Roof Leak Repair", "Storm Damage Repair", "Shingle Replacement",
          "Full Roof Replacement", "Insurance Claim Assistance",
        ].map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } })),
      },
      sameAs: ["https://www.iconroofinggroup.com/"],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: SITE_NAME,
      alternateName: ["Orlando Roof Repair", "orlando-roofrepair.com"],
      publisher: { "@id": `${SITE_URL}/#business` },
      inLanguage: "en-US",
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}/#faq`,
      mainEntity: FAQS.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />

        {/* Google Analytics */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-VZK77RSW86"
          strategy="afterInteractive"
        />
        <Script id="google-tags" strategy="afterInteractive">
          {`
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());

    // Google Analytics
    gtag('config', 'G-VZK77RSW86');

    // Google Ads
    gtag('config', 'AW-18084107130');
  `}
        </Script>
      </body>
    </html>
  );
}
