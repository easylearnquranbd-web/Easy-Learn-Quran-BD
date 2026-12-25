export const SITE_ORIGIN = 'https://www.easylearnquranbd.com';
export const ACADEMY_NAME_EN = 'Easy Learn Quran Bangladesh';
export const ACADEMY_NAME_BN = 'সহজ কুরআন শিক্ষা বাংলাদেশ';

export type PublicRouteKey =
  | 'home'
  | 'about'
  | 'courses'
  | 'teachers'
  | 'packages'
  | 'trial'
  | 'testimonials'
  | 'resources'
  | 'contact';

export interface PublicRouteDef {
  key: PublicRouteKey;
  /** Clean canonical path (no trailing slash except root '/') */
  path: string;
  /** DOM section ID scrolled into view when navigating directly to this URL */
  sectionId: string;
  /** Breadcrumb label in English & Bengali */
  breadcrumbEn: string;
  breadcrumbBn: string;
  /** Unique SEO <title> tags */
  titleBn: string;
  titleEn: string;
  titleAr: string;
  /** Unique meta description (120–160 chars target) */
  descriptionBn: string;
  descriptionEn: string;
  descriptionAr: string;
  /** Schema.org primary page type */
  schemaType: 'WebPage' | 'AboutPage' | 'CollectionPage' | 'ContactPage' | 'Blog';
  /** Sitemap metadata */
  changefreq: 'daily' | 'weekly' | 'monthly';
  priority: string;
  /** Crawlable fallback content rendered inside <noscript> for static/non-JS crawlers */
  noscriptHeading: string;
  noscriptSummary: string;
  noscriptHighlights: string[];
}

