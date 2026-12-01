import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import NavBar from "./components/navigation/NavBar";
import LoadingScreen from "./components/ui/LoadingScreen";
import CustomCursor from "./components/ui/CustomCursor";

const SITE_URL = "https://ankafamatoky07.vercel.app";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: "/",
  },
  title: {
    default: "Ankafa Matoky - Portfolio",
    template: "%s | Ankafa Matoky",
  },
  description:
    "Portfolio professionnel de Narindra RAKOTONDRAMANANA (Ankafa MT), ingénieur d'application web et mobile : projets Next.js, React, Flutter, formation EMIT Fianarantsoa et contact.",
  category: "portfolio",
  icons: {
    icon: "/images/logo.png",
    shortcut: "/images/logo.png",
    apple: "/images/logo.png",
  },
  keywords: [
    "portfolio",
    "développeur web",
    "développeur mobile",
    "Next.js",
    "React",
    "Flutter",
    "Laravel",
    "TypeScript",
    "Ingénieur d'application",
    "EMIT Fianarantsoa",
    "Ankafa MT",
    "Narindra RAKOTONDRAMANANA",
  ],
  authors: [{ name: "Narindra RAKOTONDRAMANANA" }],
  creator: "Ankafa MT",
  verification: {
    google: "T8E-ukQChYcl51KObD91z1NYG-4tkVzAWLlvR_BfHmw",
  },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: SITE_URL,
    siteName: "Ankafa MT Portfolio",
    title: "Ankafa Matoky - Portfolio",
    description:
      "Portfolio professionnel de Narindra RAKOTONDRAMANANA (Ankafa MT), ingénieur d'application web et mobile.",
    images: [
      {
        url: "/images/tsiry.png",
        width: 1285,
        height: 1224,
        alt: "Portrait de Narindra RAKOTONDRAMANANA",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ankafa Matoky - Portfolio",
    description:
      "Portfolio professionnel de Narindra RAKOTONDRAMANANA (Ankafa MT), ingénieur d'application web et mobile.",
    images: ["/images/tsiry.png"],
  },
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
};

export const viewport: Viewport = {
  themeColor: "#F5F0E6",
  width: "device-width",
  initialScale: 1,
};

/* Données structurées (rich results) */
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "RAKOTONDRAMANANA Narindra Tsiriniaina",
  alternateName: "Narindra Tsiry",
  jobTitle: "Ingénieur d'Application Web & Mobile",
  email: "mailto:Narindratsiry18@gmail.com",
  url: SITE_URL,
  image: `${SITE_URL}/images/tsiry.png`,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Fianarantsoa",
    addressCountry: "MG",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "EMIT Fianarantsoa",
  },
  sameAs: [
    "https://github.com/Narindratsiry-218I24",
    "https://linkedin.com/in/narindra-tsiriniaina-698b90303",
  ],
  knowsAbout: [
    "Next.js",
    "React",
    "Flutter",
    "Laravel",
    "Node.js",
    "DevOps",
    "Développement web",
    "Développement mobile",
  ],
};

export default function RootLayout({
  children,
}: LayoutProps<"/">) {
  return (
    <html
      lang="fr"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <LoadingScreen />
        <CustomCursor />
        <NavBar />
        <main className="flex-1">{children}</main>
      </body>
    </html>
  );
}
