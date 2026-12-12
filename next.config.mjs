/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Local images in /public are served without remotePatterns
    // Remote patterns only needed for external URLs
    remotePatterns: [],
    // Allow unoptimized local images during dev if needed
    unoptimized: false,
  },
}

export default nextConfig