export const PUBLIC_ROUTES: PublicRouteDef[] = [
  {
    key: 'home',
    path: '/',
    sectionId: 'home',
    breadcrumbEn: 'Home',
    breadcrumbBn: 'মূল পাতা',
    titleBn: 'Easy Learn Quran Bangladesh | অনলাইন কুরআন শিক্ষা একাডেমি',
    titleEn: 'Easy Learn Quran Bangladesh | Live 1-to-1 Online Quran Classes',
    titleAr: 'Easy Learn Quran Bangladesh | دروس قرآن مباشرة عبر الإنترنت',
    descriptionBn:
      'ঘরে বসেই সহিহ তাজবীদসহ কুরআন শিখুন। Easy Learn Quran Bangladesh-এ ১-টু-১ লাইভ ক্লাস, নূরানী কায়দা, নাজেরা, হিফজ ও বোনদের পৃথক ব্যাচ।',
    descriptionEn:
      'Learn the Holy Quran online with accurate Tajweed at Easy Learn Quran Bangladesh. Private 1-to-1 live classes for kids, brothers, and sisters worldwide.',
    descriptionAr:
      'تعلّم القرآن الكريم والتجويد مباشرة عبر الإنترنت مع Easy Learn Quran Bangladesh بنظام فردي ١-١ للأطفال والإخوة والأخوات حول العالم.',
    schemaType: 'WebPage',
    changefreq: 'weekly',
    priority: '1.0',
    noscriptHeading: 'Easy Learn Quran Bangladesh — সহজ কুরআন শিক্ষা বাংলাদেশ',
    noscriptSummary:
      'ঘরে বসেই সহিহ তাজবীদসহ পবিত্র কুরআন শিখুন। শিশু, ভাই, বোন ও প্রবাসী শিক্ষার্থীদের জন্য অভিজ্ঞ হাফেজ ও মুয়াল্লিমাদের মাধ্যমে ১-টু-১ লাইভ অনলাইন ক্লাস।',
    noscriptHighlights: [
      'নূরানী কায়দা, আমপারা, নাজেরা, তাজবীদ ও হিফজুল কুরআন কোর্স',
      'বোনদের জন্য পর্দানশীন ও সম্পূর্ণ পৃথক মুয়াল্লিমা ব্যাচ',
      'দেশ ও প্রবাসের (বাংলাদেশ, যুক্তরাজ্য, যুক্তরাষ্ট্র, ইউরোপ, মধ্যপ্রাচ্য) সুবিধাজনক সময়সূচি',
      'হেল্পলাইন ও হোয়াটসঅ্যাপ (২৪/৭): +8801518-494454 | ইমেইল: easylearnquranbd@gmail.com',
    ],
  },
  {
    key: 'about',
    path: '/about',
    sectionId: 'about',
    breadcrumbEn: 'About Us',
    breadcrumbBn: 'আমাদের সম্পর্কে',
    titleBn: 'আমাদের সম্পর্কে | Easy Learn Quran Bangladesh',
    titleEn: 'About Us | Easy Learn Quran Bangladesh',
    titleAr: 'من نحن | Easy Learn Quran Bangladesh',
    descriptionBn:
      '২০২০ সাল থেকে বিশ্বব্যাপী বাংলা ভাষাভাষী শিক্ষার্থীদের সহিহ কুরআন ও মাসায়েল শিক্ষায় নিয়োজিত Easy Learn Quran Bangladesh সম্পর্কে জানুন।',
    descriptionEn:
      'Discover the mission, leadership, and Islamic values of Easy Learn Quran Bangladesh—teaching accurate Quran recitation online worldwide since 2020.',
    descriptionAr:
      'تعرّف على رسالة وقيم Easy Learn Quran Bangladesh في تعليم القرآن الكريم والتجويد عبر الإنترنت حول العالم منذ عام ٢٠٢٠.',
    schemaType: 'AboutPage',
    changefreq: 'monthly',
    priority: '0.9',
    noscriptHeading: 'আমাদের সম্পর্কে — Easy Learn Quran Bangladesh',
    noscriptSummary:
      'সহজ কুরআন শিক্ষা বাংলাদেশ একটি আন্তর্জাতিক অনলাইন ইসলামিক একাডেমি। প্রতিষ্ঠাতা ও পরিচালক এস. এম. নাজমুল হাসানের নেতৃত্বে ২০২০ সাল থেকে দেশ ও প্রবাসের শিক্ষার্থীদের সহিহ তিলাওয়াত ও দ্বীনি শিক্ষা প্রদান করা হচ্ছে।',
    noscriptHighlights: [
      'লক্ষ্য: প্রতিটি মুসলিম পরিবারে সহিহ তাজবীদসহ কুরআন শিক্ষা পৌঁছে দেওয়া',
      'নিরাপদ ও পর্দানশীন পরিবেশে ছেলে, মেয়ে ও শিশুদের পৃথক পাঠদান',
      'নিয়মিত অগ্রগতি পর্যালোচনা এবং অভিভাবকদের সাথে সরাসরি যোগাযোগ',
    ],
  },
  {
    key: 'courses',
    path: '/courses',
    sectionId: 'courses',
    breadcrumbEn: 'Courses',
    breadcrumbBn: 'আমাদের কোর্সসমূহ',
    titleBn: 'অনলাইন কুরআন কোর্সসমূহ | Easy Learn Quran Bangladesh',
    titleEn: 'Online Quran Courses | Easy Learn Quran Bangladesh',
    titleAr: 'دورات تعليم القرآن | Easy Learn Quran Bangladesh',
    descriptionBn:
      'নূরানী কায়দা, নাজেরা, সহিহ তাজবীদ, হিফজুল কুরআন ও প্রয়োজনীয় মাসায়েল কোর্স—শিশু, প্রাপ্তবয়স্ক ও বোনদের জন্য ১-টু-১ লাইভ ক্লাস।',
    descriptionEn:
      'Explore structured online Quran courses at Easy Learn Quran Bangladesh: Noorani Qaida, Nazera, Tajweed, Hifz-ul-Quran, and essential Islamic Masail.',
    descriptionAr:
      'استكشف دورات القرآن عبر الإنترنت في Easy Learn Quran Bangladesh: القاعدة النورانية، الناظرة، التجويد، حفظ القرآن، والمسائل الإسلامية.',
    schemaType: 'CollectionPage',
    changefreq: 'weekly',
    priority: '0.9',
    noscriptHeading: 'আমাদের কোর্সসমূহ — Easy Learn Quran Bangladesh',
    noscriptSummary:
      'প্রাথমিক হরফ চেনা থেকে শুরু করে পূর্ণাঙ্গ হিফজুল কুরআন ও প্রয়োজনীয় দ্বীনি মাসায়েল—প্রতিটি বয়স ও স্তরের জন্য সাজানো ১-টু-১ অনলাইন কোর্স।',
    noscriptHighlights: [
      'নূরানী কায়দা ও মাখরাজ শিক্ষা কোর্স (শিশু ও নতুনদের জন্য)',
      'নাজেরা ও পূর্ণাঙ্গ সহিহ তাজবীদ কোর্স',
      'হিফজুল কুরআন (জুয আম্মা ও সম্পূর্ণ কুরআন হিফজ)',
      'নিত্যপ্রয়োজনীয় দুআ, নামাজ শিক্ষা ও ইসলামিক মাসায়েল',
    ],
  },
  {
    key: 'teachers',
    path: '/teachers',
    sectionId: 'teachers',
    breadcrumbEn: 'Teachers',
    breadcrumbBn: 'আমাদের শিক্ষকবৃন্দ',
    titleBn: 'অভিজ্ঞ শিক্ষক ও মুয়াল্লিমাবৃন্দ | Easy Learn Quran Bangladesh',
    titleEn: 'Qualified Quran Teachers & Muallimah | Easy Learn Quran Bangladesh',
    titleAr: 'المعلمون والمعلمات | Easy Learn Quran Bangladesh',
    descriptionBn:
      'হাফেজ, কারী, আলেম ও অভিজ্ঞ মুয়াল্লিমাদের তত্ত্বাবধানে যত্নসহকারে সহিহ কুরআন শিখুন Easy Learn Quran Bangladesh-এ।',
    descriptionEn:
      'Meet our experienced Hafiz, Qari, Alim, and female Muallimah instructors at Easy Learn Quran Bangladesh dedicated to patient, 1-to-1 Quran teaching.',
    descriptionAr:
      'تعرّف على نخبة من الحفاظ والقراء والمعلمات المتخصصات في Easy Learn Quran Bangladesh لتعليم القرآن الكريم بعناية وإتقان.',
    schemaType: 'CollectionPage',
    changefreq: 'monthly',
    priority: '0.8',
    noscriptHeading: 'আমাদের অভিজ্ঞ শিক্ষকবৃন্দ — Easy Learn Quran Bangladesh',
    noscriptSummary:
      'আমাদের প্রতিটি ক্লাস অভিজ্ঞ হাফেজ, কারী, আলেম উস্তায এবং বোনদের জন্য পর্দানশীন মুয়াল্লিমাদের সরাসরি তত্ত্বাবধানে পরিচালিত হয়।',
    noscriptHighlights: [
      'সার্টিফায়েড ও অভিজ্ঞ হাফেজ এবং তাজবীদ বিশেষজ্ঞ উস্তায',
      'বোন ও শিশুদের জন্য দক্ষ ও যত্নশীল নারী মুয়াল্লিমা',
      'প্রত্যেক শিক্ষার্থীর শেখার গতি অনুযায়ী সহমর্মী ও অনুপ্রেরণামূলক পাঠদান',
    ],
  },
  {
    key: 'packages',
    path: '/fees',
    sectionId: 'packages',
    breadcrumbEn: 'Course Fees & Packages',
    breadcrumbBn: 'কোর্স ফি ও প্যাকেজ',
    titleBn: 'কোর্স ফি ও প্যাকেজসমূহ | Easy Learn Quran Bangladesh',
    titleEn: 'Course Fees & Study Packages | Easy Learn Quran Bangladesh',
    titleAr: 'الباقات والرسوم | Easy Learn Quran Bangladesh',
    descriptionBn:
      'সপ্তাহে ৩ দিন, ৫ দিন বা ব্যক্তিগত ১-টু-১ কুরআন শিক্ষার ফ্লেক্সিবল প্যাকেজ দেখুন। Easy Learn Quran Bangladesh-এ হাদিয়া আলোচনা সাপেক্ষে।',
    descriptionEn:
      'View flexible 1-to-1 online Quran study packages at Easy Learn Quran Bangladesh with personalized weekly schedules and hadiya discussed openly.',
    descriptionAr:
      'تعرّف على باقات دراسة القرآن الكريم الفردية المرنة في Easy Learn Quran Bangladesh مع مواعيد مناسبة ورسوم بالاتفاق.',
    schemaType: 'CollectionPage',
    changefreq: 'weekly',
    priority: '0.9',
    noscriptHeading: 'কোর্স ফি ও প্যাকেজসমূহ — Easy Learn Quran Bangladesh',
    noscriptSummary:
      'পরিবারের প্রয়োজন ও সময় অনুযায়ী ১-টু-১ লাইভ ক্লাসের ফ্লেক্সিবল প্যাকেজ। সকল প্যাকেজের হাদিয়া ও সময়সূচি অভিভাবকের সাথে আলোচনা সাপেক্ষে নির্ধারণ করা হয়।',
    noscriptHighlights: [
      'স্ট্যান্ডার্ড প্যাকেজ: সপ্তাহে ৩ দিন ব্যক্তিগত ১-টু-১ ক্লাস',
      'রেগুলার প্যাকেজ: সপ্তাহে ৫ দিন নিয়মিত সবক ও দোর ক্লাস',
      'হিফজ ও ফ্যামিলি প্যাকেজ: শিশু ও পরিবারের একাধিক সদস্যের জন্য বিশেষ সুবিধা',
    ],
  },
  {
    key: 'trial',
    path: '/free-trial',
    sectionId: 'trial',
    breadcrumbEn: 'Free Trial Booking',
    breadcrumbBn: 'বিনামূল্যে ট্রায়াল ক্লাস',
    titleBn: 'বিনামূল্যে ট্রায়াল ক্লাস বুকিং | Easy Learn Quran Bangladesh',
    titleEn: 'Book a Free Trial Quran Class | Easy Learn Quran Bangladesh',
    titleAr: 'احجز حصة تجريبية مجانية | Easy Learn Quran Bangladesh',
    descriptionBn:
      'ভর্তির আগে Easy Learn Quran Bangladesh-এর একজন অভিজ্ঞ শিক্ষকের সাথে একটি বিনামূল্যে ১-টু-১ ট্রায়াল ক্লাস বুক করুন।',
    descriptionEn:
      'Book your complimentary 1-to-1 live trial Quran class with a qualified teacher at Easy Learn Quran Bangladesh before enrolling.',
    descriptionAr:
      'احجز حصتك التجريبية المجانية المباشرة بنظام ١-١ مع معلم مؤهل في Easy Learn Quran Bangladesh قبل التسجيل.',
    schemaType: 'WebPage',
    changefreq: 'weekly',
    priority: '0.9',
    noscriptHeading: 'বিনামূল্যে ট্রায়াল ক্লাস বুকিং — Easy Learn Quran Bangladesh',
    noscriptSummary:
      'কোনো পূর্বশর্ত ছাড়াই আপনার সন্তান বা নিজের জন্য একটি ফ্রি লাইভ ট্রায়াল ক্লাস বুক করে আমাদের শিক্ষাদান পদ্ধতি ও শিক্ষকের মান যাচাই করুন।',
    noscriptHighlights: [
      'সম্পূর্ণ বিনামূল্যে ১-টু-১ মূল্যায়ন ও পরিচিতিমূলক লাইভ ক্লাস',
      'বাংলাদেশ ও প্রবাসের সময় অনুযায়ী পছন্দের স্লট বেছে নেওয়ার সুযোগ',
      'তাৎক্ষণিক সহায়তার জন্য হোয়াটসঅ্যাপ: +8801518-494454',
    ],
  },
  {
    key: 'testimonials',
    path: '/testimonials',
    sectionId: 'testimonials',
    breadcrumbEn: 'Testimonials',
    breadcrumbBn: 'অভিভাবক ও শিক্ষার্থীদের মতামত',
    titleBn: 'অভিভাবক ও শিক্ষার্থীদের মতামত | Easy Learn Quran Bangladesh',
    titleEn: 'Parent & Student Testimonials | Easy Learn Quran Bangladesh',
    titleAr: 'آراء أولياء الأمور والطلاب | Easy Learn Quran Bangladesh',
    descriptionBn:
      'দেশ ও প্রবাসের অভিভাবক ও শিক্ষার্থীরা Easy Learn Quran Bangladesh-এর অনলাইন কুরআন ক্লাস সম্পর্কে কী বলছেন তা পড়ুন।',
    descriptionEn:
      'Read verified feedback from parents and students in Bangladesh and abroad learning the Holy Quran online with Easy Learn Quran Bangladesh.',
    descriptionAr:
      'اقرأ آراء أولياء الأمور والطلاب في بنغلاديش والخارج حول تجربتهم في تعلم القرآن الكريم مع Easy Learn Quran Bangladesh.',
    schemaType: 'WebPage',
    changefreq: 'monthly',
    priority: '0.8',
    noscriptHeading: 'অভিভাবক ও শিক্ষার্থীদের মতামত — Easy Learn Quran Bangladesh',
    noscriptSummary:
      'বাংলাদেশ, যুক্তরাজ্য, যুক্তরাষ্ট্র, ইউরোপ ও মধ্যপ্রাচ্যে অবস্থানরত অভিভাবক এবং শিক্ষার্থীদের অভিজ্ঞতা ও সন্তুষ্টির কথা।',
    noscriptHighlights: [
      'নিয়মিত উপস্থিতি, যত্নশীল পাঠদান ও সহজ তাজবীদ শেখানোর প্রশংসা',
      'প্রবাসী শিশুদের জন্য বাংলা ভাষায় নিরাপদ ইসলামিক শিক্ষা পরিবেশ',
      'বোনদের জন্য পৃথক মুয়াল্লিমার অধীনে নিশ্চিন্ত কুরআন চর্চা',
    ],
  },
  {
    key: 'resources',
    path: '/blog',
    sectionId: 'resources',
    breadcrumbEn: 'Blog & Islamic Learning Resources',
    breadcrumbBn: 'ব্লগ ও ইসলামিক শিক্ষাসামগ্রী',
    titleBn: 'ব্লগ ও ইসলামিক শিক্ষাসামগ্রী | Easy Learn Quran Bangladesh',
    titleEn: 'Blog & Islamic Learning Resources | Easy Learn Quran Bangladesh',
    titleAr: 'المدونة والمصادر الإسلامية | Easy Learn Quran Bangladesh',
    descriptionBn:
      'তাজবীদ নির্দেশিকা, মাসনুন দুআ, কুরআন হিফজের পরামর্শ ও ইসলামিক প্রবন্ধ পড়ুন Easy Learn Quran Bangladesh-এর রিসোর্স সেকশনে।',
    descriptionEn:
      'Read helpful Tajweed guides, daily Duas, Hifz memorization tips, and Islamic learning articles curated by Easy Learn Quran Bangladesh.',
    descriptionAr:
      'اقرأ مقالات تعليمية وإرشادات في التجويد والأدعية اليومية ونصائح حفظ القرآن الكريم من Easy Learn Quran Bangladesh.',
    schemaType: 'Blog',
    changefreq: 'weekly',
    priority: '0.8',
    noscriptHeading: 'ব্লগ ও ইসলামিক শিক্ষাসামগ্রী — Easy Learn Quran Bangladesh',
    noscriptSummary:
      'শিক্ষার্থী ও অভিভাবকদের জন্য সহিহ তাজবীদ গাইড, প্রয়োজনীয় মাসনুন দুআ, কুরআন তিলাওয়াতের আদব এবং হিফজ রিভিশন টিপস।',
    noscriptHighlights: [
      'মাখরাজ ও তাজবীদের মৌলিক নিয়মাবলি সহজ বাংলায়',
      'শিশুদের কুরআন হিফজ ও নিয়মিত চর্চার কার্যকরী কৌশল',
      'দৈনন্দিন মাসনুন দুআ ও নিত্যপ্রয়োজনীয় মাসায়েল প্রবন্ধ',
    ],
  },
  {
    key: 'contact',
    path: '/contact',
    sectionId: 'contact',
    breadcrumbEn: 'Contact',
    breadcrumbBn: 'যোগাযোগ',
    titleBn: 'যোগাযোগ ও হেল্পলাইন (২৪/৭) | Easy Learn Quran Bangladesh',
    titleEn: 'Contact Us & 24/7 Helpline | Easy Learn Quran Bangladesh',
    titleAr: 'تواصل معنا | Easy Learn Quran Bangladesh',
    descriptionBn:
      'ভর্তি, ট্রায়াল ক্লাস বা যেকোনো তথ্যের জন্য Easy Learn Quran Bangladesh-এ যোগাযোগ করুন। ফোন/হোয়াটসঅ্যাপ: +8801518-494454।',
    descriptionEn:
      'Contact Easy Learn Quran Bangladesh for admissions, free trial classes, or schedule questions. 24/7 helpline & WhatsApp: +8801518-494454.',
    descriptionAr:
      'تواصل مع Easy Learn Quran Bangladesh للاستفسار عن التسجيل أو الحصة التجريبية المجانية. هاتف وواتساب على مدار الساعة: +8801518-494454.',
    schemaType: 'ContactPage',
    changefreq: 'monthly',
    priority: '0.8',
    noscriptHeading: 'যোগাযোগ করুন — Easy Learn Quran Bangladesh',
    noscriptSummary:
      'যেকোনো প্রশ্ন, ভর্তি সহায়তা বা ফ্রি ট্রায়াল ক্লাস সংক্রান্ত তথ্যের জন্য আমাদের সাথে ২৪/৭ যোগাযোগ করতে পারেন।',
    noscriptHighlights: [
      'হেল্পলাইন ও হোয়াটসঅ্যাপ (সপ্তাহে ৭ দিন, ২৪ ঘণ্টা): +8801518-494454',
      'অফিশিয়াল ইমেইল: easylearnquranbd@gmail.com',
      'ফেসবুক: https://www.facebook.com/Easylearnquranbd',
      'ইনস্টাগ্রাম: https://www.instagram.com/easylearnquranbd',
    ],
  },
];

export function normalizePathname(rawPathname: string): string {
  const clean = (rawPathname || '/').split('?')[0].split('#')[0].trim();
  if (!clean || clean === '/') return '/';
  const withLeading = clean.startsWith('/') ? clean : `/${clean}`;
  const collapsed = withLeading.replace(/\/{2,}/g, '/');
  return collapsed.length > 1 && collapsed.endsWith('/')
    ? collapsed.slice(0, -1)
    : collapsed;
}

export function getRouteByPath(pathname: string): PublicRouteDef | null {
  const normalized = normalizePathname(pathname);
  return PUBLIC_ROUTES.find((route) => route.path === normalized) || null;
}

export function getRouteBySectionId(sectionId: string): PublicRouteDef | null {
  return PUBLIC_ROUTES.find((route) => route.sectionId === sectionId) || null;
}

export function getSectionHref(sectionId: string): string {
  const route = getRouteBySectionId(sectionId);
  return route ? route.path : `/#${sectionId}`;
}

export function getCanonicalUrl(route: PublicRouteDef): string {
  return `${SITE_ORIGIN}${route.path}`;
}
