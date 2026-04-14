const nextConfig = {
  async rewrites() {
    return [
      {
        source: "/api/:path*",
        destination: "http://157.180.29.248:8009/api/:path*",
      },
    ];
  },
};

export default nextConfig;