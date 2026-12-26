import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  // Needed for SSG export
  images: { unoptimized: true },
  reactCompiler: true,
};

export default nextConfig;
