export const SITE_ORIGIN = 'https://www.easylearnquranbd.com';
export const ACADEMY_NAME_EN = 'Easy Learn Quran Bangladesh';
export const ACADEMY_ALT_NAME_EN = 'Easy Learn Quran BD';
export const ACADEMY_NAME_BN = 'সহজ কুরআন শিক্ষা বাংলাদেশ';
export const ACADEMY_NAME_AR = 'من السهل تعليم القرآن الكريم بنغلاديش';
export const ACADEMY_FOUNDED = '2020';
export const ACADEMY_TRUST_STATEMENT = 'Trusted by 300+ Students Worldwide';
export const ACADEMY_FOUNDER_EN = 'S.M. Nazmul Hasan';
export const ACADEMY_FOUNDER_BN = 'এস. এম. নাজমুল হাসান';
export const ACADEMY_WHATSAPP_DISPLAY = '+8801518-494454';
export const ACADEMY_WHATSAPP_RAW = '8801518494454';
export const ACADEMY_EMAIL = 'easylearnquranbd@gmail.com';
export const ACADEMY_FACEBOOK = 'https://www.facebook.com/Easylearnquranbd';
export const ACADEMY_INSTAGRAM = 'https://www.instagram.com/easylearnquranbd';

export type PageKind = 'home' | 'section' | 'course-detail' | 'policy' | 'blog-article';

export type PublicRouteKey =
  | 'home'
  | 'about'
  | 'courses'
  | 'teachers'
  | 'packages'
  | 'trial'
  | 'testimonials'
  | 'resources'
  | 'contact'
  | 'faq'
  | 'how-it-works'
  | 'methodology'
  | 'student-progress'
  | 'gallery'
  | 'join-us'
  | 'admission'
  | 'course-noorani-qaida'
  | 'course-quran-with-tajweed'
  | 'course-hifz-ul-quran'
  | 'course-islamic-studies'
  | 'course-arabic-language'
  | 'course-women-quran-masail'
  | 'course-children-noorani-kalima-dua'
  | 'policy-payment-refund'
  | 'policy-privacy'
  | 'policy-terms'
  | 'policy-child-protection'
  | 'policy-class-cancellation'
  | 'blog-importance-of-quran-learning'
  | 'blog-benefits-of-learning-quran-with-tajweed'
  | 'blog-how-to-teach-children-quran-at-home'
  | 'blog-daily-masnoon-duas-for-students'
  | 'blog-sabaq-sabqi-manzil-hifz-method';

export interface PublicRouteDef {
  key: PublicRouteKey;
  kind: PageKind;
  /** Canonical path with trailing slash (matches static dist/<route>/index.html) */
  path: string;
  /** Optional legacy section anchor key */
  sectionId: string;
  /** Course slug, policy slug, or article slug when applicable */
  slug?: string;
  /** Parent breadcrumb route path */
  parentPath?: string;
  parentEn?: string;
  parentBn?: string;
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
  schemaType: 'WebPage' | 'AboutPage' | 'CollectionPage' | 'ContactPage' | 'Blog' | 'BlogPosting';
  /** Sitemap metadata */
  changefreq: 'daily' | 'weekly' | 'monthly';
  priority: string;
  /** Crawlable fallback content rendered inside <noscript> */
  noscriptHeading: string;
  noscriptSummary: string;
  noscriptHighlights: string[];
}

