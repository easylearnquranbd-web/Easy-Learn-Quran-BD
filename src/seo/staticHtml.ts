import {
  ACADEMY_NAME_BN,
  ACADEMY_NAME_EN,
  getCanonicalUrl,
  PUBLIC_ROUTES,
  SITE_ORIGIN,
  type PublicRouteDef,
} from './routes';

function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function safeJsonForScript(obj: unknown): string {
  return JSON.stringify(obj, null, 2).replace(/</g, '\\u003c');
}

export function buildSitemapXml(lastmod: string): string {
  const urlEntries = PUBLIC_ROUTES.map(
    (route) => `  <url>
    <loc>${escapeHtml(getCanonicalUrl(route))}</loc>
    <lastmod>${escapeHtml(lastmod)}</lastmod>
    <changefreq>${route.changefreq}</changefreq>
    <priority>${route.priority}</priority>
  </url>`
  ).join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlEntries}
</urlset>
`;
}

export function buildRouteJsonLd(route: PublicRouteDef): Record<string, unknown> {
  const canonicalUrl = getCanonicalUrl(route);
  const homeUrl = `${SITE_ORIGIN}/`;
  const logoUrl = `${SITE_ORIGIN}/assets/aistudio/Easy_Learn_Quran_BD_logo__1__d2c8d0c5.png`;
  const ogBannerUrl = `${SITE_ORIGIN}/assets/og-banner.jpg`;

  const graph: Record<string, unknown>[] = [
    {
      '@type': 'EducationalOrganization',
      '@id': `${SITE_ORIGIN}/#organization`,
      name: ACADEMY_NAME_EN,
      alternateName: ACADEMY_NAME_BN,
      url: homeUrl,
      logo: logoUrl,
      image: ogBannerUrl,
      description: PUBLIC_ROUTES[0].descriptionBn,
      foundingDate: '2020',
      founder: {
        '@type': 'Person',
        name: 'S. M. Nazmul Hasan',
        alternateName: 'এস. এম. নাজমুল হাসান',
        jobTitle: 'Founder & Director',
      },
      email: 'easylearnquranbd@gmail.com',
      telephone: '+8801518-494454',
      areaServed: 'Worldwide',
      availableLanguage: ['Bengali', 'English', 'Arabic'],
      contactPoint: [
        {
          '@type': 'ContactPoint',
          telephone: '+8801518-494454',
          email: 'easylearnquranbd@gmail.com',
          contactType: 'customer support',
          areaServed: 'Worldwide',
          availableLanguage: ['Bengali', 'English', 'Arabic'],
        },
      ],
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Dhaka',
        addressCountry: 'BD',
      },
      sameAs: [
        'https://www.facebook.com/Easylearnquranbd',
        'https://www.instagram.com/easylearnquranbd',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_ORIGIN}/#website`,
      name: `${ACADEMY_NAME_EN} | ${ACADEMY_NAME_BN}`,
      url: homeUrl,
      inLanguage: ['bn', 'en', 'ar'],
      publisher: { '@id': `${SITE_ORIGIN}/#organization` },
    },
  ];

  if (route.key !== 'home') {
    graph.push({
      '@type': route.schemaType,
      '@id': `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: route.titleBn,
      description: route.descriptionBn,
      isPartOf: { '@id': `${SITE_ORIGIN}/#website` },
      about: { '@id': `${SITE_ORIGIN}/#organization` },
      inLanguage: 'bn',
    });

    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: homeUrl,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: route.breadcrumbEn,
          item: canonicalUrl,
        },
      ],
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}

function buildNoscriptBlock(route: PublicRouteDef): string {
  const navLinks = PUBLIC_ROUTES.map(
    (r) => `<li><a href="${escapeHtml(r.path)}">${escapeHtml(r.breadcrumbBn)} (${escapeHtml(r.breadcrumbEn)})</a></li>`
  ).join('\n          ');
  const highlights = route.noscriptHighlights
    .map((item) => `<li>${escapeHtml(item)}</li>`)
    .join('\n          ');

  return `<noscript>
      <main>
        <h1>${escapeHtml(route.noscriptHeading)}</h1>
        <p>${escapeHtml(route.noscriptSummary)}</p>
        <ul>
          ${highlights}
        </ul>
        <nav aria-label="Primary pages">
          <ul>
            ${navLinks}
          </ul>
        </nav>
      </main>
    </noscript>`;
}

