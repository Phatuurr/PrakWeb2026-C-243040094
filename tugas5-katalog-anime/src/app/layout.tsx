import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Paturssnimek — Katalog Anime",
  description: "Tugas Terstruktur Modul 5 - Next.js, Prisma & Supabase",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={plusJakarta.className}>
      <body
        style={{
          backgroundColor: "#EFE4D1",
          color: "#EFE4D1",
          margin: 0,
          padding: 0,
        }}
      >
        {children}
      </body>
    </html>
  );
}