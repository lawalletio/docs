import { source } from '@/lib/source';
import { DocsBody, DocsDescription, DocsPage, DocsTitle } from 'fumadocs-ui/page';
import { notFound } from 'next/navigation';
import { getMDXComponents } from '@/mdx-components';
import type { Metadata } from 'next';

// One tone per page, picked from the subject: onchain is orange, dollars teal, banks grey, the rest Lightning blue.
const TONES: Record<string, string> = {
  'wallet/onchain': 'btc',
  'wallet/usdt': 'usdt',
  'wallet/cash-out': 'bank',
};

function toneOf(slug: string[] = []) {
  return TONES[slug.slice(0, 2).join('/')] ?? 'ln';
}

export default async function Page(props: { params: Promise<{ slug?: string[] }> }) {
  const params = await props.params;
  const page = source.getPage(params.slug);
  if (!page) notFound();

  const MDX = page.data.body;

  return (
    <div data-tone={toneOf(params.slug)} className="contents">
      <DocsPage toc={page.data.toc} tableOfContent={{ style: 'clerk' }}>
        <DocsTitle>{page.data.title}</DocsTitle>
        <DocsDescription>{page.data.description}</DocsDescription>
        <DocsBody>
          <MDX components={getMDXComponents()} />
        </DocsBody>
      </DocsPage>
    </div>
  );
}

export async function generateStaticParams() {
  return source.generateParams();
}

export async function generateMetadata(props: { params: Promise<{ slug?: string[] }> }): Promise<Metadata> {
  const params = await props.params;
  const page = source.getPage(params.slug);
  if (!page) notFound();

  return {
    title: page.data.title,
    description: page.data.description,
  };
}
