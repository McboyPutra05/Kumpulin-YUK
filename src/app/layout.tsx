import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "./providers";

export const metadata: Metadata = {
  title: "KumpulinYUK!: Agregator Berita & Studio Copywriting",
  description:
    "Kumpulkan berita dari 5 portal nasional, buat ringkasan beserta draf jurnalistik, dan susun copywriting publikasi dalam satu ruang kerja.",
  keywords: [
    "agregator berita",
    "kompas",
    "detik",
    "cnn indonesia",
    "liputan6",
    "kumparan",
    "copywriting",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body className="antialiased min-h-screen bg-[var(--background)] text-[var(--foreground)]">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
