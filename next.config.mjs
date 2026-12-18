/** @type {import('next').NextConfig} */
const nextConfig = {
  // Compress responses
  compress: true,

  // Optimize images from Supabase storage
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "pechehisgrjqohnsegod.supabase.co",
        pathname: "/storage/v1/object/public/**",
      },
    ],
  },

  // Reduce bundle size by excluding server-only packages from client
  experimental: {
    optimizePackageImports: [
      "lucide-react",
      "recharts",
      "framer-motion",
      "date-fns",
    ],
  },

  // ⚠️ Post-launch tech debt: re-enable both
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },

  // Security headers — applied to every response
  async headers() {
    const securityHeaders = [
      // Prevent clickjacking. SAMEORIGIN allows your own pages to iframe each other
      // (e.g. live preview), but blocks other sites from embedding the play page.
      { key: "X-Frame-Options", value: "SAMEORIGIN" },

      // Browsers must respect declared Content-Type — blocks MIME sniffing attacks
      { key: "X-Content-Type-Options", value: "nosniff" },

      // Send origin (no path/query) on cross-origin navigation. Protects URLs that
      // contain campaign IDs / redemption codes from leaking via Referer header.
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },

      // Disable browser APIs you don't use. Reduces attack surface if a script
      // ever does get injected.
      {
        key: "Permissions-Policy",
        value: "camera=(), microphone=(), geolocation=(), interest-cohort=()",
      },

      // HSTS — force HTTPS for 2 years, including subdomains. Only meaningful
      // because thewinspot.com is HTTPS-only via Vercel.
      {
        key: "Strict-Transport-Security",
        value: "max-age=63072000; includeSubDomains; preload",
      },

      // Block legacy XSS auditors (modern browsers ignore this; harmless to send)
      { key: "X-XSS-Protection", value: "0" },
    ];

    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
    ];
  },
};

export default nextConfig;
