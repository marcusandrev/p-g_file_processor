import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Promo ID Generator",
  description: "Upload Excel files to generate new Promo IDs",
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
