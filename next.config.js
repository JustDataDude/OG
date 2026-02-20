/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false, // avoids double-render in dev that can trigger hydration mismatch
  images: {
    unoptimized: false,
  },
}

module.exports = nextConfig
