// output: "standalone" is required for Docker/SPCS deployment.
// images.unoptimized avoids needing the sharp package.

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
}

export default nextConfig
