/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async rewrites() {
    // Serve the Decap CMS entry at /admin (public/admin/index.html), keeping the URL so the
    // CMS resolves its config at /admin/config.yml.
    return [
      { source: '/admin', destination: '/admin/index.html' },
      // Decap fetches its config relative to the page URL. /admin has no trailing slash, so the
      // browser resolves "config.yml" against the root and asks for /config.yml, not
      // /admin/config.yml. Without this the editor loads and then dies with "Failed to load
      // config.yml (404)". Both paths now serve the same file.
      { source: '/config.yml', destination: '/admin/config.yml' },
    ];
  },
};

export default nextConfig;
