/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ['@heroui/react', '@heroui/theme', '@heroui/system'],
  experimental: {
    optimizeCss: true,
    optimizePackageImports: ['@heroui/react', 'lucide-react', 'framer-motion'],
    turbo: {
      resolveAlias: {
        underscore: 'lodash',
      },
    },
  },
  swcMinify: true,
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'ui-avatars.com',
        port: '',
        pathname: '/api/**',
      },
    ],
  },
};

module.exports = nextConfig;