export const PUBLIC_ROUTES: PublicRouteDef[] = [
  // ========================
  // A. Main Pages (16)
  // ========================
  {
    key: 'home',
    kind: 'home',
    path: '/',
    sectionId: 'home',
    breadcrumbEn: 'Home',
    breadcrumbBn: 'মূল পাতা',
    titleBn: 'Easy Learn Quran Bangladesh | অনলাইন কুরআন শিক্ষা একাডেমি',
    titleEn: 'Easy Learn Quran Bangladesh | Online Quran Classes Worldwide',
    titleAr: 'Easy Learn Quran Bangladesh | دروس قرآن مباشرة عبر الإنترنت',
    descriptionBn:
      'সহজ কুরআন শিক্ষা বাংলাদেশ — ২০২০ সাল থেকে ৩০০+ শিক্ষার্থীর আস্থায় ১-টু-১ লাইভ অনলাইন কুরআন, তাজবীদ ও হিফজ ক্লাস। ৩ দিনের ফ্রি ট্রায়াল ক্লাস বুক করুন।',
    descriptionEn:
      'Learn the Holy Quran online with proper Tajweed at Easy Learn Quran Bangladesh. Trusted by 300+ students worldwide with 1-to-1 live classes. Book a 3 Days Free Trial Class.',
    descriptionAr:
      'تعلّم القرآن الكريم والتجويد مباشرة عبر الإنترنت مع Easy Learn Quran Bangladesh بنظام فردي ١-١ للأطفال والكبار حول العالم.',
    schemaType: 'WebPage',
    changefreq: 'weekly',
    priority: '1.0',
    noscriptHeading: 'Easy Learn Quran Bangladesh — সহজ কুরআন শিক্ষা বাংলাদেশ',
    noscriptSummary:
      'Personalized one-to-one online Quran classes for children and adults, guided by dedicated teachers from Bangladesh since 2020. Trusted by 300+ students worldwide.',
    noscriptHighlights: [
      'Noorani Qaida, Quran with Tajweed, Hifz-ul-Quran, Islamic Studies & Arabic Language',
      'One-to-One Live Online Classes for UK, USA, Canada, Europe, Middle East & Bangladesh',
      'Book a 3 Days Free Trial Class — WhatsApp: +8801518-494454',
    ],
  },
  {
    key: 'about',
    kind: 'section',
    path: '/about-us/',
    sectionId: 'about',
    breadcrumbEn: 'About Us',
    breadcrumbBn: 'আমাদের সম্পর্কে',
    titleBn: 'আমাদের সম্পর্কে | Easy Learn Quran Bangladesh',
    titleEn: 'About Us | Easy Learn Quran Bangladesh',
    titleAr: 'من نحن | Easy Learn Quran Bangladesh',
    descriptionBn:
      '২০২০ সাল থেকে প্রতিষ্ঠাতা এস. এম. নাজমুল হাসানের নেতৃত্বে বিশ্বব্যাপী ৩০০+ শিক্ষার্থীকে সহিহ কুরআন শিক্ষা দিচ্ছে Easy Learn Quran Bangladesh।',
    descriptionEn:
      'Founded in 2020 by S.M. Nazmul Hasan, Easy Learn Quran Bangladesh is an international online Quran academy serving 300+ students worldwide with 1-to-1 live classes.',
    descriptionAr:
      'تعرّف على رسالة وقيم Easy Learn Quran Bangladesh في تعليم القرآن الكريم عبر الإنترنت منذ عام ٢٠٢٠.',
    schemaType: 'AboutPage',
    changefreq: 'monthly',
    priority: '0.9',
    noscriptHeading: 'About Us — Easy Learn Quran Bangladesh',
    noscriptSummary:
      'Established in 2020 under Founder & Director S.M. Nazmul Hasan, Easy Learn Quran Bangladesh delivers personalized one-to-one Quran education to Bengali-speaking families worldwide.',
    noscriptHighlights: [
      'Serving since 2020 with 300+ students worldwide',
      'Dedicated male and female learning environments',
      'Transparent progress tracking and regular parent updates',
    ],
  },
  {
    key: 'courses',
    kind: 'section',
    path: '/courses/',
    sectionId: 'courses',
    breadcrumbEn: 'Courses',
    breadcrumbBn: 'কোর্সসমূহ',
    titleBn: 'অনলাইন কুরআন কোর্সসমূহ | Easy Learn Quran Bangladesh',
    titleEn: 'Online Quran Courses | Easy Learn Quran Bangladesh',
    titleAr: 'دورات تعليم القرآن | Easy Learn Quran Bangladesh',
    descriptionBn:
      'নূরানী কায়দা, তাজবীদসহ কুরআন, হিফজুল কুরআন, ইসলামিক স্টাডিজ ও আরবি ভাষা কোর্স—শিশু ও বড়দের জন্য ১-টু-১ লাইভ ক্লাস।',
    descriptionEn:
      'Explore structured 1-to-1 online Quran courses: Noorani Qaida, Quran with Tajweed, Hifz-ul-Quran, Islamic Studies, and Arabic Language for kids and adults.',
    descriptionAr:
      'استكشف دورات القرآن عبر الإنترنت في Easy Learn Quran Bangladesh: القاعدة النورانية، التجويد، حفظ القرآن، الدراسات الإسلامية، واللغة العربية.',
    schemaType: 'CollectionPage',
    changefreq: 'weekly',
    priority: '0.9',
    noscriptHeading: 'Online Quran Courses — Easy Learn Quran Bangladesh',
    noscriptSummary:
      'Structured one-to-one online Quran programs tailored for beginners, children, sisters, and adults across Bangladesh, UK, USA, Canada, and Europe.',
    noscriptHighlights: [
      'Noorani Qaida (/courses/noorani-qaida/)',
      'Quran with Tajweed (/courses/quran-with-tajweed/)',
      'Hifz-ul-Quran (/courses/hifz-ul-quran/)',
      'Islamic Studies (/courses/islamic-studies/)',
      'Arabic Language (/courses/arabic-language/)',
    ],
  },
  {
    key: 'teachers',
    kind: 'section',
    path: '/teachers/',
    sectionId: 'teachers',
    breadcrumbEn: 'Teachers',
    breadcrumbBn: 'শিক্ষকবৃন্দ',
    titleBn: 'অভিজ্ঞ শিক্ষক ও মুয়াল্লিমাবৃন্দ | Easy Learn Quran Bangladesh',
    titleEn: 'Our Teachers | Easy Learn Quran Bangladesh',
    titleAr: 'المعلمون والمعلمات | Easy Learn Quran Bangladesh',
    descriptionBn:
      'Easy Learn Quran Bangladesh-এর অভিজ্ঞ হাফেজ, কারী, আলেম ও মুয়াল্লিমা শিক্ষকদের সাথে পরিচিত হোন। ছেলে, মেয়ে ও শিশুদের পৃথক পাঠদান।',
    descriptionEn:
      'Meet our dedicated male and female Quran teachers at Easy Learn Quran Bangladesh guiding children and adults through personalized 1-to-1 live lessons.',
    descriptionAr:
      'تعرّف على المعلمين والمعلمات في Easy Learn Quran Bangladesh لتعليم القرآن الكريم بعناية وإتقان.',
    schemaType: 'CollectionPage',
    changefreq: 'monthly',
    priority: '0.8',
    noscriptHeading: 'Our Teachers — Easy Learn Quran Bangladesh',
    noscriptSummary:
      'Dedicated Hafiz, Qari, Alim, and female Muallimah instructors providing patient, child-friendly 1-to-1 live Quran instruction.',
    noscriptHighlights: [
      'Separate male and female teaching panels',
      'Patient, encouraging approach for young learners',
      'Flexible coordination for international time zones',
    ],
  },
  {
    key: 'packages',
    kind: 'section',
    path: '/course-fees/',
    sectionId: 'packages',
    breadcrumbEn: 'Course Fees & Packages',
    breadcrumbBn: 'কোর্স ফি ও প্যাকেজ',
    titleBn: 'কোর্স ফি ও প্যাকেজসমূহ | Easy Learn Quran Bangladesh',
    titleEn: 'Course Fees & Packages | Easy Learn Quran Bangladesh',
    titleAr: 'الباقات والرسوم | Easy Learn Quran Bangladesh',
    descriptionBn:
      'সপ্তাহে ৩ দিন, ৫ দিন, হিফজ ও ফ্যামিলি প্যাকেজ—Easy Learn Quran Bangladesh-এ ১-টু-১ কুরআন শিক্ষার ফ্লেক্সিবল হাদিয়া আলোচনা সাপেক্ষে।',
    descriptionEn:
      'Compare flexible 1-to-1 online Quran class packages at Easy Learn Quran Bangladesh. Weekly frequency and monthly hadiya are finalized through open discussion.',
    descriptionAr:
      'تعرّف على باقات دراسة القرآن الفردية المرنة في Easy Learn Quran Bangladesh مع مواعيد مناسبة.',
    schemaType: 'CollectionPage',
    changefreq: 'weekly',
    priority: '0.9',
    noscriptHeading: 'Course Fees & Packages — Easy Learn Quran Bangladesh',
    noscriptSummary:
      'Flexible weekly packages for Noorani Qaida, Tajweed, Hifz, and family batches. Monthly hadiya is discussed transparently based on schedule and needs.',
    noscriptHighlights: [
      'Basic Noorani & Qaida — 3 Classes / Week',
      'Standard Nazera & Tajweed — 5 Classes / Week',
      'Intensive Hifz-ul-Quran — 5–6 Classes / Week',
      'Family & Diaspora Combo — Custom schedule',
    ],
  },
  {
    key: 'trial',
    kind: 'section',
    path: '/free-trial/',
    sectionId: 'trial',
    breadcrumbEn: 'Free Trial Booking',
    breadcrumbBn: 'ফ্রি ট্রায়াল বুকিং',
    titleBn: '৩ দিনের ফ্রি ট্রায়াল ক্লাস বুকিং | Easy Learn Quran Bangladesh',
    titleEn: 'Book a 3 Days Free Trial Class | Easy Learn Quran Bangladesh',
    titleAr: 'احجز حصة تجريبية مجانية | Easy Learn Quran Bangladesh',
    descriptionBn:
      'ভর্তির আগে ৩ দিনের ফ্রি ট্রায়াল ক্লাস বুক করুন। UK, USA, Canada, Europe ও বাংলাদেশের সময় অনুযায়ী ১-টু-১ লাইভ কুরআন ক্লাস।',
    descriptionEn:
      'Book a 3 Days Free Trial Class at Easy Learn Quran Bangladesh. Experience our 1-to-1 live teaching approach before enrolling—flexible worldwide time zones.',
    descriptionAr:
      'احجز حصتك التجريبية المجانية المباشرة بنظام ١-١ مع معلم مؤهل في Easy Learn Quran Bangladesh.',
    schemaType: 'WebPage',
    changefreq: 'weekly',
    priority: '0.95',
    noscriptHeading: 'Book a 3 Days Free Trial Class — Easy Learn Quran Bangladesh',
    noscriptSummary:
      'Submit a 3 Days Free Trial Class booking request with your student details, country, timezone, preferred course, and days. Our admin team confirms the teacher and schedule.',
    noscriptHighlights: [
      '3 Days Free Trial Class — zero obligation before enrolling',
      'Instant booking reference number upon submission',
      'WhatsApp helpline: +8801518-494454',
    ],
  },
  {
    key: 'testimonials',
    kind: 'section',
    path: '/testimonials/',
    sectionId: 'testimonials',
    breadcrumbEn: 'Testimonials',
    breadcrumbBn: 'অভিভাবক ও শিক্ষার্থীদের মতামত',
    titleBn: 'অভিভাবক ও শিক্ষার্থীদের মতামত | Easy Learn Quran Bangladesh',
    titleEn: 'Testimonials | Easy Learn Quran Bangladesh',
    titleAr: 'آراء أولياء الأمور والطلاب | Easy Learn Quran Bangladesh',
    descriptionBn:
      'দেশ ও প্রবাসের অভিভাবক এবং শিক্ষার্থীরা Easy Learn Quran Bangladesh-এর অনলাইন কুরআন ক্লাস সম্পর্কে কী বলেছেন পড়ুন।',
    descriptionEn:
      'Read feedback from parents and students across Bangladesh and abroad learning the Holy Quran online with Easy Learn Quran Bangladesh.',
    descriptionAr:
      'اقرأ آراء أولياء الأمور والطلاب في تجربتهم مع Easy Learn Quran Bangladesh.',
    schemaType: 'WebPage',
    changefreq: 'monthly',
    priority: '0.8',
    noscriptHeading: 'Testimonials — Easy Learn Quran Bangladesh',
    noscriptSummary:
      'Feedback shared by families and students attending 1-to-1 live Quran classes with Easy Learn Quran Bangladesh.',
    noscriptHighlights: [
      'Trusted by 300+ students worldwide since 2020',
      'Families from UK, Europe, Middle East & Bangladesh',
      'Regular parent progress visibility through dashboard',
    ],
  },
  {
    key: 'resources',
    kind: 'section',
    path: '/blog/',
    sectionId: 'resources',
    breadcrumbEn: 'Blog & Resources',
    breadcrumbBn: 'ব্লগ ও ইসলামিক শিক্ষাসামগ্রী',
    titleBn: 'ব্লগ ও ইসলামিক শিক্ষাসামগ্রী | Easy Learn Quran Bangladesh',
    titleEn: 'Blog & Islamic Learning Resources | Easy Learn Quran Bangladesh',
    titleAr: 'المدونة والمصادر الإسلامية | Easy Learn Quran Bangladesh',
    descriptionBn:
      'কুরআন শিক্ষা, সহিহ তাজবীদ, শিশুদের ঘরে কুরআন শেখানোর টিপস, হিফজ রিভিশন ও দৈনন্দিন মাসনূন দুআ পড়ুন আমাদের ব্লগে।',
    descriptionEn:
      'Explore Tajweed guides, parenting tips for teaching Quran at home, Hifz revision strategies, and daily Masnoon duas from Easy Learn Quran Bangladesh.',
    descriptionAr:
      'مقالات وإرشادات في التجويد وحفظ القرآن والأدعية اليومية من Easy Learn Quran Bangladesh.',
    schemaType: 'Blog',
    changefreq: 'weekly',
    priority: '0.85',
    noscriptHeading: 'Blog & Islamic Learning Resources — Easy Learn Quran Bangladesh',
    noscriptSummary:
      'Helpful articles on Quran learning, Makharij, Tajweed, Hifz retention, parenting children abroad, and essential daily duas.',
    noscriptHighlights: [
      'The Importance of Learning the Holy Quran',
      'Benefits of Learning Quran with Tajweed & Makharij',
      'How to Teach Children Quran at Home',
      '5 Essential Daily Masnoon Duas',
    ],
  },
  {
    key: 'contact',
    kind: 'section',
    path: '/contact/',
    sectionId: 'contact',
    breadcrumbEn: 'Contact Us',
    breadcrumbBn: 'যোগাযোগ',
    titleBn: 'যোগাযোগ করুন | Easy Learn Quran Bangladesh',
    titleEn: 'Contact Us | Easy Learn Quran Bangladesh',
    titleAr: 'تواصل معنا | Easy Learn Quran Bangladesh',
    descriptionBn:
      'ভর্তি, ৩ দিনের ফ্রি ট্রায়াল ক্লাস বা সময়সূচি জানতে যোগাযোগ করুন। WhatsApp: +8801518-494454, ইমেইল: easylearnquranbd@gmail.com।',
    descriptionEn:
      'Contact Easy Learn Quran Bangladesh for our 3 Days Free Trial Class, course guidance, or scheduling questions. WhatsApp: +8801518-494454.',
    descriptionAr:
      'تواصل مع Easy Learn Quran Bangladesh عبر واتساب +8801518-494454 أو البريد الإلكتروني easylearnquranbd@gmail.com.',
    schemaType: 'ContactPage',
    changefreq: 'monthly',
    priority: '0.85',
    noscriptHeading: 'Contact Us — Easy Learn Quran Bangladesh',
    noscriptSummary:
      'Reach our academy team for inquiries regarding online Quran courses, our 3 Days Free Trial Class, schedules, and admissions.',
    noscriptHighlights: [
      'WhatsApp & Helpline: +8801518-494454',
      'Email: easylearnquranbd@gmail.com',
      'Facebook: https://www.facebook.com/Easylearnquranbd',
    ],
  },
  {
    key: 'faq',
    kind: 'section',
    path: '/faq/',
    sectionId: 'faq',
    breadcrumbEn: 'FAQ',
    breadcrumbBn: 'সচরাচর জিজ্ঞাসা',
    titleBn: 'সচরাচর জিজ্ঞাসিত প্রশ্ন (FAQ) | Easy Learn Quran Bangladesh',
    titleEn: 'Frequently Asked Questions | Easy Learn Quran Bangladesh',
    titleAr: 'الأسئلة الشائعة | Easy Learn Quran Bangladesh',
    descriptionBn:
      'অনলাইন কুরআন ক্লাসের সময়সূচি, হাদিয়া, বোনদের পৃথক শিক্ষক, মিস হওয়া ক্লাস ও ভর্তি প্রক্রিয়া সম্পর্কে সাধারণ প্রশ্নের উত্তর।',
    descriptionEn:
      'Find clear answers to common questions about online Quran class schedules, time zones, female teachers, fees, make-up classes, and admission.',
    descriptionAr:
      'إجابات واضحة عن الأسئلة الشائعة حول مواعيد الدروس والرسوم والتسجيل في Easy Learn Quran Bangladesh.',
    schemaType: 'WebPage',
    changefreq: 'monthly',
    priority: '0.8',
    noscriptHeading: 'Frequently Asked Questions — Easy Learn Quran Bangladesh',
    noscriptSummary:
      'Clear answers for parents and students about time zone flexibility, fee discussion, separate male/female faculty, missed sessions, and enrollment.',
    noscriptHighlights: [
      'International time zones across UK, USA, Canada, Europe & Middle East',
      'Separate male and female instructors',
      '3 Days Free Trial Class before enrolling',
    ],
  },
  {
    key: 'how-it-works',
    kind: 'section',
    path: '/how-classes-work/',
    sectionId: 'how-it-works',
    breadcrumbEn: 'How Classes Work',
    breadcrumbBn: 'যেভাবে ক্লাস হয়',
    titleBn: 'যেভাবে আমাদের অনলাইন ক্লাস হয় | Easy Learn Quran Bangladesh',
    titleEn: 'How Classes Work | Easy Learn Quran Bangladesh',
    titleAr: 'كيف تُقدَّم الدروس | Easy Learn Quran Bangladesh',
    descriptionBn:
      '৩ দিনের ফ্রি ট্রায়াল ক্লাস বুকিং থেকে শুরু করে ১-টু-১ লাইভ ক্লাস, রুটিন ও প্রোগ্রেস ট্র্যাকিং—সহজ ধাপে জানুন আমাদের ক্লাস পরিচালনার পদ্ধতি।',
    descriptionEn:
      'See step-by-step how online Quran classes work at Easy Learn Quran Bangladesh: 3 Days Free Trial Class, assessment, teacher assignment, live sessions, and progress reviews.',
    descriptionAr:
      'تعرف على خطوات بدء دروس القرآن المباشرة عبر الإنترنت من الحصة التجريبية حتى متابعة التقدم.',
    schemaType: 'WebPage',
    changefreq: 'monthly',
    priority: '0.85',
    noscriptHeading: 'How Classes Work — Easy Learn Quran Bangladesh',
    noscriptSummary:
      'Five simple steps: book a 3 Days Free Trial Class, discuss learning needs, get matched with a teacher, attend live 1-to-1 classes, and review progress regularly.',
    noscriptHighlights: [
      'Live classroom schedule with global timezone converter',
      'Dedicated 1-to-1 attention every lesson',
      'Continuous attendance & recitation monitoring',
    ],
  },
  {
    key: 'methodology',
    kind: 'section',
    path: '/teaching-method/',
    sectionId: 'methodology',
    breadcrumbEn: 'Our Teaching Method',
    breadcrumbBn: 'শিক্ষাদান পদ্ধতি',
    titleBn: 'আমাদের শিক্ষাদান পদ্ধতি | Easy Learn Quran Bangladesh',
    titleEn: 'Our Teaching Method | Easy Learn Quran Bangladesh',
    titleAr: 'منهجية التعليم | Easy Learn Quran Bangladesh',
    descriptionBn:
      'মাখরাজ, তাজবীদ অনুশীলন, ধাপে ধাপে সবক-সাত সবক-আমুখতা ও শিশু-বান্ধব ১-টু-১ অনলাইন পাঠদান পদ্ধতি সম্পর্কে জানুন।',
    descriptionEn:
      'Learn about our patient, structured 1-to-1 Quran teaching method combining accurate Makharij, applied Tajweed, revision cycles, and child-friendly pacing.',
    descriptionAr:
      'تعرّف على منهجية Easy Learn Quran Bangladesh في تعليم المخارج والتجويد والمراجعة المنتظمة.',
    schemaType: 'WebPage',
    changefreq: 'monthly',
    priority: '0.8',
    noscriptHeading: 'Our Teaching Method — Easy Learn Quran Bangladesh',
    noscriptSummary:
      'Personalized pacing, live articulation correction, structured Sabaq–Sabqi–Manzil revision, and regular encouragement tailored to every age group.',
    noscriptHighlights: [
      'Accurate Makharij and Tarteel practice',
      'Child-friendly, encouraging instruction',
      'Parent visibility into lesson milestones',
    ],
  },
  {
    key: 'student-progress',
    kind: 'section',
    path: '/student-progress/',
    sectionId: 'student-progress',
    breadcrumbEn: 'Student Progress',
    breadcrumbBn: 'শিক্ষার্থীদের অগ্রগতি',
    titleBn: 'শিক্ষার্থীদের অগ্রগতি ও ড্যাশবোর্ড | Easy Learn Quran Bangladesh',
    titleEn: 'Student Progress Tracking | Easy Learn Quran Bangladesh',
    titleAr: 'متابعة تقدم الطلاب | Easy Learn Quran Bangladesh',
    descriptionBn:
      'উপস্থিতি, তাজবীদ স্কোর, সম্পন্ন পাঠ, হিফজ অগ্রগতি ও শিক্ষকের মন্তব্য এক ড্যাশবোর্ডে দেখুন Easy Learn Quran Bangladesh-এ।',
    descriptionEn:
      'Discover how parents and students track attendance, completed lessons, Tajweed progress, memorization milestones, and teacher remarks online.',
    descriptionAr:
      'تابع الحضور والدروس المكتملة وتقدم التجويد والحفظ وملاحظات المعلم عبر الإنترنت.',
    schemaType: 'WebPage',
    changefreq: 'monthly',
    priority: '0.75',
    noscriptHeading: 'Student Progress Tracking — Easy Learn Quran Bangladesh',
    noscriptSummary:
      'Every enrolled student has a private dashboard showing current Surah, lesson completion, attendance, Tajweed feedback, and teacher remarks.',
    noscriptHighlights: [
      'Private owner-only dashboard access',
      'Transparent updates for parents and guardians',
      'Clear daily revision tracking',
    ],
  },
  {
    key: 'gallery',
    kind: 'section',
    path: '/gallery/',
    sectionId: 'gallery',
    breadcrumbEn: 'Photo & Video Gallery',
    breadcrumbBn: 'ছবি ও ভিডিও গ্যালারি',
    titleBn: 'ছবি ও ভিডিও গ্যালারি | Easy Learn Quran Bangladesh',
    titleEn: 'Photo & Video Gallery | Easy Learn Quran Bangladesh',
    titleAr: 'معرض الصور والفيديو | Easy Learn Quran Bangladesh',
    descriptionBn:
      'Easy Learn Quran Bangladesh-এর অনলাইন ক্লাসরুম পরিবেশ, স্টুডেন্ট ড্যাশবোর্ড ও পরিচিতিমূলক ছবি ও ভিডিও দেখুন।',
    descriptionEn:
      'Browse photos and orientation videos showcasing our online Quran classroom environment, student portal, and academy identity.',
    descriptionAr:
      'تصفح صور ومقاطع تعريفية عن بيئة التعلم المباشر في Easy Learn Quran Bangladesh.',
    schemaType: 'CollectionPage',
    changefreq: 'monthly',
    priority: '0.7',
    noscriptHeading: 'Photo & Video Gallery — Easy Learn Quran Bangladesh',
    noscriptSummary:
      'Visual glimpse into our 1-to-1 online learning setup, student progress portal, and academy introduction.',
    noscriptHighlights: [
      '1-to-1 live Quran learning environment',
      'Digital student progress dashboard preview',
      'Orientation video resources',
    ],
  },
  {
    key: 'join-us',
    kind: 'section',
    path: '/join-us/',
    sectionId: 'join-us',
    breadcrumbEn: 'Join Our Academy',
    breadcrumbBn: 'আমাদের সঙ্গে যুক্ত হোন',
    titleBn: 'শিক্ষক ও স্বেচ্ছাসেবক হিসেবে যুক্ত হোন | Easy Learn Quran Bangladesh',
    titleEn: 'Join Our Academy | Easy Learn Quran Bangladesh',
    titleAr: 'انضم إلى أكاديميتنا | Easy Learn Quran Bangladesh',
    descriptionBn:
      'অভিজ্ঞ হাফেজ, কারী, আলেম ও মুয়াল্লিমা শিক্ষিকা হিসেবে Easy Learn Quran Bangladesh-এর অনলাইন টিমে যুক্ত হতে আবেদন করুন।',
    descriptionEn:
      'Apply to join Easy Learn Quran Bangladesh as a qualified male teacher, female Muallimah, volunteer, or community coordinator.',
    descriptionAr:
      'قدّم طلبك للانضمام إلى فريق المعلمين أو المعلمات في Easy Learn Quran Bangladesh.',
    schemaType: 'WebPage',
    changefreq: 'monthly',
    priority: '0.75',
    noscriptHeading: 'Join Our Academy — Easy Learn Quran Bangladesh',
    noscriptSummary:
      'Submit your teaching qualifications, experience, and preferred hours to apply for our growing online academy team.',
    noscriptHighlights: [
      'Male & female Quran teacher applications',
      'Volunteer & community support roles',
      'Applications reviewed securely by admin',
    ],
  },
  {
    key: 'admission',
    kind: 'section',
    path: '/admission/',
    sectionId: 'admission',
    breadcrumbEn: 'Student Admission',
    breadcrumbBn: 'অনলাইন ভর্তি',
    titleBn: 'অনলাইন ভর্তি আবেদন | Easy Learn Quran Bangladesh',
    titleEn: 'Student Admission | Easy Learn Quran Bangladesh',
    titleAr: 'طلب التسجيل الإلكتروني | Easy Learn Quran Bangladesh',
    descriptionBn:
      'নূরানী কায়দা, তাজবীদ, হিফজ, ইসলামিক স্টাডিজ বা আরবি ভাষা কোর্সে অনলাইনে ভর্তি আবেদন করুন Easy Learn Quran Bangladesh-এ।',
    descriptionEn:
      'Complete your online student admission form for 1-to-1 Quran classes at Easy Learn Quran Bangladesh and track approval securely in your dashboard.',
    descriptionAr:
      'أكمل طلب التسجيل الإلكتروني في دورات القرآن الكريم في Easy Learn Quran Bangladesh.',
    schemaType: 'WebPage',
    changefreq: 'weekly',
    priority: '0.9',
    noscriptHeading: 'Student Admission — Easy Learn Quran Bangladesh',
    noscriptSummary:
      'Enroll online in our 1-to-1 live Quran programs by submitting guardian, student, country, timezone, and course selection details.',
    noscriptHighlights: [
      'Private student dashboard created upon enrollment',
      'Admin reviews and confirms teacher & schedule',
      'WhatsApp support: +8801518-494454',
    ],
  },

  // ========================
  // B. Course Detail Pages (5)
  // ========================
  {
    key: 'course-noorani-qaida',
    kind: 'course-detail',
    slug: 'noorani-qaida',
    path: '/courses/noorani-qaida/',
    sectionId: 'courses',
    parentPath: '/courses/',
    parentEn: 'Courses',
    parentBn: 'কোর্সসমূহ',
    breadcrumbEn: 'Noorani Qaida',
    breadcrumbBn: 'নূরানী কায়দা',
    titleBn: 'নূরানী কায়দা অনলাইন কোর্স | Easy Learn Quran Bangladesh',
    titleEn: 'Noorani Qaida Online Course | Easy Learn Quran Bangladesh',
    titleAr: 'دورة القاعدة النورانية | Easy Learn Quran Bangladesh',
    descriptionBn:
      'শিশু ও নতুনদের জন্য ১-টু-১ লাইভ নূরানী কায়দা ও মাখরাজ কোর্স। আরবি হরফ পরিচয় থেকে সহিহ কুরআন পড়ার শক্ত ভিত্তি গড়ুন।',
    descriptionEn:
      'Learn Noorani Qaida online with 1-to-1 live classes from Bangladesh. Master Arabic letters, Makharij, vowels, and joining rules—ideal for kids and beginners.',
    descriptionAr:
      'تعلّم القاعدة النورانية ومخارج الحروف مباشرة عبر الإنترنت بنظام ١-١ للأطفال والمبتدئين.',
    schemaType: 'WebPage',
    changefreq: 'monthly',
    priority: '0.9',
    noscriptHeading: 'Noorani Qaida Online Course — Easy Learn Quran Bangladesh',
    noscriptSummary:
      'Step-by-step foundational course teaching Arabic alphabet recognition, Makharij, Harakat, Tanween, Sukoon, and Tashdeed for children and adult beginners.',
    noscriptHighlights: [
      '1-to-1 live online classes for kids & adults',
      'Gentle, patient teacher pacing',
      'Direct pathway to Quran with Tajweed',
    ],
  },
  {
    key: 'course-quran-with-tajweed',
    kind: 'course-detail',
    slug: 'quran-with-tajweed',
    path: '/courses/quran-with-tajweed/',
    sectionId: 'courses',
    parentPath: '/courses/',
    parentEn: 'Courses',
    parentBn: 'কোর্সসমূহ',
    breadcrumbEn: 'Quran with Tajweed',
    breadcrumbBn: 'তাজবীদসহ কুরআন',
    titleBn: 'সহিহ তাজবীদসহ কুরআন শিক্ষা কোর্স | Easy Learn Quran Bangladesh',
    titleEn: 'Online Quran with Tajweed Course | Easy Learn Quran Bangladesh',
    titleAr: 'دورة تلاوة القرآن بالتجويد | Easy Learn Quran Bangladesh',
    descriptionBn:
      'মাখরাজ, সিফাত, গুন্নাহ, ইদগাম, ইখফা ও মাদ্দের ব্যবহারিক প্রয়োগসহ সম্পূর্ণ কুরআন শুদ্ধভাবে তিলাওয়াত শিখুন ১-টু-১ লাইভ ক্লাসে।',
    descriptionEn:
      'Improve your Quran recitation with applied Tajweed rules in live 1-to-1 classes. Learn Makharij, Sifaat, Noon/Meem Sakinah, Madd, and Waqf rules.',
    descriptionAr:
      'أتقن تلاوة القرآن الكريم بأحكام التجويد العملية في حصص فردية مباشرة.',
    schemaType: 'WebPage',
    changefreq: 'monthly',
    priority: '0.9',
    noscriptHeading: 'Quran with Tajweed Course — Easy Learn Quran Bangladesh',
    noscriptSummary:
      'Practical Nazera and Tajweed curriculum focused on accurate, calm, and fluent Quran recitation for children, brothers, and sisters worldwide.',
    noscriptHighlights: [
      'Live verse-by-verse correction',
      'Applied Tajweed without overwhelming jargon',
      'Separate male and female instructors',
    ],
  },
  {
    key: 'course-hifz-ul-quran',
    kind: 'course-detail',
    slug: 'hifz-ul-quran',
    path: '/courses/hifz-ul-quran/',
    sectionId: 'courses',
    parentPath: '/courses/',
    parentEn: 'Courses',
    parentBn: 'কোর্সসমূহ',
    breadcrumbEn: 'Hifz-ul-Quran',
    breadcrumbBn: 'হিফজুল কুরআন',
    titleBn: 'অনলাইন হিফজুল কুরআন কোর্স | Easy Learn Quran Bangladesh',
    titleEn: 'Online Hifz-ul-Quran Classes | Easy Learn Quran Bangladesh',
    titleAr: 'دورة حفظ القرآن الكريم | Easy Learn Quran Bangladesh',
    descriptionBn:
      'দৈনিক সবক, সাত সবক ও আমুখতা রিভিশন পদ্ধতিতে জুয আম্মা ও পূর্ণাঙ্গ কুরআন হিফজ করুন অভিজ্ঞ হাফেজ শিক্ষকের ১-টু-১ তত্ত্বাবধানে।',
    descriptionEn:
      'Structured online Hifz-ul-Quran classes using the proven Sabaq, Sabqi, and Manzil revision system with progress tracking for kids and adults.',
    descriptionAr:
      'برنامج حفظ القرآن الكريم عبر الإنترنت بنظام السبك والمراجعة اليومية ومتابعة التقدم.',
    schemaType: 'WebPage',
    changefreq: 'monthly',
    priority: '0.9',
    noscriptHeading: 'Online Hifz-ul-Quran Classes — Easy Learn Quran Bangladesh',
    noscriptSummary:
      'Flexible memorization plans for Juz Amma, selected Surahs, or full Quran memorization guided by dedicated teachers with structured revision cycles.',
    noscriptHighlights: [
      'Classical Sabaq–Sabqi–Manzil revision method',
      'Individual pace based on school/work schedule',
      'Parent progress updates via dashboard',
    ],
  },
  {
    key: 'course-islamic-studies',
    kind: 'course-detail',
    slug: 'islamic-studies',
    path: '/courses/islamic-studies/',
    sectionId: 'courses',
    parentPath: '/courses/',
    parentEn: 'Courses',
    parentBn: 'কোর্সসমূহ',
    breadcrumbEn: 'Islamic Studies',
    breadcrumbBn: 'ইসলামিক স্টাডিজ',
    titleBn: 'ইসলামিক স্টাডিজ ও মাসায়েল কোর্স | Easy Learn Quran Bangladesh',
    titleEn: 'Islamic Studies for Kids & Adults | Easy Learn Quran Bangladesh',
    titleAr: 'دورة الدراسات الإسلامية | Easy Learn Quran Bangladesh',
    descriptionBn:
      'নামায, ওযু, কালিমা, দৈনন্দিন মাসনূন দুআ, মৌলিক আকীদা ও ইসলামী আদব-আখলাক শিখুন শিশু ও বড়দের জন্য সহজ অনলাইন কোর্সে।',
    descriptionEn:
      'Essential Islamic Studies online covering Aqeedah basics, Wudu, Salah, daily Masnoon duas, Seerah stories, and Islamic manners for families worldwide.',
    descriptionAr:
      'تعلم أساسيات العقيدة والطهارة والصلاة والأدعية اليومية والآداب الإسلامية عبر الإنترنت.',
    schemaType: 'WebPage',
    changefreq: 'monthly',
    priority: '0.85',
    noscriptHeading: 'Islamic Studies Course — Easy Learn Quran Bangladesh',
    noscriptSummary:
      'Practical, age-appropriate Islamic education designed especially for children and families growing up in Bangladesh, UK, USA, Canada, and Europe.',
    noscriptHighlights: [
      'Wudu, Salah & daily worship essentials',
      'Kalimahs, short Surahs & Masnoon duas',
      'Respectful character (Adab & Akhlaq)',
    ],
  },
  {
    key: 'course-arabic-language',
    kind: 'course-detail',
    slug: 'arabic-language',
    path: '/courses/arabic-language/',
    sectionId: 'courses',
    parentPath: '/courses/',
    parentEn: 'Courses',
    parentBn: 'কোর্সসমূহ',
    breadcrumbEn: 'Arabic Language',
    breadcrumbBn: 'আরবি ভাষা',
    titleBn: 'অনলাইন আরবি ভাষা শিক্ষা কোর্স | Easy Learn Quran Bangladesh',
    titleEn: 'Online Arabic Language Classes | Easy Learn Quran Bangladesh',
    titleAr: 'دورة اللغة العربية | Easy Learn Quran Bangladesh',
    descriptionBn:
      'কুরআনের ভাষা বুঝতে ও সহজ আরবি পড়া-লেখা শিখতে ১-টু-১ লাইভ অনলাইন আরবি ভাষা কোর্স—নতুন ও মধ্যম স্তরের শিক্ষার্থীদের জন্য।',
    descriptionEn:
      'Build reading, vocabulary, and foundational Quranic Arabic comprehension through personalized 1-to-1 online Arabic language classes for beginners.',
    descriptionAr:
      'تعلم أساسيات قراءة اللغة العربية وفهم مفردات القرآن الكريم في حصص فردية مباشرة.',
    schemaType: 'WebPage',
    changefreq: 'monthly',
    priority: '0.85',
    noscriptHeading: 'Online Arabic Language Classes — Easy Learn Quran Bangladesh',
    noscriptSummary:
      'Beginner-friendly Arabic course introducing core Quranic vocabulary, sentence patterns, reading fluency, and basic grammar for practical understanding.',
    noscriptHighlights: [
      'High-frequency Quranic Arabic vocabulary',
      'Reading & foundational comprehension',
      'Step-by-step live exercises with your teacher',
    ],
  },
  {
    key: 'course-women-quran-masail',
    kind: 'course-detail',
    slug: 'women-quran-masail',
    path: '/courses/women-quran-masail/',
    sectionId: 'courses',
    parentPath: '/courses/',
    parentEn: 'Courses',
    parentBn: 'কোর্সসমূহ',
    breadcrumbEn: 'Sisters Special Quran & Daily Masail',
    breadcrumbBn: 'মহিলা ও বোনদের বিশেষ কুরআন ও মাসায়েল ব্যাচ',
    titleBn: 'মহিলা ও বোনদের বিশেষ কুরআন ও মাসায়েল ব্যাচ | Easy Learn Quran Bangladesh',
    titleEn: 'Sisters Special Quran & Daily Masail | Easy Learn Quran Bangladesh',
    titleAr: 'دورة القرآن والمسائل الخاصة بالأخوات | Easy Learn Quran Bangladesh',
    descriptionBn:
      'অভিজ্ঞ মুয়াল্লিমা শিক্ষিকার তত্ত্বাবধানে পর্দার সাথে শুদ্ধ কুরআন তিলাওয়াত, নামাযের মাসায়েল এবং প্রয়োজনীয় দোয়া শিক্ষা।',
    descriptionEn:
      'Dedicated sisters-only live online batch under experienced female Muallimah teachers for accurate Quran recitation, Salah rulings, and essential daily duas.',
    descriptionAr:
      'مجموعة خاصة بالأخوات بإشراف معلمات متخصصات في التلاوة والمسائل والأدعية اليومية.',
    schemaType: 'WebPage',
    changefreq: 'monthly',
    priority: '0.9',
    noscriptHeading: 'মহিলা ও বোনদের বিশেষ কুরআন ও মাসায়েল ব্যাচ — Easy Learn Quran Bangladesh',
    noscriptSummary:
      'অভিজ্ঞ মুয়াল্লিমা শিক্ষিকার তত্ত্বাবধানে পর্দার সাথে শুদ্ধ কুরআন তিলাওয়াত, নামাযের মাসায়েল এবং প্রয়োজনীয় দোয়া শিক্ষা।',
    noscriptHighlights: [
      'অভিজ্ঞ মুয়াল্লিমা শিক্ষিকার তত্ত্বাবধানে পৃথক ও পর্দাপূর্ণ পরিবেশ',
      'শুদ্ধ কুরআন তিলাওয়াত, নামাযের মাসায়েল ও প্রয়োজনীয় দোয়া শিক্ষা',
      '৩ দিনের ফ্রি ট্রায়াল ক্লাস (সময় আলোচনা সাপেক্ষে)',
    ],
  },
  {
    key: 'course-children-noorani-kalima-dua',
    kind: 'course-detail',
    slug: 'children-noorani-kalima-dua',
    path: '/courses/children-noorani-kalima-dua/',
    sectionId: 'courses',
    parentPath: '/courses/',
    parentEn: 'Courses',
    parentBn: 'কোর্সসমূহ',
    breadcrumbEn: 'Kids Noorani, Kalima & Daily Duas',
    breadcrumbBn: 'শিশু-কিশোর নূরানী, কালিমা ও দোয়া ব্যাচ',
    titleBn: 'শিশু-কিশোর নূরানী, কালিমা ও দোয়া ব্যাচ | Easy Learn Quran Bangladesh',
    titleEn: 'Kids Noorani, Kalima & Daily Duas | Easy Learn Quran Bangladesh',
    titleAr: 'دورة الأطفال في القاعدة والأدعية اليومية | Easy Learn Quran Bangladesh',
    descriptionBn:
      'প্রবাসী ও দেশি শিশুদের উপযোগী যত্নশীল পরিবেশে আরবি হরফ, ছোট সূরা, ৬ কালিমা, ওযু-নামায ও ইসলামী আদব শিক্ষা।',
    descriptionEn:
      'Gentle online batch for children in Bangladesh and abroad covering Arabic letters, short Surahs, 6 Kalimahs, Wudu-Salah basics, and Islamic manners.',
    descriptionAr:
      'منهج لطيف ومشوق للأطفال يشمل الحروف وقصار السور والكلمات الست والوضوء والصلاة والآداب الإسلامية.',
    schemaType: 'WebPage',
    changefreq: 'monthly',
    priority: '0.9',
    noscriptHeading: 'শিশু-কিশোর নূরানী, কালিমা ও দোয়া ব্যাচ — Easy Learn Quran Bangladesh',
    noscriptSummary:
      'প্রবাসী ও দেশি শিশুদের উপযোগী যত্নশীল পরিবেশে আরবি হরফ, ছোট সূরা, ৬ কালিমা, ওযু-নামায ও ইসলামী আদব শিক্ষা।',
    noscriptHighlights: [
      'প্রবাসী ও দেশি শিশুদের উপযোগী যত্নশীল ১-টু-১ পরিবেশ',
      'আরবি হরফ, ছোট সূরা, ৬ কালিমা, ওযু-নামায ও ইসলামী আদব শিক্ষা',
      '৩ দিনের ফ্রি ট্রায়াল ক্লাস (সময় আলোচনা সাপেক্ষে)',
    ],
  },

  // ========================
  // C. Policy Pages (5)
  // ========================
  {
    key: 'policy-payment-refund',
    kind: 'policy',
    slug: 'payment-refund',
    path: '/payment-refund-policy/',
    sectionId: 'policies',
    breadcrumbEn: 'Payment & Refund Policy',
    breadcrumbBn: 'পেমেন্ট ও অর্থ ফেরত নীতিমালা',
    titleBn: 'পেমেন্ট ও অর্থ ফেরত নীতিমালা | Easy Learn Quran Bangladesh',
    titleEn: 'Payment & Refund Policy | Easy Learn Quran Bangladesh',
    titleAr: 'سياسة الدفع والاسترداد | Easy Learn Quran Bangladesh',
    descriptionBn:
      'Easy Learn Quran Bangladesh-এর মাসিক হাদিয়া নির্ধারণ, পরিশোধ পদ্ধতি এবং অর্থ ফেরত সংক্রান্ত স্বচ্ছ নীতিমালা।',
    descriptionEn:
      'Read the clear Payment & Refund Policy of Easy Learn Quran Bangladesh covering monthly hadiya arrangement, payment channels, and refund eligibility.',
    descriptionAr:
      'اقرأ سياسة الدفع والاسترداد الخاصة بـ Easy Learn Quran Bangladesh.',
    schemaType: 'WebPage',
    changefreq: 'monthly',
    priority: '0.4',
    noscriptHeading: 'Payment & Refund Policy — Easy Learn Quran Bangladesh',
    noscriptSummary:
      'Transparent rules on how monthly hadiya is discussed, paid, paused, or refunded for unused lessons.',
    noscriptHighlights: ['No hidden charges', 'Unused advance hadiya review process'],
  },
  {
    key: 'policy-privacy',
    kind: 'policy',
    slug: 'privacy',
    path: '/privacy-policy/',
    sectionId: 'policies',
    breadcrumbEn: 'Privacy Policy',
    breadcrumbBn: 'গোপনীয়তা নীতিমালা',
    titleBn: 'গোপনীয়তা নীতিমালা | Easy Learn Quran Bangladesh',
    titleEn: 'Privacy Policy | Easy Learn Quran Bangladesh',
    titleAr: 'سياسة الخصوصية | Easy Learn Quran Bangladesh',
    descriptionBn:
      'শিক্ষার্থী ও অভিভাবকদের ব্যক্তিগত তথ্যের নিরাপত্তা ও গোপনীয়তা রক্ষায় Easy Learn Quran Bangladesh-এর প্রতিশ্রুতি।',
    descriptionEn:
      'Learn how Easy Learn Quran Bangladesh collects, protects, and strictly safeguards student, parent, and applicant personal information.',
    descriptionAr:
      'تعرّف على سياسة الخصوصية وحماية البيانات في Easy Learn Quran Bangladesh.',
    schemaType: 'WebPage',
    changefreq: 'monthly',
    priority: '0.4',
    noscriptHeading: 'Privacy Policy — Easy Learn Quran Bangladesh',
    noscriptSummary:
      'Personal information submitted through forms is protected behind role-based security rules and never sold or shared with advertisers.',
    noscriptHighlights: ['Zero third-party data selling', 'Role-based dashboard security'],
  },
  {
    key: 'policy-terms',
    kind: 'policy',
    slug: 'terms',
    path: '/terms-and-conditions/',
    sectionId: 'policies',
    breadcrumbEn: 'Terms & Conditions',
    breadcrumbBn: 'ব্যবহারের শর্তাবলি',
    titleBn: 'ব্যবহারের শর্তাবলি | Easy Learn Quran Bangladesh',
    titleEn: 'Terms & Conditions | Easy Learn Quran Bangladesh',
    titleAr: 'الشروط والأحكام | Easy Learn Quran Bangladesh',
    descriptionBn:
      'Easy Learn Quran Bangladesh-এর ওয়েবসাইট, ড্যাশবোর্ড ও লাইভ অনলাইন ক্লাসে অংশগ্রহণের সাধারণ শর্তাবলি।',
    descriptionEn:
      'Review the Terms & Conditions governing the use of Easy Learn Quran Bangladesh website, student portal, learning materials, and live classes.',
    descriptionAr:
      'اطّلع على الشروط والأحكام الخاصة باستخدام موقع ومنصة Easy Learn Quran Bangladesh.',
    schemaType: 'WebPage',
    changefreq: 'monthly',
    priority: '0.4',
    noscriptHeading: 'Terms & Conditions — Easy Learn Quran Bangladesh',
    noscriptSummary:
      'Guidelines covering respectful classroom conduct, account confidentiality, and personal use of academy learning resources.',
    noscriptHighlights: ['Islamic adab & punctuality', 'Personal account responsibility'],
  },
  {
    key: 'policy-child-protection',
    kind: 'policy',
    slug: 'child-safety',
    path: '/child-protection-policy/',
    sectionId: 'policies',
    breadcrumbEn: 'Child Protection Policy',
    breadcrumbBn: 'শিশু সুরক্ষা নীতিমালা',
    titleBn: 'শিশু সুরক্ষা নীতিমালা | Easy Learn Quran Bangladesh',
    titleEn: 'Child Protection Policy | Easy Learn Quran Bangladesh',
    titleAr: 'سياسة حماية الطفل | Easy Learn Quran Bangladesh',
    descriptionBn:
      'শিশু-কিশোর শিক্ষার্থীদের জন্য নিরাপদ, সম্মানজনক ও অভিভাবক-সচেতন অনলাইন কুরআন শিক্ষার সুরক্ষা নীতিমালা।',
    descriptionEn:
      'Our Child Protection Policy outlines parental oversight, verified instructors, official communication channels, and zero-tolerance safety standards.',
    descriptionAr:
      'تعرّف على معايير حماية الأطفال وسلامة البيئة التعليمية في Easy Learn Quran Bangladesh.',
    schemaType: 'WebPage',
    changefreq: 'monthly',
    priority: '0.5',
    noscriptHeading: 'Child Protection Policy — Easy Learn Quran Bangladesh',
    noscriptSummary:
      'Dedicated standards keeping online Quran learning respectful, transparent, and safe for children under parental awareness.',
    noscriptHighlights: ['Parental involvement encouraged', 'Official academy communication channels'],
  },
  {
    key: 'policy-class-cancellation',
    kind: 'policy',
    slug: 'cancellation',
    path: '/class-cancellation-policy/',
    sectionId: 'policies',
    breadcrumbEn: 'Class Cancellation Policy',
    breadcrumbBn: 'ক্লাস বাতিল ও পুনঃনির্ধারণ নীতিমালা',
    titleBn: 'ক্লাস বাতিল ও পুনঃনির্ধারণ নীতিমালা | Easy Learn Quran Bangladesh',
    titleEn: 'Class Cancellation Policy | Easy Learn Quran Bangladesh',
    titleAr: 'سياسة إلغاء وتعديل الحصص | Easy Learn Quran Bangladesh',
    descriptionBn:
      'ক্লাস রিশিডিউল, অনুপস্থিতি, সাময়িক বিরতি এবং মেক-আপ ক্লাস নেওয়ার ন্যায্য নিয়মাবলি Easy Learn Quran Bangladesh-এ।',
    descriptionEn:
      'Understand our fair Class Cancellation & Rescheduling Policy including advance notice expectations, make-up classes, and temporary study breaks.',
    descriptionAr:
      'اطّلع على سياسة إلغاء وإعادة جدولة الحصص في Easy Learn Quran Bangladesh.',
    schemaType: 'WebPage',
    changefreq: 'monthly',
    priority: '0.4',
    noscriptHeading: 'Class Cancellation Policy — Easy Learn Quran Bangladesh',
    noscriptSummary:
      'Clear and fair guidelines for advance notice, unannounced absences, instructor cancellations, and temporary travel or exam pauses.',
    noscriptHighlights: ['4 hours advance notice for rescheduling', 'Make-up class if cancelled by academy'],
  },

  // ========================
  // D. Blog Article Pages (5)
  // ========================
  {
    key: 'blog-importance-of-quran-learning',
    kind: 'blog-article',
    slug: 'importance-of-quran-learning',
    path: '/blog/importance-of-quran-learning/',
    sectionId: 'resources',
    parentPath: '/blog/',
    parentEn: 'Blog',
    parentBn: 'ব্লগ',
    breadcrumbEn: 'Importance of Quran Learning',
    breadcrumbBn: 'কুরআন শিক্ষার গুরুত্ব',
    titleBn: 'জীবনে পবিত্র কুরআন শিক্ষার গুরুত্ব | Easy Learn Quran Bangladesh',
    titleEn: 'Importance of Learning the Quran | Easy Learn Quran Bangladesh',
    titleAr: 'أهمية تعلم القرآن الكريم | Easy Learn Quran Bangladesh',
    descriptionBn:
      'শিশু ও বড়দের দৈনন্দিন জীবনে সহিহ কুরআন শিক্ষা কেন অপরিহার্য এবং ব্যস্ত প্রবাস জীবনে তা কীভাবে শুরু করবেন জানুন।',
    descriptionEn:
      'Discover why learning the Holy Quran matters for children and adults today, and how online 1-to-1 classes help families stay connected worldwide.',
    descriptionAr:
      'تعرّف على أهمية تعلم القرآن الكريم للأطفال والكبار وكيفية المواظبة عليه من المنزل.',
    schemaType: 'BlogPosting',
    changefreq: 'monthly',
    priority: '0.75',
    noscriptHeading: 'The Importance of Learning the Holy Quran',
    noscriptSummary:
      'Practical reflection on why consistent Quran study nurtures faith, character, and calm family routines for Muslims in Bangladesh and abroad.',
    noscriptHighlights: ['Spiritual grounding for children abroad', 'Flexible 1-to-1 learning from home'],
  },
  {
    key: 'blog-benefits-of-learning-quran-with-tajweed',
    kind: 'blog-article',
    slug: 'benefits-of-learning-quran-with-tajweed',
    path: '/blog/benefits-of-learning-quran-with-tajweed/',
    sectionId: 'resources',
    parentPath: '/blog/',
    parentEn: 'Blog',
    parentBn: 'ব্লগ',
    breadcrumbEn: 'Benefits of Tajweed & Makharij',
    breadcrumbBn: 'তাজবীদ ও মাখরাজের গুরুত্ব',
    titleBn: 'সহিহ তাজবীদ ও মাখরাজ শিক্ষার গুরুত্ব | Easy Learn Quran Bangladesh',
    titleEn: 'Benefits of Learning Quran with Tajweed | Easy Learn Quran Bangladesh',
    titleAr: 'فوائد تعلم القرآن بالتجويد | Easy Learn Quran Bangladesh',
    descriptionBn:
      'আরবি ২৯টি হরফের সঠিক মাখরাজ ও তাজবীদ না জানলে অর্থ বদলে যেতে পারে। জানুন তাজবীদসহ কুরআন পড়ার উপকারিতা ও ৫টি কৌশল।',
    descriptionEn:
      'Learn the benefits of reciting the Holy Quran with proper Tajweed and Makharij, and five practical steps to strengthen pronunciation daily.',
    descriptionAr:
      'تعرّف على فوائد تلاوة القرآن بالتجويد ومخارج الحروف الصحيحة.',
    schemaType: 'BlogPosting',
    changefreq: 'monthly',
    priority: '0.75',
    noscriptHeading: 'The Foundation of Accurate Recitation: Importance of Makharij & Tajweed',
    noscriptSummary:
      'Five practical ways to master throat letters, heavy vs. light letters, and calm Tarteel recitation with live teacher feedback.',
    noscriptHighlights: ['Throat letters practice', 'Heavy vs. light letters'],
  },
  {
    key: 'blog-how-to-teach-children-quran-at-home',
    kind: 'blog-article',
    slug: 'how-to-teach-children-quran-at-home',
    path: '/blog/how-to-teach-children-quran-at-home/',
    sectionId: 'resources',
    parentPath: '/blog/',
    parentEn: 'Blog',
    parentBn: 'ব্লগ',
    breadcrumbEn: 'Teach Children Quran at Home',
    breadcrumbBn: 'ঘরে শিশুদের কুরআন শিক্ষা',
    titleBn: 'ঘরে বসে শিশুদের কুরআন শেখানোর ৭টি উপায় | Easy Learn Quran Bangladesh',
    titleEn: 'How to Teach Children Quran at Home | Easy Learn Quran Bangladesh',
    titleAr: 'كيف تعلّم طفلك القرآن في المنزل | Easy Learn Quran Bangladesh',
    descriptionBn:
      'ইউরোপ, যুক্তরাজ্য, আমেরিকা বা বাংলাদেশে স্কুলের পাশাপাশি সন্তানকে আনন্দের সাথে কুরআন শেখানোর ৭টি কার্যকর অভিভাবক কৌশল।',
    descriptionEn:
      'A warm, practical guide with 7 ways parents in the UK, USA, Canada, Europe, and Bangladesh can build joyful Quran habits for kids at home.',
    descriptionAr:
      'سبع نصائح عملية لأولياء الأمور لتشجيع الأطفال على تعلم القرآن الكريم في المنزل.',
    schemaType: 'BlogPosting',
    changefreq: 'monthly',
    priority: '0.75',
    noscriptHeading: '7 Practical Ways to Inspire Children to Love Quran Learning at Home',
    noscriptSummary:
      'Build a calm routine, celebrate small milestones, choose 1-to-1 guidance, and nurture Quran love gently without pressure.',
    noscriptHighlights: ['Consistent calm routine', '1-to-1 child-friendly pacing'],
  },
  {
    key: 'blog-daily-masnoon-duas-for-students',
    kind: 'blog-article',
    slug: 'daily-masnoon-duas-for-students',
    path: '/blog/daily-masnoon-duas-for-students/',
    sectionId: 'resources',
    parentPath: '/blog/',
    parentEn: 'Blog',
    parentBn: 'ব্লগ',
    breadcrumbEn: 'Daily Masnoon Duas',
    breadcrumbBn: 'দৈনন্দিন মাসনূন দুআ',
    titleBn: 'শিক্ষার্থীদের ৫টি জরুরি মাসনূন দুআ | Easy Learn Quran Bangladesh',
    titleEn: '5 Daily Masnoon Duas for Students | Easy Learn Quran Bangladesh',
    titleAr: 'خمس أدعية يومية للطلاب | Easy Learn Quran Bangladesh',
    descriptionBn:
      'জ্ঞান বৃদ্ধি, পড়াশোনা শুরু, খাবার, ঘুম ও পিতা-মাতার জন্য শিশু ও বড়দের নিয়মিত মুখস্থ করার মতো ৫টি মাসনূন দুআ।',
    descriptionEn:
      'Memorize five authentic daily Masnoon duas for beneficial knowledge, study focus, meals, sleep, and parents with Arabic text and translations.',
    descriptionAr:
      'خمس أدعية مأثورة لطلب العلم والطعام والنوم والدعاء للوالدين.',
    schemaType: 'BlogPosting',
    changefreq: 'monthly',
    priority: '0.7',
    noscriptHeading: '5 Essential Daily Masnoon Duas for Every Student',
    noscriptSummary:
      'Arabic text with Bengali and English meanings for five daily supplications every student can memorize easily.',
    noscriptHighlights: ['Dua for knowledge', 'Dua before studying', 'Dua for parents'],
  },
  {
    key: 'blog-sabaq-sabqi-manzil-hifz-method',
    kind: 'blog-article',
    slug: 'sabaq-sabqi-manzil-hifz-method',
    path: '/blog/sabaq-sabqi-manzil-hifz-method/',
    sectionId: 'resources',
    parentPath: '/blog/',
    parentEn: 'Blog',
    parentBn: 'ব্লগ',
    breadcrumbEn: 'Hifz Revision Method',
    breadcrumbBn: 'হিফজ রিভিশন পদ্ধতি',
    titleBn: 'হিফজ মনে রাখার সবক-সাত সবক-আমুখতা পদ্ধতি | Easy Learn Quran Bangladesh',
    titleEn: 'Sabaq–Sabqi–Manzil Hifz Retention Method | Easy Learn Quran Bangladesh',
    titleAr: 'طريقة السبك والمراجعة لحفظ القرآن | Easy Learn Quran Bangladesh',
    descriptionBn:
      'নতুন আয়াত মুখস্থের চেয়ে পুরোনো পড়া ধরে রাখাই হিফজের আসল সাফল্য। জানুন ৩-স্তরের সবক, সাত সবক ও আমুখতা পদ্ধতি।',
    descriptionEn:
      'Learn how the proven three-tier Sabaq, Sabqi, and Manzil cycle strengthens long-term Quran memorization for students of all ages.',
    descriptionAr:
      'كيف تحافظ على حفظ القرآن الكريم عبر نظام السبك والسبقي والمنزل.',
    schemaType: 'BlogPosting',
    changefreq: 'monthly',
    priority: '0.7',
    noscriptHeading: 'The Sabaq–Sabqi–Manzil Method for Lasting Hifz Retention',
    noscriptSummary:
      'Understand the classical three-tier revision structure that keeps memorized Surahs and Juz strong over time.',
    noscriptHighlights: ['Daily Sabaq', '7-Day Sabqi', 'Rotating Manzil'],
  },
];

