import type { Metadata } from "next";
import "./globals.css";
import "./luxury-design-system.css";

export const metadata: Metadata = {
  title: "LUXE - Timeless Luxury Watches",
  description:
    "Discover the world's most exquisite timepieces. Premium Swiss watches with unparalleled craftsmanship since 1892.",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://luxewatches.com",
    title: "LUXE - Timeless Luxury Watches",
    description: "Premium Swiss watches with unparalleled craftsmanship since 1892.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
