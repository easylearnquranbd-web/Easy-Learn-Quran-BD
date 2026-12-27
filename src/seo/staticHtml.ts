import {
  ACADEMY_ALT_NAME_EN,
  ACADEMY_EMAIL,
  ACADEMY_FACEBOOK,
  ACADEMY_FOUNDED,
  ACADEMY_FOUNDER_BN,
  ACADEMY_FOUNDER_EN,
  ACADEMY_INSTAGRAM,
  ACADEMY_NAME_AR,
  ACADEMY_NAME_BN,
  ACADEMY_NAME_EN,
  ACADEMY_WHATSAPP_DISPLAY,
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
      alternateName: [ACADEMY_ALT_NAME_EN, ACADEMY_NAME_BN, ACADEMY_NAME_AR],
      url: homeUrl,
      logo: logoUrl,
      image: ogBannerUrl,
      description:
        'International online Quran learning academy based in Bangladesh with local presence in Kishoreganj, serving students worldwide with 1-to-1 live classes since 2020.',
      foundingDate: ACADEMY_FOUNDED,
      founder: {
        '@type': 'Person',
        name: ACADEMY_FOUNDER_EN,
        alternateName: ACADEMY_FOUNDER_BN,
        jobTitle: 'Founder & Director',
      },
      email: ACADEMY_EMAIL,
      telephone: ACADEMY_WHATSAPP_DISPLAY,
      areaServed: 'Worldwide',
      location: {
        '@type': 'Place',
        name: 'Bangladesh',
      },
      contactPoint: [
        {
          '@type': 'ContactPoint',
          telephone: ACADEMY_WHATSAPP_DISPLAY,
          email: ACADEMY_EMAIL,
          contactType: 'customer support',
          areaServed: 'Worldwide',
          availableLanguage: ['Bengali', 'English', 'Arabic'],
        },
      ],
      sameAs: [ACADEMY_FACEBOOK, ACADEMY_INSTAGRAM],
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_ORIGIN}/#website`,
      name: ACADEMY_NAME_EN,
      alternateName: [ACADEMY_ALT_NAME_EN, ACADEMY_NAME_BN, ACADEMY_NAME_AR],
      url: homeUrl,
      inLanguage: ['bn', 'en', 'ar'],
      publisher: { '@id': `${SITE_ORIGIN}/#organization` },
    },
  ];

  if (route.key !== 'home') {
    const webpageNode: Record<string, unknown> = {
      '@type': route.kind === 'blog-article' ? 'WebPage' : route.schemaType,
      '@id': `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: route.titleBn,
      description: route.descriptionBn,
      isPartOf: { '@id': `${SITE_ORIGIN}/#website` },
      about: { '@id': `${SITE_ORIGIN}/#organization` },
      inLanguage: 'bn',
    };
    if (route.kind === 'blog-article') {
      webpageNode.mainEntity = { '@id': `${canonicalUrl}#article` };
    }
    graph.push(webpageNode);

    const items: Record<string, unknown>[] = [
      { '@type': 'ListItem', position: 1, name: 'Home', item: homeUrl },
    ];
    if (route.parentPath && route.parentEn) {
      items.push({
        '@type': 'ListItem',
        position: 2,
        name: route.parentEn,
        item: `${SITE_ORIGIN}${route.parentPath}`,
      });
    }
    items.push({
      '@type': 'ListItem',
      position: items.length + 1,
      name: route.breadcrumbEn,
      item: canonicalUrl,
    });
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: items,
    });
  }

  if (route.key === 'home' || route.key === 'courses') {
    const summaryCourseUrls = [
      `${SITE_ORIGIN}/courses/noorani-qaida/`,
      `${SITE_ORIGIN}/courses/quran-with-tajweed/`,
      `${SITE_ORIGIN}/courses/hifz-ul-quran/`,
      `${SITE_ORIGIN}/courses/women-quran-masail/`,
      `${SITE_ORIGIN}/courses/children-noorani-kalima-dua/`,
    ];
    graph.push({
      '@type': 'ItemList',
      itemListElement: summaryCourseUrls.map((url, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        url,
      })),
    });
  }

  if (route.kind === 'course-detail') {
    const isNewLocalizedCourse =
      route.slug === 'women-quran-masail' || route.slug === 'children-noorani-kalima-dua';
    graph.push({
      '@type': 'Course',
      name: isNewLocalizedCourse ? route.breadcrumbBn : route.breadcrumbEn,
      description: isNewLocalizedCourse ? route.descriptionBn : route.descriptionEn,
      url: canonicalUrl,
      ...(isNewLocalizedCourse ? { inLanguage: 'bn' } : {}),
      provider: { '@id': `${SITE_ORIGIN}/#organization` },
      hasCourseInstance: {
        '@type': 'CourseInstance',
        courseMode: 'online',
      },
    });
  }

  if (route.kind === 'blog-article') {
    graph.push({
      '@type': 'BlogPosting',
      '@id': `${canonicalUrl}#article`,
      headline: route.titleBn,
      description: route.descriptionBn,
      url: canonicalUrl,
      mainEntityOfPage: { '@id': `${canonicalUrl}#webpage` },
      inLanguage: 'bn',
      author: { '@id': `${SITE_ORIGIN}/#organization` },
      publisher: { '@id': `${SITE_ORIGIN}/#organization` },
      image: ogBannerUrl,
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}

function buildNoscriptBlock(route: PublicRouteDef): string {
  const navLinks = PUBLIC_ROUTES.map(
    (r) =>
      `<li><a href="${escapeHtml(r.path)}">${escapeHtml(r.breadcrumbBn)} (${escapeHtml(
        r.breadcrumbEn
      )})</a></li>`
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

export function injectRouteSeoHtml(
  templateHtml: string,
  route: PublicRouteDef,
  bodyHtml?: string
): string {
  const canonicalUrl = getCanonicalUrl(route);
  const titleEsc = escapeHtml(route.titleBn);
  const descEsc = escapeHtml(route.descriptionBn);
  const urlEsc = escapeHtml(canonicalUrl);
  const jsonLdStr = safeJsonForScript(buildRouteJsonLd(route));

  let html = templateHtml;
  html = html.replace(/<title>[\s\S]*?<\/title>/, () => `<title>${titleEsc}</title>`);
  html = html.replace(
    /<meta\s+name="description"\s+content="[\s\S]*?"\s*\/>/,
    () => `<meta name="description" content="${descEsc}" />`
  );
  html = html.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/,
    () => `<link rel="canonical" href="${urlEsc}" />`
  );
  html = html.replace(
    /<meta\s+property="og:type"\s+content="[^"]*"\s*\/>/,
    () =>
      `<meta property="og:type" content="${route.kind === 'blog-article' ? 'article' : 'website'}" />`
  );
  html = html.replace(
    /<meta\s+property="og:site_name"\s+content="[\s\S]*?"\s*\/>/,
    () => `<meta property="og:site_name" content="${escapeHtml(ACADEMY_NAME_EN)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/>/,
    () => `<meta property="og:url" content="${urlEsc}" />`
  );
  html = html.replace(
    /<meta\s+property="og:title"\s+content="[\s\S]*?"\s*\/>/,
    () => `<meta property="og:title" content="${titleEsc}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[\s\S]*?"\s*\/>/,
    () => `<meta property="og:description" content="${descEsc}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:url"\s+content="[^"]*"\s*\/>/,
    () => `<meta name="twitter:url" content="${urlEsc}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:title"\s+content="[\s\S]*?"\s*\/>/,
    () => `<meta name="twitter:title" content="${titleEsc}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"\s+content="[\s\S]*?"\s*\/>/,
    () => `<meta name="twitter:description" content="${descEsc}" />`
  );
  html = html.replace(
    /<script\s+type="application\/ld\+json"\s+id="academy-jsonld">[\s\S]*?<\/script>/,
    () => `<script type="application/ld+json" id="academy-jsonld">\n${jsonLdStr}\n    </script>`
  );
  if (route.kind !== 'home') {
    html = html.replace(
      /\s*<link\s+rel="preload"\s+as="image"\s+type="image\/webp"[^>]*hero-mosque[^>]*\/>/,
      ''
    );
  }
  if (typeof bodyHtml === 'string') {
    html = html.replace(
      /<div\s+id="root">[\s\S]*?<\/div>/,
      () => `<div id="root">${bodyHtml}</div>`
    );
  }
  html = html.replace(/<noscript>\s*<main>[\s\S]*?<\/main>\s*<\/noscript>/, () =>
    buildNoscriptBlock(route)
  );
  return html;
}

export function build404Html(templateHtml: string): string {
  const navLinks = PUBLIC_ROUTES.filter((r) => r.kind === 'home' || r.kind === 'section')
    .map(
      (r) =>
        `<li><a href="${escapeHtml(r.path)}">${escapeHtml(r.breadcrumbBn)} — ${escapeHtml(
          r.breadcrumbEn
        )}</a></li>`
    )
    .join('\n          ');

  let html = templateHtml;
  html = html.replace(
    /<title>[\s\S]*?<\/title>/,
    `<title>404 — Page Not Found | ${escapeHtml(ACADEMY_NAME_EN)}</title>`
  );
  html = html.replace(
    /<meta\s+name="description"\s+content="[\s\S]*?"\s*\/>/,
    `<meta name="description" content="The requested page could not be found on ${escapeHtml(
      ACADEMY_NAME_EN
    )}." />`
  );
  html = html.replace(
    /<meta\s+name="robots"\s+content="[^"]*"\s*\/>/,
    `<meta name="robots" content="noindex, nofollow" />`
  );
  html = html.replace(/\s*<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/, '');
  html = html.replace(/\s*<meta\s+property="og:url"\s+content="[^"]*"\s*\/>/, '');
  html = html.replace(/\s*<meta\s+name="twitter:url"\s+content="[^"]*"\s*\/>/, '');
  html = html.replace(
    /<script\s+type="application\/ld\+json"\s+id="academy-jsonld">[\s\S]*?<\/script>/,
    ''
  );
  html = html.replace(
    /\s*<link\s+rel="preload"\s+as="image"\s+type="image\/webp"[^>]*hero-mosque[^>]*\/>/,
    ''
  );
  html = html.replace(
    /<noscript>\s*<main>[\s\S]*?<\/main>\s*<\/noscript>/,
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
