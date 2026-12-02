import { createMDX } from 'fumadocs-mdx/next';

const withMDX = createMDX();

/** @type {import('next').NextConfig} */
const config = {
  reactStrictMode: true,
  // PostHog capture endpoints end in a slash; a redirect would drop pageleave beacons.
  skipTrailingSlashRedirect: true,
  // First-party PostHog transport, same path as the landing page: survives content blockers.
  async rewrites() {
    return [
      { source: '/tapestry/static/:path*', destination: 'https://us-assets.i.posthog.com/static/:path*' },
      { source: '/tapestry/array/:path*', destination: 'https://us-assets.i.posthog.com/array/:path*' },
      { source: '/tapestry/:path*', destination: 'https://us.i.posthog.com/:path*' },
    ];
  },
};

export default withMDX(config);
