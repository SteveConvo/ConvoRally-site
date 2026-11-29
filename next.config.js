/** @type {import('next').NextConfig} */
const nextConfig = {
  // Old contractor/signup pages now live on the homepage.
  // permanent: false so they can be brought back later without browser caching issues.
  async redirects() {
    return [
      { source: "/early-access", destination: "/#join", permanent: false },
      { source: "/remodeling", destination: "/", permanent: false },
    ];
  },
};
module.exports = nextConfig;
