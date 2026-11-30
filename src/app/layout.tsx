import type { Metadata } from "next";
import "./globals.css";

const siteUrl = "https://parallax-five-nu.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Prachi Puthran | Applied AI Engineer",
    template: "%s | Prachi Puthran",
  },
  description: "Prachi Puthran is an Applied AI Engineer exploring computer vision, explainable AI, multi-agent reasoning and autonomous intelligent systems.",
  applicationName: "PARALLAX",
  keywords: ["Prachi Puthran", "Applied AI Engineer", "Artificial Intelligence", "Computer Vision", "Explainable AI", "Trustworthy AI", "Machine Learning"],
  authors: [{ name: "Prachi Puthran" }],
  creator: "Prachi Puthran",
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "PARALLAX",
    title: "Prachi Puthran | Applied AI Engineer",
    description: "A different perspective on applied AI, explainable systems and intelligent engineering.",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "PARALLAX — Prachi Puthran, Applied AI Engineer" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Prachi Puthran | Applied AI Engineer",
    description: "Applied AI, computer vision, explainability and intelligent systems.",
    images: ["/opengraph-image"],
  },
  icons: { icon: "/icon.svg", shortcut: "/icon.svg" },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