/** Permanent 301 redirects from previous/alternate slugs to canonical URLs */
export const LEGACY_REDIRECTS: Record<string, string> = {
  '/about': '/about-us/',
  '/about/': '/about-us/',
  '/fees': '/course-fees/',
  '/fees/': '/course-fees/',
  '/packages': '/course-fees/',
  '/packages/': '/course-fees/',
  '/trial': '/free-trial/',
  '/trial/': '/free-trial/',
  '/join': '/join-us/',
  '/join/': '/join-us/',
  '/progress': '/student-progress/',
  '/progress/': '/student-progress/',
  '/methodology': '/teaching-method/',
  '/methodology/': '/teaching-method/',
  '/teaching-methodology': '/teaching-method/',
  '/teaching-methodology/': '/teaching-method/',
  '/routine': '/how-classes-work/',
  '/routine/': '/how-classes-work/',
  '/resources': '/blog/',
  '/resources/': '/blog/',
  '/notices': '/how-classes-work/',
  '/notices/': '/how-classes-work/',
  '/privacy': '/privacy-policy/',
  '/privacy/': '/privacy-policy/',
  '/terms': '/terms-and-conditions/',
  '/terms/': '/terms-and-conditions/',
  '/payment-refund': '/payment-refund-policy/',
  '/payment-refund/': '/payment-refund-policy/',
  '/child-safety': '/child-protection-policy/',
  '/child-safety/': '/child-protection-policy/',
  '/cancellation': '/class-cancellation-policy/',
  '/cancellation/': '/class-cancellation-policy/',
};

