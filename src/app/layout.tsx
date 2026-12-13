import type { Metadata, Viewport } from "next";
import {
  GFS_Didot,
  GFS_Neohellenic,
  Manrope,
} from "next/font/google";
import Header from "@/components/Header";
import JsonLd from "@/components/JsonLd";
import { siteConfig } from "@/lib/site-config";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-inter",
  subsets: ["latin", "greek"],
  display: "swap",
});

const didot = GFS_Didot({
  variable: "--font-playfair",
  weight: "400",
  subsets: ["greek", "latin"],
  display: "swap",
});

const neohellenic = GFS_Neohellenic({
  variable: "--font-caveat",
  weight: ["400", "700"],
  subsets: ["greek", "latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} | Νέος Κόσμος, Αθήνα`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  keywords: [
    "ψητά κοτόπουλα",
    "Πέτρος",
    "Νέος Κόσμος",
    "Αθήνα",
    "rotisserie",
    "Σως Πέτρος",
    "delivery",
    "λεμονάτο",
  ],
  authors: [{ name: siteConfig.name }],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: `${siteConfig.name} | Νέος Κόσμος`,
    description: siteConfig.description,
    images: [
      {
        url: "/images/hero-chicken-grill.jpg",
        width: 1280,
        height: 720,
        alt: "Ψητό κοτόπουλο Πέτρος στη σχάρα",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.name,
    description: siteConfig.description,
    images: ["/images/hero-chicken-grill.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/images/logo-petros.png",
    apple: "/images/logo-petros.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#100D0B",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="el"
      className={`${manrope.variable} ${didot.variable} ${neohellenic.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-background font-sans text-foreground antialiased">
        <JsonLd />
        <Header />
        <main className="flex-1">{children}</main>
      </body>
    </html>
  );
}
