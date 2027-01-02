
import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import MusicPlayer from "./MusicPlayer";

export const metadata: Metadata = {
  title: "GAPJAGI CONNECT",
  description: "Portal Informasi dan Edukasi Korea Selatan",
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="id">
      <body>
        {children}
        <MusicPlayer />
      </body>
    </html>
  );
}
