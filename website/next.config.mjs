import { dirname } from "node:path"
import { fileURLToPath } from "node:url"

/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  outputFileTracingRoot: dirname(fileURLToPath(import.meta.url)),
  // The product pages moved when the site was narrowed to pharma intermediates and APIs.
  async redirects() {
    const moved = ["2-mercapto-5-methoxybenzimidazole", "2-mercapto-benzimidazole", "diphenyl-acetonitrile", "diphenyl-acetic-acid", "dimethyl-isopropyl-chloride-hydrochloride", "benzhydryl-thioacetamide", "2-2-diphenyl-4-bromo-butyronitrile", "2-phenyl-butyric-acid"]
    return [
      { source: "/products", destination: "/pharma-intermediates", permanent: true },
      { source: `/products/:slug(${moved.join("|")})`, destination: "/pharma-intermediates/:slug", permanent: true },
    ]
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ]
  },
}
export default nextConfig
