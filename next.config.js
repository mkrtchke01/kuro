/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Allow optimization/serving of our locally-generated SVG art used in carousels.
  images: {
    dangerouslyAllowSVG: true,
    contentDispositionType: 'attachment',
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
    // Tight, realistic breakpoints keep generated srcset small -> fast loads.
    deviceSizes: [360, 480, 640, 828, 1080, 1280, 1920],
    imageSizes: [120, 240, 360, 480, 640],
  },
};

module.exports = nextConfig;
