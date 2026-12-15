import Link from 'next/link';
import type { ReactNode } from 'react';
import { ArrowRight, ArrowUpRight, BookOpen, Code2, Nfc, Server, Smartphone, Terminal } from 'lucide-react';

const LAYERS = [
  {
    tone: 'btc',
    label: 'Save · onchain',
    title: 'Private onchain.',
    text: 'Silent payments: a fresh output for every payment, from one reusable name.',
    std: 'BIP-352 · BIP-353 · Payjoin',
    href: '/docs/wallet/onchain',
  },
  {
    tone: 'ln',
    label: 'Spend · Lightning',
    title: 'Sats in a second.',
    text: 'A Lightning address on your own domain that any wallet can pay.',
    std: 'LUD-16 · NIP-47 · NIP-57',
    href: '/docs/wallet/lightning',
  },
  {
    tone: 'usdt',
    label: 'Bridge · USDT',
    title: 'Dollars, same name.',
    text: 'Self-custody USDT on Polygon and Tron, and cash out to pesos.',
    std: 'Polygon · Tron',
    href: '/docs/wallet/usdt',
  },
] as const;

const PATHS: { icon: ReactNode; label: string; title: string; text: string; href: string }[] = [
  {
    icon: <Server />,
    label: 'Run',
    title: 'Deploy a server',
    text: 'Umbrel, Start9, Docker or Vercel. Addresses on your domain in minutes.',
    href: '/docs/deploy',
  },
  {
    icon: <Smartphone />,
    label: 'Use',
    title: 'Get the wallet',
    text: 'The Android app: onchain, Lightning and USDT in one place.',
    href: '/docs/wallet',
  },
  {
    icon: <Code2 />,
    label: 'Build',
    title: 'Build on it',
    text: 'REST API, TypeScript SDK and React hooks, all over open standards.',
    href: '/docs/build',
  },
];

const DEPLOY = [
  { logo: '/logos/umbrel.svg', name: 'Umbrel', href: '/docs/deploy/umbrel' },
  { logo: '/logos/start9.svg', name: 'Start9', href: '/docs/deploy/start9' },
  { logo: '/logos/docker.svg', name: 'Docker', href: '/docs/deploy/docker' },
  { logo: '/logos/vercel.svg', name: 'Vercel', href: '/docs/deploy/vercel' },
];

const POPULAR: { icon: ReactNode; title: string; href: string }[] = [
  { icon: <Terminal />, title: 'API reference', href: '/docs/api-reference' },
  { icon: <Nfc />, title: 'Bolt cards', href: '/docs/guides/bolt-cards' },
  { icon: <BookOpen />, title: 'Standards', href: '/docs/standards' },
];

