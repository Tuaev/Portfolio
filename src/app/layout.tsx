import type { Metadata } from "next";
import "./globals.css";

const title = "Soslan Tuaev — Websites and automation for Irish trades";
const description =
  "I build websites, enquiry alerts and quoting tools for Irish service businesses. See how I use them at Secure Top Roofing in Dublin.";

export const metadata: Metadata = {
  metadataBase: new URL("https://tuaev.com"),
  title,
  description,
  openGraph: {
    title,
    description,
    locale: "en_IE",
    type: "website",
    images: [{ url: "/images/roofing.webp", width: 1200, height: 655, alt: "The Secure Top Roofing case study" }],
  },
};

export default function Layout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IE">
      <body>{children}</body>
    </html>
  );
}
