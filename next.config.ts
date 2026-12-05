import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Don't let `next dev` generate AGENTS.md in the project root.
  agentRules: false,
};

export default nextConfig;
