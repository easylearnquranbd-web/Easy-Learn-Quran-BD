import React, { useEffect } from 'react';
import {
  ACADEMY_NAME_BN,
  ACADEMY_NAME_EN,
  getCanonicalUrl,
  PUBLIC_ROUTES,
  SITE_ORIGIN,
  type PublicRouteDef,
} from '../seo/routes';
import type {
  Article,
  Course,
  FaqItem,
  FeePackage,
  Language,
  SiteSettings,
  Teacher,
  Testimonial,
} from '../types';

interface SeoHeadProps {
  lang: Language;
  activeRoute: PublicRouteDef | null;
  isNotFound?: boolean;
  isPrivateModalOpen?: boolean;
  siteSettings: SiteSettings;
  courses: Course[];
  teachers?: Teacher[];
  testimonials?: Testimonial[];
  packages?: FeePackage[];
  articles?: Article[];
  faqs: FaqItem[];
}

const IMAGE_ALT: Record<Language, string> = {
  bn: `${ACADEMY_NAME_EN} (${ACADEMY_NAME_BN}) — পবিত্র কুরআন ও ১-টু-১ অনলাইন শিক্ষা পরিবেশ`,
  en: `${ACADEMY_NAME_EN} — Live 1-to-1 Online Quran Academy`,
  ar: `${ACADEMY_NAME_EN} — دروس قرآن مباشرة عبر الإنترنت`,
};

const LOCALE_MAP: Record<Language, string> = {
  bn: 'bn_BD',
  en: 'en_US',
  ar: 'ar_SA',
};

function upsertMetaTag(
  attrName: 'name' | 'property',
  attrValue: string,
  content: string
) {
  let tag = document.head.querySelector<HTMLMetaElement>(
    `meta[${attrName}="${attrValue}"]`
  );
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attrName, attrValue);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function removeMetaTag(attrName: 'name' | 'property', attrValue: string) {
  const tag = document.head.querySelector<HTMLMetaElement>(
    `meta[${attrName}="${attrValue}"]`
  );
  if (tag) tag.remove();
}

