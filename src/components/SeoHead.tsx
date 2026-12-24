import React, { useEffect } from 'react';
import type { Course, FaqItem, Language, SiteSettings } from '../types';

interface SeoHeadProps {
  lang: Language;
  siteSettings: SiteSettings;
  courses: Course[];
  faqs: FaqItem[];
}

const SEO_META: Record<
  Language,
  {
    title: string;
    description: string;
    locale: string;
    imageAlt: string;
    orgName: string;
    orgAltName: string;
  }
> = {
  bn: {
    title: 'সহজ কুরআন শিক্ষা বাংলাদেশ | Easy Learn Quran Bangladesh',
    description:
      'ঘরে বসেই সহিহ তাজবীদসহ কুরআন শিখুন। ১-টু-১ লাইভ ক্লাস, নূরানী কায়দা, নাজেরা, হিফজ ও বোনদের পৃথক ব্যাচ—দেশ ও প্রবাসের শিক্ষার্থীদের বিশ্বস্ত একাডেমি।',
    locale: 'bn_BD',
    imageAlt: 'সহজ কুরআন শিক্ষা বাংলাদেশ — Easy Learn Quran Bangladesh লোগো',
    orgName: 'সহজ কুরআন শিক্ষা বাংলাদেশ',
    orgAltName: 'Easy Learn Quran Bangladesh',
  },
  en: {
    title: 'Easy Learn Quran Bangladesh | Live 1-to-1 Online Quran Classes',
    description:
      'Learn the Holy Quran online with accurate Tajweed. Private 1-to-1 live classes for Noorani Qaida, Nazera, Hifz, kids, and sisters worldwide.',
    locale: 'en_US',
    imageAlt: 'Easy Learn Quran Bangladesh official logo',
    orgName: 'Easy Learn Quran Bangladesh',
    orgAltName: 'সহজ কুরআন শিক্ষা বাংলাদেশ',
  },
  ar: {
    title: 'سهل تعليم القرآن بنغلاديش | دروس قرآن مباشرة عبر الإنترنت',
    description:
      'تعلّم القرآن الكريم والتجويد مباشرة عبر الإنترنت مع معلمين ومعلمات متخصصين بنظام فردي ١-١ للأطفال والإخوة والأخوات حول العالم.',
    locale: 'ar_SA',
    imageAlt: 'شعار سهل تعليم القرآن بنغلاديش',
    orgName: 'من السهل تعليم القرآن الكريم بنغلاديش',
    orgAltName: 'Easy Learn Quran Bangladesh',
  },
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

function upsertCanonicalLink(href: string) {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

function safeHttpsUrl(raw: string | undefined, fallback: string): string {
  const val = (raw || '').trim();
  return val.startsWith('https://') ? val : fallback;
}

/**
 * Keeps document title, meta description, OpenGraph/Twitter tags, canonical URL,
 * and Schema.org JSON-LD (EducationalOrganization, WebSite, Course list, FAQPage)
 * synchronized with active language and live Firestore CMS data.
 */
export const SeoHead: React.FC<SeoHeadProps> = ({
  lang,
  siteSettings,
  courses,
  faqs,
}) => {
  useEffect(() => {
    const meta = SEO_META[lang] || SEO_META.bn;
    const origin = 'https://easylearnquranbd.com';
    const canonicalUrl = `${origin}/`;
    const logoUrl = `${origin}/assets/aistudio/logo_5b941c92.png`;

    document.title = meta.title;
    upsertMetaTag('name', 'description', meta.description);
    upsertCanonicalLink(canonicalUrl);

    upsertMetaTag('property', 'og:url', canonicalUrl);
    upsertMetaTag('property', 'og:title', meta.title);
    upsertMetaTag('property', 'og:description', meta.description);
    upsertMetaTag('property', 'og:site_name', meta.orgName);
    upsertMetaTag('property', 'og:locale', meta.locale);
    upsertMetaTag('property', 'og:image', logoUrl);
    upsertMetaTag('property', 'og:image:alt', meta.imageAlt);

    upsertMetaTag('name', 'twitter:title', meta.title);
    upsertMetaTag('name', 'twitter:description', meta.description);
    upsertMetaTag('name', 'twitter:image', logoUrl);
    upsertMetaTag('name', 'twitter:image:alt', meta.imageAlt);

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
        name: meta.orgName,
        alternateName: meta.orgAltName,
        url: canonicalUrl,
        logo: logoUrl,
        description: meta.description,
        foundingDate: '2020',
        founder: {
          '@type': 'Person',
          name: lang === 'bn' ? founderNameBn : founderNameEn,
          alternateName: lang === 'bn' ? founderNameEn : founderNameBn,
          jobTitle: founderTitleEn,
        },
        email,
        telephone: phone,
        areaServed: 'Worldwide',
        availableLanguage: ['Bengali', 'English', 'Arabic'],
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Dhaka',
          addressCountry: 'BD',
        },
        openingHoursSpecification: [
          {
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
        ],
        sameAs: [facebookUrl, instagramUrl],
      },
      {
        '@type': 'WebSite',
        '@id': `${origin}/#website`,
        name: meta.title,
        url: canonicalUrl,
        inLanguage: ['bn', 'en', 'ar'],
        publisher: {
          '@id': `${origin}/#organization`,
        },
      },
    ];

    if (courses.length > 0) {
      graph.push({
        '@type': 'ItemList',
        name: lang === 'en' ? 'Online Quran Courses' : 'অনলাইন কুরআন কোর্সসমূহ',
        itemListElement: courses.slice(0, 10).map((course, idx) => ({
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
              name: meta.orgName,
              sameAs: canonicalUrl,
            },
            inLanguage: lang === 'en' ? 'en' : lang === 'ar' ? 'ar' : 'bn',
            hasCourseInstance: {
              '@type': 'CourseInstance',
              courseMode: 'online',
            },
          },
        })),
      });
    }

    if (faqs.length > 0) {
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
  }, [lang, siteSettings, courses, faqs]);

  return null;
};
