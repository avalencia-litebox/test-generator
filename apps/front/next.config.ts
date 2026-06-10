import type { NextConfig } from 'next';
import { createSecureHeaders } from 'next-secure-headers';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  headers: async () => {
    return [
      {
        source: '/(.*)',
        locale: false,
        headers: [
          ...createSecureHeaders({
            forceHTTPSRedirect: [true, { maxAge: 63072000, includeSubDomains: true, preload: true }],
          }),
        ],
      },
    ];
  },
};

export default nextConfig;
