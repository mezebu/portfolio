/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Bundle dependencies on the server so MUI and its Next.js adapter share one
  // copy of Emotion. Otherwise server and browser class names do not match.
  bundlePagesRouterDependencies: true,
};

module.exports = nextConfig;
