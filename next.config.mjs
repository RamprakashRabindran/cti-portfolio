/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async rewrites() {
    // Serve the Decap CMS entry at /admin (public/admin/index.html), keeping the URL so the
    // CMS resolves its config at /admin/config.yml.
    return [{ source: '/admin', destination: '/admin/index.html' }];
  },
};

export default nextConfig;
