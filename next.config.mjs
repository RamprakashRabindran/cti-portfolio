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
      // /admin/config.yml. The config therefore lives at public/config.yml, which is the file the
      // editor actually reads; this rewrite keeps /admin/config.yml working for anything that
      // asks for it by path.
      { source: '/admin/config.yml', destination: '/config.yml' },
    ];
  },
};

export default nextConfig;
