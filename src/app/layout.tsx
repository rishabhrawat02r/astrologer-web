import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1.0,
  themeColor: "#bc0000",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://pttdkandpal.com"),
  title: "Pt. T.D. Kondpal | Vedic Astrology Services & Sacred Rituals",
  description: "Illuminate your life's path with authentic Vedic astrology insights, Kundali matching, and traditional remedies from Pt. T.D. Kandpal (Kondpal) in Prem Nagar, Dehradun. 25+ years of experience.",
  keywords: [
    "Pt. T.D. Kandpal",
    "Pt. T.D. Kondpal",
    "Vedic Astrology",
    "Astrologer in Dehradun",
    "Jyotish Parmarsh",
    "Kundali Milan",
    "Karmakand",
    "Yagya and Jap",
    "Horoscope Matching",
    "Sarvarisht Nivaran",
    "Janeu Sanskar",
    "Mundan Ceremony",
    "Wedding Priest Dehradun"
  ],
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "Pt. T.D. Kondpal | Vedic Astrology Services & Sacred Rituals",
    description: "Illuminate your life's path with authentic Vedic astrology insights, Kundali matching, and traditional remedies from Pt. T.D. Kandpal (Kondpal).",
    url: "https://pttdkandpal.com",
    siteName: "Pt. T.D. Kondpal Vedic Services",
    images: [
      {
        url: "/screen.png",
        width: 1200,
        height: 630,
        alt: "Pt. T.D. Kondpal - Vedic Astrology Services",
      },
    ],
    locale: "hi_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pt. T.D. Kondpal | Vedic Astrology Services & Sacred Rituals",
    description: "Illuminate your life's path with authentic Vedic astrology insights and traditional remedies.",
    images: ["/screen.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        {/* Google Fonts Preconnect and Links */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Literata:ital,opsz,wght@0,7..72,200..900;1,7..72,200..900&family=Source+Sans+3:ital,wght@0,200..900;1,200..900&display=swap"
          rel="stylesheet"
        />
        {/* Material Symbols Outlined from Google Fonts */}
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,400,0,0&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-background text-on-background font-body-md antialiased selection:bg-primary-container selection:text-on-primary-container">
        {children}
      </body>
    </html>
  );
}
