/** @type {import('next').NextConfig} */
const nextConfig = {
  // Fully static site: `npm run build` emits plain HTML/CSS/JS into /out
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
};

export default nextConfig;
