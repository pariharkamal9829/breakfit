/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true,
  },
  // Optimize production builds
  compress: true,
  poweredByHeader: false,
  // Optimize JavaScript
  swcMinify: true,
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
  },
  // Optimize images
  experimental: {
    optimizeCss: true,
  },
}

export default nextConfig
