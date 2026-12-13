import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Gambar berasal dari banyak portal berita eksternal, jadi optimasi
    // Next.js dimatikan agar tidak error domain di Vercel.
    unoptimized: true,
  },
};

export default nextConfig;
