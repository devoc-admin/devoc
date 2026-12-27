import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["192.168.1.*"],
  experimental: {
    serverActions: {
      bodySizeLimit: "3mb",
    },
  },
  // 🙈 Client mockups are public but must stay out of search engines
  headers: () => [
    {
      headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      source: "/preview/:path*",
    },
  ],
  outputFileTracingRoot: path.join(import.meta.dirname, "../../"),
  serverExternalPackages: ["pg"],
  turbopack: {
    root: path.join(import.meta.dirname, "../../"),
  },
};

export default nextConfig;
