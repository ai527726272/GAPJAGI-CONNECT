import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GAPJAGI CONNECT",
  description:
    "Portal Informasi dan Edukasi Korea Selatan",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
