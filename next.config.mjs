/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  reactCompiler: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "placehold.co" },
    ],
  },

  // Old / wrong URLs now forward to the correct pages instead of showing a 404.
  async redirects() {
    return [
      { source: "/contact", destination: "/Contactus", permanent: true },
      // Add this one ONLY after you rename app/Carrers to app/Careers,
      // otherwise it sends people to a page that doesn't exist yet.
      { source: "/Carrers", destination: "/Careers", permanent: true },
    ];
  },
};

export default nextConfig;