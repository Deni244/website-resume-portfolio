/** @type {import('next').NextConfig} */
const nextConfig = {
  allowedDevOrigins: ["http://192.168.0.102:3000"],

  // Оптимізація CSS та шрифтів
  experimental: {
    optimizeCss: false,
    optimizePackageImports: ["framer-motion", "react-icons"],
  },

  compiler: {
    removeConsole: process.env.NODE_ENV === "production",
  },
};

module.exports = nextConfig;
