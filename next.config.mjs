/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static export: `npm run build` creates the `out` folder
  output: "export",
  // Writes /Contactus/index.html instead of /Contactus.html, which most hosts serve directly
  trailingSlash: true,

  experimental: {
    agentFeedback: true,
  },
  // cacheComponents and partialPrefetching are not supported with static export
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
    unoptimized: true, // there is no image optimization server in a static export
    remotePatterns: [
      { protocol: "https", hostname: "placehold.co" },
    ],
  },

  // redirects() does not work with static export. Set redirects on your web server.
};

export default nextConfig;