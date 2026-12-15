<p align="center">
  <img src="public/logos/lawallet.svg" alt="LaWallet" width="240">
</p>

# LaWallet docs

The documentation site for [LaWallet](https://lawallet.io): how to run a server, use the wallet and build on it. Live at [docs.lawallet.io](https://docs.lawallet.io).

Built with [Fumadocs](https://fumadocs.dev) on Next.js, styled with the [LaWallet brand kit](https://github.com/lawalletio/branding) (`@lawallet/branding`).

## Run it

```bash
bun install
bun run dev
```

Open http://localhost:3000.

```bash
bun run build
```

## Structure

```
app/                 Next.js routes: home page, docs layout, search API
  global.css         Brand tokens on Fumadocs: night canvas, Geist, one tone per page
content/docs/        Pages, in MDX. Each folder's meta.json sets the sidebar order
  quick-start.mdx
  deploy/            Umbrel, Start9, Docker, Vercel, from source, domain, environment
  wallet/            The Android wallet: Lightning, onchain, USDT, cash out, NFC
  guides/            Running a community: admin, addresses, wallets, cards, links
  build/             SDK, authentication, contributing
  api-reference/     REST routes
  standards/         One page per protocol, with a support table
  architecture/      How a server is put together
  roadmap/ reports/ changelogs/   The grant and release history
components/flow.tsx  The one-line sequence diagram used in standards pages
public/logos/        The logo (from the brand kit) and deploy target logos
```

## Writing

- Sentence case, short sentences. Two short beats for headlines.
- Write LaWallet, Lightning, onchain, sats, Nostr, Lightning address, open source.
- Never promise returns or price. Don't call onchain "instant" or fees "free".
- Use demo data only: `ana@lawallet.io`, `wallet.example.com`, 21,000 sats.
- Every claim about the product must match the source repos. Commands must be copyable as they are.

Pages can use `<Steps>`, `<Tabs>`, `<Cards>`, `<Callout>` and `<Flow>`. A page's tone comes from its path: `wallet/onchain` is orange, `wallet/usdt` teal, `wallet/cash-out` grey, everything else Lightning blue (see `app/docs/[[...slug]]/page.tsx`).

## License

MIT for the code and text. The LaWallet name and logo are covered by the brand kit's [trademark policy](https://github.com/lawalletio/branding/blob/main/TRADEMARKS.md).