export const COURSE_SLUG_BY_ID: Record<string, string> = {
  'course-noorani-qaida': 'noorani-qaida',
  'course-nazera-tajweed': 'quran-with-tajweed',
  'course-hifz-quran': 'hifz-ul-quran',
  'course-sisters-batch': 'women-quran-masail',
  'course-kids-islamic': 'children-noorani-kalima-dua',
  'course-arabic-language': 'arabic-language',
};

export const POLICY_PATH_BY_SLUG: Record<string, string> = {
  'payment-refund': '/payment-refund-policy/',
  privacy: '/privacy-policy/',
  terms: '/terms-and-conditions/',
  'child-safety': '/child-protection-policy/',
  cancellation: '/class-cancellation-policy/',
};

export const ARTICLE_SLUG_BY_ID: Record<string, string> = {
  'article-importance-quran-learning': 'importance-of-quran-learning',
  'article-makharij-basics': 'benefits-of-learning-quran-with-tajweed',
  'article-kids-online-tips': 'how-to-teach-children-quran-at-home',
  'article-daily-duas': 'daily-masnoon-duas-for-students',
  'article-hifz-revision': 'sabaq-sabqi-manzil-hifz-method',
};

export function normalizePathname(rawPathname: string): string {
  const clean = (rawPathname || '/').split('?')[0].split('#')[0].trim();
  if (!clean || clean === '/') return '/';
  const withLeading = clean.startsWith('/') ? clean : `/${clean}`;
  const collapsed = withLeading.replace(/\/{2,}/g, '/');
  // Canonical form keeps trailing slash on all non-root routes
  return collapsed.endsWith('/') ? collapsed : `${collapsed}/`;
}

