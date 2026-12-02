import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Images déjà optimisées (vignettes 360px) et servies depuis /public :
  // aucun loader spécifique n'est requis (Vercel, Cloudflare, Arena…).
  images: { unoptimized: true },
  poweredByHeader: false,
};

export default nextConfig;