function upsertLinkTag(rel: string, href: string) {
  let link = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', rel);
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

function removeLinkTag(rel: string) {
  const link = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (link) link.remove();
}

function safeHttpsUrl(raw: string | undefined, fallback: string): string {
  const val = (raw || '').trim();
  return val.startsWith('https://') ? val : fallback;
}

/**
 * Syncs document title, meta description, robots indexing rules, canonical URL,
 * OpenGraph/Twitter social cards, and Schema.org JSON-LD for every public route
 * of Easy Learn Quran Bangladesh.
 */
export const SeoHead: React.FC<SeoHeadProps> = ({
  lang,
  activeRoute,
  isNotFound = false,
  isPrivateModalOpen = false,
  siteSettings,
  courses,
  teachers = [],
  testimonials = [],
  packages = [],
  articles = [],
  faqs,
}) => {
  useEffect(() => {
    const origin = SITE_ORIGIN;
    const homeUrl = `${origin}/`;
    const logoUrl = `${origin}/assets/aistudio/Easy_Learn_Quran_BD_logo__1__d2c8d0c5.png`;
    const ogBannerUrl = `${origin}/assets/og-banner.jpg`;

    // Private dashboards, login modals, and 404 pages are strictly excluded from indexing
    if (isNotFound || !activeRoute) {
      document.title = `404 — Page Not Found | ${ACADEMY_NAME_EN}`;
      upsertMetaTag(
        'name',
        'description',
        `The requested page could not be found on ${ACADEMY_NAME_EN}.`
      );
      upsertMetaTag('name', 'robots', 'noindex, nofollow');
      removeLinkTag('canonical');
      removeMetaTag('property', 'og:url');
      removeMetaTag('name', 'twitter:url');
      const existingScript = document.getElementById('academy-jsonld');
      if (existingScript) existingScript.remove();
      return;
    }

    const robotsDirective = isPrivateModalOpen
      ? 'noindex, nofollow'
      : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';
    upsertMetaTag('name', 'robots', robotsDirective);

    const route = activeRoute || PUBLIC_ROUTES[0];
    const title =
      lang === 'en'
        ? route.titleEn
        : lang === 'ar'
        ? route.titleAr
        : route.titleBn;
    const description =
      lang === 'en'
        ? route.descriptionEn
        : lang === 'ar'
        ? route.descriptionAr
        : route.descriptionBn;
    const canonicalUrl = getCanonicalUrl(route);
    const imageAlt = IMAGE_ALT[lang] || IMAGE_ALT.bn;

    document.title = title;
    upsertMetaTag('name', 'description', description);
    upsertLinkTag('canonical', canonicalUrl);

    upsertMetaTag('property', 'og:url', canonicalUrl);
    upsertMetaTag('property', 'og:title', title);
    upsertMetaTag('property', 'og:description', description);
    upsertMetaTag('property', 'og:site_name', ACADEMY_NAME_EN);
    upsertMetaTag('property', 'og:locale', LOCALE_MAP[lang] || LOCALE_MAP.bn);
    upsertMetaTag('property', 'og:image', ogBannerUrl);
    upsertMetaTag('property', 'og:image:secure_url', ogBannerUrl);
    upsertMetaTag('property', 'og:image:type', 'image/jpeg');
    upsertMetaTag('property', 'og:image:alt', imageAlt);

    upsertMetaTag('name', 'twitter:url', canonicalUrl);
    upsertMetaTag('name', 'twitter:title', title);
    upsertMetaTag('name', 'twitter:description', description);
    upsertMetaTag('name', 'twitter:image', ogBannerUrl);
    upsertMetaTag('name', 'twitter:image:alt', imageAlt);

    const facebookUrl = safeHttpsUrl(
      siteSettings.facebookUrl,
      'https://www.facebook.com/Easylearnquranbd'
    );
    const instagramUrl = safeHttpsUrl(
      siteSettings.instagramUrl,
      'https://www.instagram.com/easylearnquranbd'
    );
    const founderNameEn =
      (siteSettings.founderNameEn || '').trim() || 'S. M. Nazmul Hasan';
    const founderNameBn =
      (siteSettings.founderNameBn || '').trim() || 'এস. এম. নাজমুল হাসান';
    const founderTitleEn =
      (siteSettings.founderTitleEn || '').trim() || 'Founder & Director';
    const phone = (siteSettings.helplinePhone || '+8801518-494454').trim();
    const email = (
      siteSettings.officialEmail || 'easylearnquranbd@gmail.com'
    ).trim();

    const graph: Record<string, unknown>[] = [
      {
        '@type': 'EducationalOrganization',
        '@id': `${origin}/#organization`,
        name: ACADEMY_NAME_EN,
        alternateName: ACADEMY_NAME_BN,
        url: homeUrl,
        logo: logoUrl,
        image: ogBannerUrl,
        description: PUBLIC_ROUTES[0].descriptionBn,
        foundingDate: '2020',
        founder: {
          '@type': 'Person',
          name: lang === 'bn' ? founderNameBn : founderNameEn,
          alternateName: lang === 'bn' ? founderNameEn : founderNameBn,
          jobTitle: founderTitleEn,
        },
        email,
        telephone: phone,
        contactPoint: [
          {
            '@type': 'ContactPoint',
            telephone: phone,
            email,
            contactType: 'customer support',
            areaServed: 'Worldwide',
            availableLanguage: ['Bengali', 'English', 'Arabic'],
            hoursAvailable: {
              '@type': 'OpeningHoursSpecification',
              dayOfWeek: [
                'Saturday',
                'Sunday',
                'Monday',
                'Tuesday',
                'Wednesday',
                'Thursday',
                'Friday',
              ],
              opens: '00:00',
              closes: '23:59',
            },
          },
        ],
        areaServed: 'Worldwide',
        availableLanguage: ['Bengali', 'English', 'Arabic'],
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Dhaka',
          addressCountry: 'BD',
        },
        sameAs: [facebookUrl, instagramUrl],
      },
      {
        '@type': 'WebSite',
        '@id': `${origin}/#website`,
        name: `${ACADEMY_NAME_EN} | ${ACADEMY_NAME_BN}`,
        url: homeUrl,
        inLanguage: ['bn', 'en', 'ar'],
        publisher: {
          '@id': `${origin}/#organization`,
        },
      },
    ];

    if (route.key !== 'home') {
      graph.push({
        '@type': route.schemaType,
        '@id': `${canonicalUrl}#webpage`,
        url: canonicalUrl,
        name: title,
        description,
        isPartOf: { '@id': `${origin}/#website` },
        about: { '@id': `${origin}/#organization` },
        inLanguage: lang,
      });

      graph.push({
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: lang === 'en' ? 'Home' : 'মূল পাতা',
            item: homeUrl,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: lang === 'en' ? route.breadcrumbEn : route.breadcrumbBn,
            item: canonicalUrl,
          },
        ],
      });
    }

    if ((route.key === 'home' || route.key === 'courses') && courses.length > 0) {
      graph.push({
        '@type': 'ItemList',
        name: lang === 'en' ? 'Online Quran Courses' : 'অনলাইন কুরআন কোর্সসমূহ',
        url: `${origin}/courses`,
        itemListElement: courses.slice(0, 12).map((course, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          item: {
            '@type': 'Course',
            name: lang === 'en' ? course.titleEn : course.titleBn,
            description:
              lang === 'en'
                ? course.descriptionEn || course.descriptionBn
                : course.descriptionBn,
            provider: {
              '@type': 'EducationalOrganization',
              name: ACADEMY_NAME_EN,
              sameAs: homeUrl,
            },
            inLanguage: lang,
            hasCourseInstance: {
              '@type': 'CourseInstance',
              courseMode: 'online',
            },
          },
        })),
      });
    }

    if ((route.key === 'home' || route.key === 'teachers') && teachers.length > 0) {
      graph.push({
        '@type': 'ItemList',
        name: lang === 'en' ? 'Qualified Teachers & Muallimah' : 'আমাদের শিক্ষকবৃন্দ',
        url: `${origin}/teachers`,
        itemListElement: teachers.slice(0, 12).map((teacher, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          item: {
            '@type': 'Person',
            name: lang === 'en' ? teacher.nameEn : teacher.nameBn,
            jobTitle: lang === 'en' ? teacher.roleEn : teacher.roleBn,
            worksFor: { '@id': `${origin}/#organization` },
          },
        })),
      });
    }

    if ((route.key === 'home' || route.key === 'packages') && packages.length > 0) {
      graph.push({
        '@type': 'OfferCatalog',
        name:
          lang === 'en'
            ? 'Study Packages & Trial Class'
            : 'কোর্স ফি ও প্যাকেজসমূহ',
        url: `${origin}/fees`,
        itemListElement: packages.slice(0, 8).map((pkg) => ({
          '@type': 'Offer',
          name: lang === 'en' ? pkg.titleEn : pkg.titleBn,
          description:
            lang === 'en'
              ? pkg.subtitleEn || pkg.classesPerWeekEn
              : pkg.subtitleBn || pkg.classesPerWeekBn,
          availability: 'https://schema.org/InStock',
          seller: { '@id': `${origin}/#organization` },
        })),
      });
    }

    if (route.key === 'trial') {
      graph.push({
        '@type': 'Service',
        name:
          lang === 'en'
            ? 'Free 1-to-1 Trial Quran Class'
            : 'বিনামূল্যে ১-টু-১ ট্রায়াল ক্লাস',
        serviceType: 'Online Quran Trial Class',
        provider: { '@id': `${origin}/#organization` },
        areaServed: 'Worldwide',
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
          url: `${origin}/free-trial`,
        },
      });
    }

    if (route.key === 'testimonials' && testimonials.length > 0) {
      graph.push({
        '@type': 'ItemList',
        name:
          lang === 'en'
            ? 'Parent & Student Testimonials'
            : 'অভিভাবক ও শিক্ষার্থীদের মতামত',
        url: `${origin}/testimonials`,
        itemListElement: testimonials.slice(0, 10).map((tm, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          item: {
            '@type': 'Review',
            itemReviewed: { '@id': `${origin}/#organization` },
            reviewBody: lang === 'en' ? tm.quoteEn : tm.quoteBn,
            author: {
              '@type': 'Person',
              name: lang === 'en' ? tm.authorEn : tm.authorBn,
            },
            reviewRating: {
              '@type': 'Rating',
              ratingValue: '5',
              bestRating: '5',
            },
          },
        })),
      });
    }

    if ((route.key === 'home' || route.key === 'resources') && articles.length > 0) {
      graph.push({
        '@type': 'Blog',
        name:
          lang === 'en'
            ? 'Blog & Islamic Learning Resources'
            : 'ব্লগ ও ইসলামিক শিক্ষাসামগ্রী',
        url: `${origin}/blog`,
        publisher: { '@id': `${origin}/#organization` },
        blogPost: articles.slice(0, 8).map((art) => ({
          '@type': 'BlogPosting',
          headline: lang === 'en' ? art.titleEn : art.titleBn,
          description: lang === 'en' ? art.excerptEn : art.excerptBn,
          inLanguage: lang,
          author: {
            '@type': 'Organization',
            name: (lang === 'en' ? art.authorEn : art.authorBn) || ACADEMY_NAME_EN,
          },
          publisher: { '@id': `${origin}/#organization` },
        })),
      });
    }

    if (route.key === 'home' && faqs.length > 0) {
      graph.push({
        '@type': 'FAQPage',
        mainEntity: faqs.slice(0, 12).map((faq) => ({
          '@type': 'Question',
          name: lang === 'en' ? faq.questionEn : faq.questionBn,
          acceptedAnswer: {
            '@type': 'Answer',
            text: lang === 'en' ? faq.answerEn : faq.answerBn,
          },
        })),
      });
    }

    const scriptId = 'academy-jsonld';
    let scriptEl = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!scriptEl) {
      scriptEl = document.createElement('script');
      scriptEl.id = scriptId;
      scriptEl.type = 'application/ld+json';
      document.head.appendChild(scriptEl);
    }
    scriptEl.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': graph,
    });
  }, [
    lang,
    activeRoute,
    isNotFound,
    isPrivateModalOpen,
    siteSettings,
    courses,
    teachers,
    testimonials,
    packages,
    articles,
    faqs,
  ]);

  return null;
};
