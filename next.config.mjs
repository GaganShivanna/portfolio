/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Every page is static: content lives in /content and is read at build time.
  // Set STATIC_EXPORT=1 to emit a plain /out folder (any static host); Vercel needs nothing.
  ...(process.env.STATIC_EXPORT === "1" ? { output: "export", trailingSlash: true } : {}),
};
export default nextConfig;
