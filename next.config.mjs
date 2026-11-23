/** @type {import('next').NextConfig} */
const nextConfig = {
  // Fully static site: `npm run build` emits plain HTML/CSS/JS into /out
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
  // Hide the Next.js "N" dev indicator badge
  devIndicators: false,
};

export default nextConfig;
