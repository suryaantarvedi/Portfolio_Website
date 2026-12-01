/** @type {import('next').NextConfig} */
// NOTE: `output: "export"` was removed so the /api/chat route (Pinecone + Groq) can run on Vercel.
const nextConfig = {
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
}

export default nextConfig
