import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PARALLAX — Prachi Puthran | Applied AI Engineer",
  description: "Applied AI engineering, explainable systems, intelligent collaboration and human-centred technology.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
