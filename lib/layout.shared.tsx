import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: (
        // eslint-disable-next-line @next/next/no-img-element
        <img src="/logos/lawallet.svg" alt="LaWallet" width={110} height={20} className="h-5 w-auto" />
      ),
      url: '/',
    },
    themeSwitch: { enabled: false },
    githubUrl: 'https://github.com/lawalletio',
    links: [
      { text: 'Docs', url: '/docs', active: 'nested-url' },
      { text: 'Deploy', url: '/docs/deploy', active: 'nested-url' },
      { text: 'API', url: '/docs/api-reference', active: 'nested-url' },
      { text: 'lawallet.io', url: 'https://lawallet.io', external: true },
    ],
  };
}
