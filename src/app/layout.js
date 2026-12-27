import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { siteConfig, getMetadataBase } from "@/lib/site-config";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport = {
  themeColor: "#0284c7",
  width: "device-width",
  initialScale: 1,
};

export const metadata = {
  metadataBase: getMetadataBase(),
  title: {
    default: "TICE | Talent Institute of Computer & Education, Ludhiana",
    template: `%s | ${siteConfig.shortName}`,
  },
  description:
    "Explore TICE, Talent Institute of Computer & Education in Ludhiana. Discover computer courses, web designing, Tally with GST, data analytics, video editing and typing practice.",
  keywords: [
    "TICE",
    "TICE Ludhiana",
    "Talent Institute of Computer and Education",
    "Best computer institute in Ludhiana",
    "computer institute in Ludhiana",
    "computer education in Ludhiana",
    "computer courses in Ludhiana",
    "computer training institute in Ludhiana",
    "typing classes in Ludhiana",
    "Tally with GST",
    "web designing course",
    "data analyst course",
    "video editing course",
    "English typing practice",
    "Hindi typing practice",
    "Punjabi typing practice",
    "online typing tutor",
    "certificate verification",
    "student results",
  ],
  authors: [{ name: siteConfig.name }],
  verification: process.env.GOOGLE_SITE_VERIFICATION
    ? { google: process.env.GOOGLE_SITE_VERIFICATION }
    : undefined,
  icons: {
    icon: "/favicon.ico",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: siteConfig.name,
    title: "TICE | Talent Institute of Computer & Education, Ludhiana",
    description:
      "Explore TICE, Talent Institute of Computer & Education in Ludhiana. Discover computer courses, web designing, Tally with GST, data analytics, video editing and typing practice.",
    url: getMetadataBase().origin,
    images: [
      {
        url: "/tice_logo.webp",
        width: 1200,
        height: 630,
        alt: "Talent Institute of Computer & Education (TICE)",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.shortName} - Computer Education`,
    description: siteConfig.tagline,
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground selection:bg-sky-200 selection:text-sky-950">
        {children}
      </body>
    </html>
  );
}
