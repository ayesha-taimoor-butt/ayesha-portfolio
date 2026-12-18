import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ayesha Taimoor Butt | Accounting & Finance Portfolio",
  description:
    "Interactive 3D portfolio of Ayesha Taimoor Butt — BS Accounting & Finance Graduate (COMSATS University Islamabad, CGPA 3.50/4.0), ERP & Financial Reconciliation Specialist.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;600;700&family=Playfair+Display:wght@600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        style={
          {
            "--font-sans": "'Plus Jakarta Sans', system-ui, -apple-system, sans-serif",
            "--font-serif": "'Playfair Display', Georgia, serif",
            "--font-mono": "'JetBrains Mono', ui-monospace, SFMono-Regular, monospace",
          } as React.CSSProperties
        }
        className="font-[family-name:var(--font-sans)] antialiased selection:bg-emerald-500/30 selection:text-emerald-200"
      >
        {children}
      </body>
    </html>
  );
}
