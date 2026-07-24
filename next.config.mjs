/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  images: {
    domains: ['bbcprintz.vercel.app'],
    unoptimized: true,
  },
};

export default nextConfig;
