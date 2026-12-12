import type { NextConfig } from "next";

// Static export served from S3 + CloudFront (docs/adr/0001).
// trailingSlash makes every route a folder with an index.html, which the
// CloudFront Function in infra/ maps /experience and /experience/ onto.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
};

export default nextConfig;
