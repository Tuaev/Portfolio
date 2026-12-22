import Link from "next/link";
import type { Metadata } from "next";
import { CustomButton, ReviewButton, ReviewDialog } from "@/components/Review";
import { Analytics } from "@/components/Analytics";
import { siteUrl } from "@/lib/seo";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Soslan Tuaev",
};

function Header() {
  return (
    <header className="wrap site-header flex items-center justify-between gap-[3.6cqw]">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:bg-white">Skip to content</a>
      <Link className="brand mr-auto flex items-center gap-[0.45em]" href="/">
        <svg viewBox="0 0 42 36" width="38" height="32" fill="currentColor" aria-hidden="true">
          <path d="M12 1H42L38 9H8zM6 13H23L19 21H2zM4 25H17L13 33H0zM27 13H36L26 33H17z"/>
        </svg>
        Soslan Tuaev
      </Link>
      <nav className="flex items-center gap-[3.2cqw]" aria-label="Main">
        <Link href="/#case-study">Work</Link>
        <Link href="/pricing">Pricing</Link>
        <Link href="/#about">About</Link>
        <CustomButton nav />
      </nav>
      <ReviewButton compact />
    </header>
  );
}

export default function Layout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IE">
      <body>
        <div className="site" id="top">
          <Header />
          <main id="main">{children}</main>
          <Analytics />
          <ReviewDialog />
        </div>
      </body>
    </html>
  );
}
