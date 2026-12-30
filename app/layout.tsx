import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const quicksand = localFont({
  src: [
    { path: "../assets/quicksand-latin-500-normal.woff2", weight: "500" },
    { path: "../assets/quicksand-latin-700-normal.woff2", weight: "700" },
  ],
});

export const metadata: Metadata = {
  title: "Cakes and Cream: redesign concept",
  description: "Unofficial homepage redesign concept.",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={quicksand.className}>
      <body>{children}</body>
    </html>
  );
}