export function getRedirectTarget(rawPathname: string): string | null {
  const clean = (rawPathname || '/').split('?')[0].split('#')[0].trim();
  if (!clean || clean === '/') return null;
  if (LEGACY_REDIRECTS[clean]) return LEGACY_REDIRECTS[clean];
  const withSlash = normalizePathname(clean);
  if (LEGACY_REDIRECTS[withSlash]) return LEGACY_REDIRECTS[withSlash];
  // Check non-trailing-slash version of any canonical public route
  if (!clean.endsWith('/')) {
    const matched = PUBLIC_ROUTES.find((r) => r.path === withSlash);
    if (matched) return matched.path;
  }
  return null;
}

export function getRouteByPath(pathname: string): PublicRouteDef | null {
  const normalized = normalizePathname(pathname);
  return PUBLIC_ROUTES.find((route) => route.path === normalized) || null;
}

export function getRouteBySectionId(sectionId: string): PublicRouteDef | null {
  return (
    PUBLIC_ROUTES.find(
      (route) => (route.kind === 'home' || route.kind === 'section') && route.sectionId === sectionId
    ) || null
  );
}

export function getSectionHref(sectionId: string): string {
  const route = getRouteBySectionId(sectionId);
  return route ? route.path : `/#${sectionId}`;
}

export function getCourseDetailHref(courseIdOrSlug: string): string {
  const slug = COURSE_SLUG_BY_ID[courseIdOrSlug] || courseIdOrSlug;
  const route = PUBLIC_ROUTES.find((r) => r.kind === 'course-detail' && r.slug === slug);
  return route ? route.path : '/courses/';
}

export function getPolicyHref(policySlug: string): string {
  return POLICY_PATH_BY_SLUG[policySlug] || '/privacy-policy/';
}

export function getArticleHref(articleId: string): string {
  const slug = ARTICLE_SLUG_BY_ID[articleId];
  return slug ? `/blog/${slug}/` : '/blog/';
}

export function getCanonicalUrl(route: PublicRouteDef): string {
  return `${SITE_ORIGIN}${route.path}`;
}
