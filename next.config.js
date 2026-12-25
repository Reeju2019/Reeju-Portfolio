/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  output: "export",
  // GitHub Pages opens /work/ as a folder, so every page needs its own index.html.
  trailingSlash: true,
  images: { unoptimized: true },
};

module.exports = nextConfig;