export function injectRouteSeoHtml(templateHtml: string, route: PublicRouteDef): string {
  const canonicalUrl = getCanonicalUrl(route);
  const titleEsc = escapeHtml(route.titleBn);
  const descEsc = escapeHtml(route.descriptionBn);
  const urlEsc = escapeHtml(canonicalUrl);
  const jsonLdStr = safeJsonForScript(buildRouteJsonLd(route));

  let html = templateHtml;
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${titleEsc}</title>`);
  html = html.replace(
    /<meta\s+name="description"\s+content="[\s\S]*?"\s*\/>/,
    `<meta name="description" content="${descEsc}" />`
  );
  html = html.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/,
    `<link rel="canonical" href="${urlEsc}" />`
  );
  html = html.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:url" content="${urlEsc}" />`
  );
  html = html.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:title" content="${titleEsc}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[\s\S]*?"\s*\/>/,
    `<meta property="og:description" content="${descEsc}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:url"\s+content="[^"]*"\s*\/>/,
    `<meta name="twitter:url" content="${urlEsc}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/>/,
    `<meta name="twitter:title" content="${titleEsc}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"\s+content="[\s\S]*?"\s*\/>/,
    `<meta name="twitter:description" content="${descEsc}" />`
  );
  html = html.replace(
    /<script\s+type="application\/ld\+json"\s+id="academy-jsonld">[\s\S]*?<\/script>/,
    `<script type="application/ld+json" id="academy-jsonld">\n${jsonLdStr}\n    </script>`
  );
  html = html.replace(/<noscript>[\s\S]*?<\/noscript>/, buildNoscriptBlock(route));
  return html;
}

export function build404Html(templateHtml: string): string {
  const navLinks = PUBLIC_ROUTES.map(
    (r) => `<li><a href="${escapeHtml(r.path)}">${escapeHtml(r.breadcrumbBn)} — ${escapeHtml(r.breadcrumbEn)}</a></li>`
  ).join('\n          ');

  let html = templateHtml;
  html = html.replace(
    /<title>[\s\S]*?<\/title>/,
    `<title>404 — Page Not Found | ${escapeHtml(ACADEMY_NAME_EN)}</title>`
  );
  html = html.replace(
    /<meta\s+name="description"\s+content="[\s\S]*?"\s*\/>/,
    `<meta name="description" content="The requested page could not be found on ${escapeHtml(ACADEMY_NAME_EN)}." />`
  );
  html = html.replace(
    /<meta\s+name="robots"\s+content="[^"]*"\s*\/>/,
    `<meta name="robots" content="noindex, nofollow" />`
  );
  // Remove canonical and OG URL tags on 404 so invalid paths never claim homepage canonical
  html = html.replace(/\s*<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/, '');
  html = html.replace(/\s*<meta\s+property="og:url"\s+content="[^"]*"\s*\/>/, '');
  html = html.replace(/\s*<meta\s+name="twitter:url"\s+content="[^"]*"\s*\/>/, '');
  html = html.replace(
    /<script\s+type="application\/ld\+json"\s+id="academy-jsonld">[\s\S]*?<\/script>/,
    ''
  );
  html = html.replace(
    /<noscript>[\s\S]*?<\/noscript>/,
    `<noscript>
      <main>
        <h1>404 — পৃষ্ঠাটি পাওয়া যায়নি | Page Not Found</h1>
        <p>${escapeHtml(ACADEMY_NAME_EN)} — আপনি যে ঠিকানাটি খুঁজেছেন তা পাওয়া যায়নি। নিচের লিংকগুলো থেকে আমাদের মূল পাতাগুলোতে ফিরে যান:</p>
        <nav aria-label="Valid public pages">
          <ul>
            ${navLinks}
          </ul>
        </nav>
      </main>
    </noscript>`
  );
  return html;
}
