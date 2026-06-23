import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Allow accessing the dev server from these hosts (network IP, etc.)
  allowedDevOrigins: ["170.205.30.230", "localhost", "127.0.0.1"],
};

export default nextConfig;
