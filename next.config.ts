import type { NextConfig } from "next";

// Site estático: o build gera a pasta `out`, publicada no GitHub Pages.
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
