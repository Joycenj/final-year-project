/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  experimental: { tsconfigPaths: true } // so "@/components/..." imports work
};
module.exports = nextConfig;