export default function HomePage() {
  return (
    <main className="relative flex flex-1 flex-col overflow-hidden">
      <div aria-hidden className="lw-dome pointer-events-none absolute inset-x-0 top-0 -z-10 h-[720px]" />
      <div aria-hidden className="lw-grid pointer-events-none absolute inset-x-0 top-0 -z-10 h-[720px]" />

      {/* Hero */}
      <section className="mx-auto flex w-full max-w-3xl flex-col items-center px-5 pb-16 pt-20 text-center sm:pt-28">
        <p className="lw-label mb-6">Docs</p>
        <h1 className="text-[44px] font-extrabold leading-[0.95] tracking-[-0.04em] sm:text-7xl">
          Run it.
          <br />
          <span className="text-white/60">Build on it.</span>
        </h1>
        <p className="mt-6 max-w-[34rem] text-lg leading-relaxed text-white/60">
          LaWallet gives your people a Lightning address on your own domain, and a wallet for onchain, Lightning and
          USDT. Open source, on a server you run.
        </p>
        <div className="mt-9 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <Link href="/docs/quick-start" className="lw-btn lw-btn-lg lw-btn-primary">
            Quick start <ArrowRight className="size-4" />
          </Link>
          <Link href="/docs" className="lw-btn lw-btn-lg lw-btn-glass">
            Read the docs
          </Link>
        </div>
      </section>

      {/* Three paths */}
      <section className="mx-auto w-full max-w-6xl px-5 pb-20">
        <div className="grid gap-4 md:grid-cols-3">
          {PATHS.map((p) => (
            <Link key={p.href} href={p.href} className="lw-card group flex flex-col p-6">
              <span className="mb-5 grid size-11 place-items-center rounded-full bg-white/[0.06] text-[var(--lw-tone-light)] shadow-[inset_0_0_0_1px_var(--lw-color-rim)] [&_svg]:size-5">
                {p.icon}
              </span>
              <span className="lw-label mb-2">{p.label}</span>
              <h2 className="text-xl font-bold tracking-tight">{p.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-white/60">{p.text}</p>
              <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-[var(--lw-tone-light)]">
                Start <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* One address, three layers */}
      <section className="mx-auto w-full max-w-6xl px-5 pb-20">
        <div className="mb-8 max-w-2xl">
          <p className="lw-label mb-3">One address</p>
          <h2 className="text-3xl font-extrabold tracking-[-0.03em] sm:text-[44px] sm:leading-[1.05]">
            One address. <span className="text-white/60">Three layers.</span>
          </h2>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {LAYERS.map((l) => (
            <Link key={l.tone} href={l.href} data-tone={l.tone} className="lw-card group relative overflow-hidden p-6">
              <div aria-hidden className="lw-dome pointer-events-none absolute inset-0 opacity-60" />
              <div className="relative">
                <span className="lw-label">{l.label}</span>
                <h3 className="mt-4 text-2xl font-extrabold tracking-[-0.03em]">{l.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/60">{l.text}</p>
                <p className="mt-6 font-mono text-xs text-white/50">{l.std}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Deploy */}
      <section className="mx-auto w-full max-w-6xl px-5 pb-20">
        <div className="lw-card grid gap-8 p-6 sm:p-10 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          <div>
            <p className="lw-label mb-3">Deploy</p>
            <h2 className="text-3xl font-extrabold tracking-[-0.03em] sm:text-4xl">
              Your server. <span className="text-white/60">Your domain.</span>
            </h2>
            <p className="mt-4 max-w-md text-white/60">
              Install it from your node&apos;s app store, run the Docker image, or deploy the webapp to Vercel.
            </p>
            <Link href="/docs/deploy" className="lw-btn lw-btn-glass mt-6">
              Compare options <ArrowRight className="size-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {DEPLOY.map((d) => (
              <Link
                key={d.name}
                href={d.href}
                className="flex items-center gap-3 rounded-2xl bg-white/[0.04] p-4 shadow-[inset_0_0_0_1px_var(--lw-color-rim)] transition-colors hover:bg-white/[0.08]"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={d.logo} alt="" width={28} height={28} className="size-7" />
                <span className="font-semibold">{d.name}</span>
                <ArrowUpRight className="ml-auto size-4 text-white/50" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Popular */}
      <section className="mx-auto w-full max-w-6xl px-5 pb-24">
        <p className="lw-label mb-4">Popular</p>
        <div className="flex flex-wrap gap-3">
          {POPULAR.map((p) => (
            <Link
              key={p.href}
              href={p.href}
              className="inline-flex h-11 items-center gap-2 rounded-full bg-white/[0.05] px-5 text-sm font-medium text-white/80 shadow-[inset_0_0_0_1px_var(--lw-color-rim)] transition-colors hover:bg-white/[0.09] hover:text-white [&_svg]:size-4"
            >
              {p.icon}
              {p.title}
            </Link>
          ))}
        </div>
      </section>

      <footer className="border-t border-white/[0.07] px-5 py-8 text-sm text-white/50">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <span>LaWallet is open source, MIT licensed.</span>
          <div className="flex gap-5">
            <a href="https://lawallet.io" className="hover:text-white">lawallet.io</a>
            <a href="https://github.com/lawalletio" className="hover:text-white">GitHub</a>
            <a href="https://lawalletio.github.io/branding/" className="hover:text-white">Brand kit</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
