import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  distDir: process.env.NODE_ENV === "development" ? ".next-dev" : ".next",
  outputFileTracingRoot: process.cwd(),
  experimental: {
    globalNotFound: true,
    optimizePackageImports: [
      "@tabler/icons-react",
      "lucide-react",
      "@hugeicons/react",
      "motion/react",
    ],
  },
};

export default nextConfig;
