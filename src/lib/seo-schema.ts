import { SITE_AUTHOR, SITE_LOCALE, SITE_NAME, SITE_URL, toAbsoluteUrl } from '@/config/site-seo';

const PERSON_ID = `${SITE_URL}/#person`;
const WEBSITE_ID = `${SITE_URL}/#website`;

/**
 * Schema @graph principal de la Home: WebSite, Person y ProfilePage.
 */
export function buildHomeSchemas(canonicalUrl: string, imageUrl: string) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': WEBSITE_ID,
        url: SITE_URL,
        name: SITE_NAME,
        inLanguage: SITE_LOCALE,
        publisher: { '@id': PERSON_ID },
      },
      {
        '@type': 'Person',
        '@id': PERSON_ID,
        name: SITE_AUTHOR.name,
        alternateName: SITE_AUTHOR.alternateName,
        jobTitle: SITE_AUTHOR.jobTitle,
        email: `mailto:${SITE_AUTHOR.email}`,
        url: SITE_URL,
        image: imageUrl,
        worksFor: {
          '@type': 'Organization',
          name: SITE_AUTHOR.worksFor,
        },
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Ciudad de México',
          addressCountry: 'MX',
        },
        knowsAbout: [
          'Frontend Tech Lead',
          'React, Next.js & Astro',
          'TypeScript & JavaScript ES6+',
          'Node.js, PHP & Laravel',
          'WordPress Empresarial & WooCommerce',
          'MySQL & Firebase',
          'Core Web Vitals & SEO Técnico',
          'CRO, A/B Testing, GA4, GTM & Adobe Target',
          'WebGL, Three.js & GSAP',
          'Google Cloud Platform (GCP) & Oracle Cloud (OCI)',
          'Linux, CloudPanel, Proxmox & Docker',
          'Cloudflare Zero Trust, n8n & CI/CD',
          'Accesibilidad Web & PWA',
        ],
        sameAs: [...SITE_AUTHOR.sameAs],
      },
      {
        '@type': 'ProfilePage',
        '@id': `${canonicalUrl}#profile`,
        url: canonicalUrl,
        name: `${SITE_NAME} — ${SITE_AUTHOR.jobTitle}`,
        inLanguage: SITE_LOCALE,
        isPartOf: { '@id': WEBSITE_ID },
        mainEntity: { '@id': PERSON_ID },
      },
    ],
  };
}

/**
 * Schema BreadcrumbList para navegación jerárquica de archivos y detalles.
 */
export function buildBreadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: toAbsoluteUrl(item.path),
    })),
  };
}

/**
 * Schema CollectionPage + ItemList para listados de /work, /writing y /lab.
 */
export function buildCollectionSchema(opts: {
  title: string;
  description: string;
  url: string;
  items: { name: string; path: string }[];
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: opts.title,
    description: opts.description,
    url: opts.url,
    inLanguage: SITE_LOCALE,
    isPartOf: { '@id': WEBSITE_ID },
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: opts.items.map((item, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: item.name,
        url: toAbsoluteUrl(item.path),
      })),
    },
  };
}

/**
 * Schema BlogPosting para artículos de la Bitácora.
 */
export function buildArticleSchema(opts: {
  title: string;
  description: string;
  url: string;
  imageUrl: string;
  datePublished?: string;
  category: string;
  tags: string[];
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: opts.title,
    description: opts.description,
    url: opts.url,
    mainEntityOfPage: opts.url,
    image: [opts.imageUrl],
    ...(opts.datePublished ? { datePublished: opts.datePublished } : {}),
    articleSection: opts.category,
    keywords: opts.tags.join(', '),
    inLanguage: SITE_LOCALE,
    author: { '@id': PERSON_ID, '@type': 'Person', name: SITE_AUTHOR.name, url: SITE_URL },
    publisher: { '@id': PERSON_ID, '@type': 'Person', name: SITE_AUTHOR.name, url: SITE_URL },
  };
}

/**
 * Schema CreativeWork para casos de estudio en /work/[slug].
 */
export function buildCaseStudySchema(opts: {
  title: string;
  description: string;
  url: string;
  imageUrl: string;
  client: string;
  category: string;
  dateCreated?: string;
  stack: string[];
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: opts.title,
    description: opts.description,
    url: opts.url,
    image: [opts.imageUrl],
    ...(opts.dateCreated ? { dateCreated: opts.dateCreated } : {}),
    genre: opts.category,
    keywords: opts.stack.join(', '),
    inLanguage: SITE_LOCALE,
    creator: { '@id': PERSON_ID, '@type': 'Person', name: SITE_AUTHOR.name, url: SITE_URL },
    sourceOrganization: { '@type': 'Organization', name: opts.client },
  };
}

/**
 * Schema SoftwareSourceCode para prototipos técnicos en /lab/[slug].
 */
export function buildLabSchema(opts: {
  title: string;
  description: string;
  url: string;
  imageUrl: string;
  category: string;
  dateCreated?: string;
  stack: string[];
  codeRepository?: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareSourceCode',
    name: opts.title,
    description: opts.description,
    url: opts.url,
    image: [opts.imageUrl],
    ...(opts.dateCreated ? { dateCreated: opts.dateCreated } : {}),
    ...(opts.codeRepository ? { codeRepository: opts.codeRepository } : {}),
    applicationCategory: opts.category,
    programmingLanguage: opts.stack,
    inLanguage: SITE_LOCALE,
    author: { '@id': PERSON_ID, '@type': 'Person', name: SITE_AUTHOR.name, url: SITE_URL },
  };
}
