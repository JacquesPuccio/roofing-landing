import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Script from "next/script";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  metadataBase: new URL("https://orlando-roofrepair.com"),
  alternates: { canonical: "/" },
  title: "Roof Repair Orlando | 24/7 Emergency Service",
  description:
    "Need roof repair in Orlando? Fast response, free estimates, licensed contractors. Call now.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}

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
