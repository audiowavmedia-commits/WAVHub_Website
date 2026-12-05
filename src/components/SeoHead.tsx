import { Helmet } from '@dr.pogodin/react-helmet';
import { business, organizationNode, websiteNode, ORG_ID, WEBSITE_ID } from '@/lib/site-facts';
import { canonicalUrl, getPageSeo, type Faq, type PageSeo } from '@/lib/page-seo';

interface Crumb {
  name: string;
  path: string;
}

interface SeoHeadProps {
  path: string;
  /** Overrides for pages not in the registry (blog posts) or page-specific values. */
  page?: Partial<PageSeo> & { datePublished?: string };
  /** Overrides the registry FAQs (e.g. a page that renders its own FAQ list). */
  faqs?: Faq[];
  /** Breadcrumb trail between Home and this page. */
  parents?: Crumb[];
  /** Extra schema.org nodes built by the page itself. */
  extraNodes?: Record<string, unknown>[];
  /** Absolute URL of a page-specific share image. */
  image?: string;
}

/**
 * The one place a page's <head> SEO is produced: title, description, a single
 * canonical, robots, social cards and one connected JSON-LD graph (business,
 * website, page, breadcrumb, FAQ).
 */
export default function SeoHead({ path, page: overrides, faqs, parents = [], extraNodes = [], image }: SeoHeadProps) {
  const base = getPageSeo(path);
  const page = { ...base, ...overrides } as PageSeo & { datePublished?: string };
  const url = canonicalUrl(path);
  const pageId = `${url}#webpage`;
  const allFaqs = faqs ?? page.faqs ?? [];
  const ogImage = image ?? business.image;
  const isHome = path === '/';

  const graph: Record<string, unknown>[] = [
    organizationNode(),
    websiteNode(),
    {
      '@type': page.pageType ?? 'WebPage',
      '@id': pageId,
      url,
      name: page.title,
      description: page.description,
      inLanguage: 'en',
      isPartOf: { '@id': WEBSITE_ID },
      about: { '@id': ORG_ID },
      publisher: { '@id': ORG_ID },
      ...(page.datePublished ? { datePublished: page.datePublished } : {}),
      dateModified: page.dateModified,
      primaryImageOfPage: { '@type': 'ImageObject', url: ogImage },
      ...(isHome ? {} : { breadcrumb: { '@id': `${url}#breadcrumb` } }),
    },
  ];

  if (!isHome) {
    const trail: Crumb[] = [{ name: 'Home', path: '/' }, ...parents, { name: page.name, path }];
    graph.push({
      '@type': 'BreadcrumbList',
      '@id': `${url}#breadcrumb`,
      itemListElement: trail.map((c, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: c.name,
        item: canonicalUrl(c.path),
      })),
    });
  }

  if (allFaqs.length > 0) {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${url}#faq`,
      isPartOf: { '@id': pageId },
      mainEntity: allFaqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    });
  }

  graph.push(...extraNodes);

  const json = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');

  return (
    <Helmet>
      <title>{page.title}</title>
      <meta name="description" content={page.description} />
      <link rel="canonical" href={url} />
      <meta
        name="robots"
        content={page.indexable ? 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1' : 'noindex, follow'}
      />
      <meta property="og:site_name" content={business.name} />
      <meta property="og:locale" content="en_PH" />
      <meta property="og:type" content={page.ogType ?? 'website'} />
      <meta property="og:title" content={page.title} />
      <meta property="og:description" content={page.description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={ogImage} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={page.title} />
      <meta name="twitter:description" content={page.description} />
      <meta name="twitter:image" content={ogImage} />
      <script type="application/ld+json">{json}</script>
    </Helmet>
  );
}
