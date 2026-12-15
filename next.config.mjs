import { createMDX } from 'fumadocs-mdx/next';

const withMDX = createMDX();

/** @type {import('next').NextConfig} */
const config = {
  reactStrictMode: true,
  async redirects() {
    return [
      { source: '/docs/vision', destination: '/docs', permanent: true },
      { source: '/docs/onboarding', destination: '/docs/quick-start', permanent: true },
      { source: '/docs/docker', destination: '/docs/deploy/docker', permanent: true },
      { source: '/docs/getting-started', destination: '/docs/quick-start', permanent: true },
      { source: '/docs/getting-started/vision', destination: '/docs', permanent: true },
      { source: '/docs/getting-started/onboarding', destination: '/docs/quick-start', permanent: true },
      { source: '/docs/getting-started/docker', destination: '/docs/deploy/docker', permanent: true },
      { source: '/docs/guides/sdk', destination: '/docs/build/sdk', permanent: true },
      { source: '/docs/guides/jwt-authentication', destination: '/docs/build/authentication', permanent: true },
      { source: '/docs/guides/testing', destination: '/docs/build/contributing', permanent: true },
      { source: '/docs/integrations', destination: '/docs/guides/wordpress', permanent: true },
      { source: '/docs/integrations/wordpress', destination: '/docs/guides/wordpress', permanent: true },
      { source: '/docs/architecture/lawallet-web', destination: '/docs/architecture', permanent: true },
      { source: '/docs/architecture/nwc-proxy', destination: '/docs/guides/remote-wallets', permanent: true },
      { source: '/docs/opensats', destination: '/docs/roadmap', permanent: true },
      { source: '/docs/reports', destination: '/docs/roadmap', permanent: true },
      { source: '/docs/reports/:slug*', destination: '/docs/roadmap', permanent: true },
    ];
  },
};

export default withMDX(config);
