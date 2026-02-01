/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  swcMinify: true,
  images: {
    remotePatterns: [
      { 
        protocol: "https", 
        hostname: "drive.google.com", 
        pathname: "/uc/**" 
      },
      { 
        protocol: "https", 
        hostname: "lh3.googleusercontent.com", 
        pathname: "/**" 
      },
      { 
        protocol: "https", 
        hostname: "images.unsplash.com",
        pathname: "/**"
      },
      { 
        protocol: "https", 
        hostname: "img.youtube.com",
        pathname: "/**"
      },
    ],
  },
  experimental: {
    esmExternals: true,
  },
};

module.exports = nextConfig;
