/** @type {import('next').NextConfig} */
const nextConfig = {
  // One host only: www goes to the bare domain so Google sees a single version of the page.
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.orlando-roofrepair.com" }],
        destination: "https://orlando-roofrepair.com/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
