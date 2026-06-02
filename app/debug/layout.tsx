import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Scraper Debug",
  robots: { index: false, follow: false },
};

export default function DebugLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      style={{
        fontFamily: "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",
        fontSize: 13,
        lineHeight: 1.5,
        color: "#111",
        background: "#fff",
        padding: "12px 16px",
        maxWidth: 1600,
        margin: "0 auto",
      }}
    >
      <nav
        style={{
          borderBottom: "1px solid #ccc",
          paddingBottom: 8,
          marginBottom: 16,
          display: "flex",
          gap: 12,
          alignItems: "baseline",
        }}
      >
        <strong style={{ color: "#b00" }}>SCRAPER DEBUG</strong>
        <Link href="/debug">events</Link>
        <span style={{ color: "#999" }}>— compare scraped data vs source URL</span>
      </nav>
      {children}
    </div>
  );
}
