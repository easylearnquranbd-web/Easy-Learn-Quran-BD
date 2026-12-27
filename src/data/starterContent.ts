import type {
  Article,
  Course,
  DayOfWeek,
  FaqItem,
  FeePackage,
  GalleryItem,
  LiveClass,
  Notice,
  PolicyDoc,
  SiteSettings,
  Teacher,
  Testimonial,
} from '../types';

export const STARTER_COURSES: Course[] = [
  {
    id: 'course-noorani-qaida',
    titleBn: 'নূরানী কায়দা ও মাখরাজ শিক্ষা',
    titleEn: 'Noorani Qaida & Makharij Foundation',
    titleAr: 'القاعدة النورانية ومخارج الحروف',
    descriptionBn:
      'একদম শুরু থেকে আরবি হরফ পরিচয়, বিশুদ্ধ মাখরাজ, হরকত, তানবীন, সাকিন, তাশদীদ এবং সহজ উপায়ে কুরআন পড়ার ভিত্তি গঠন।',
    descriptionEn:
      'Foundational course covering Arabic alphabet recognition, proper articulation points (Makharij), vowels, and joining rules.',
    descriptionAr: 'تأسيس متين في الحروف العربية ومخارجها وقواعد القراءة الصحيحة.',
    category: 'noorani',
    level: 'beginner',
    duration: '৩ মাস',
    schedule: 'আলোচনা সাপেক্ষে (আন্তর্জাতিক সময়)',
    monthlyFee: 'আলোচনা সাপেক্ষে',
    instructor: 'অভিজ্ঞ হাফেজ / আলেম উস্তায',
    batchType: 'all',
    seatsLeft: 8,
    featured: true,
    isStarter: true,
  },
  {
    id: 'course-nazera-tajweed',
    titleBn: 'সহিহ নাজেরা ও তাজবীদ কোর্স',
    titleEn: 'Fluent Nazera & Applied Tajweed',
    titleAr: 'تلاوة القرآن الكريم والتجويد التطبيقي',
    descriptionBn:
      'মাখরাজ ও সিফাতের পাশাপাশি গুন্নাহ, ইদগাম, ইখফা, মাদ্দ এবং ওয়াকফ-ইবতিদার ব্যবহারিক প্রয়োগসহ সম্পূর্ণ কুরআন তিলাওয়াত।',
    descriptionEn:
      'Practice fluent recitation of the entire Quran with applied Tajweed rules including Madd, Ghunnah, Idgham, and stopping signs.',
    descriptionAr: 'تلاوة القرآن كاملاً مع التطبيق العملي لأحكام التجويد.',
    category: 'tajweed',
    level: 'intermediate',
    duration: '৬ মাস',
    schedule: 'আলোচনা সাপেক্ষে (আন্তর্জাতিক সময়)',
    monthlyFee: 'আলোচনা সাপেক্ষে',
    instructor: 'অভিজ্ঞ কারী / আলেম উস্তায',
    batchType: 'all',
    seatsLeft: 6,
    featured: true,
    isStarter: true,
  },
  {
    id: 'course-hifz-quran',
    titleBn: 'অনলাইন হিফজুল কুরআন ও আম্মাপারা',
    titleEn: 'Online Hifz-ul-Quran & Juz Amma',
    titleAr: 'تحفيظ القرآن الكريم وجزء عمّ',
    descriptionBn:
      'শিশু ও বড়দের জন্য দৈনিক সবক, সাত সবক এবং আমুখতা পদ্ধতির মাধ্যমে নিয়মিত রিভিশন ও প্রোগ্রেস ট্র্যাকিংসহ হিফজ প্রোগ্রাম।',
    descriptionEn:
      'Structured memorization program using Sabaq, Sabqi, and Manzil revision cycles with daily progress reports for students and parents.',
    descriptionAr: 'برنامج حفظ منظم مع مراجعة يومية وتقارير تقدم مستمرة.',
    category: 'hifz',
    level: 'advanced',
    duration: 'চলমান / ১২+ মাস',
    schedule: 'আলোচনা সাপেক্ষে (আন্তর্জাতিক সময়)',
    monthlyFee: 'আলোচনা সাপেক্ষে',
    instructor: 'অভিজ্ঞ হাফেজ উস্তায',
    batchType: 'kids',
    seatsLeft: 5,
    featured: true,
    isStarter: true,
  },
  {
    id: 'course-sisters-batch',
    titleBn: 'মহিলা ও বোনদের বিশেষ কুরআন ও মাসায়েল ব্যাচ',
    titleEn: 'Sisters Special Quran & Daily Masail',
    titleAr: 'دورة القرآن والمسائل الخاصة بالأخوات',
    descriptionBn:
      'অভিজ্ঞ মুয়াল্লিমা শিক্ষিকার তত্ত্বাবধানে পর্দার সাথে শুদ্ধ কুরআন তিলাওয়াত, নামাযের মাসায়েল এবং প্রয়োজনীয় দোয়া শিক্ষা।',
    descriptionEn:
      'Dedicated sisters-only live batch led by certified female instructors focusing on accurate recitation, Salah rulings, and daily duas.',
    descriptionAr: 'مجموعة خاصة بالأخوات بإشراف معلمات متخصصات في التلاوة والمسائل.',
    category: 'masail',
    level: 'beginner',
    duration: '৪ মাস',
    schedule: 'আলোচনা সাপেক্ষে (আন্তর্জাতিক সময়)',
    monthlyFee: 'আলোচনা সাপেক্ষে',
    instructor: 'যোগ্য মুয়াল্লিমা শিক্ষিকা',
    batchType: 'female',
    seatsLeft: 10,
    featured: true,
    isStarter: true,
  },
  {
    id: 'course-kids-islamic',
    titleBn: 'শিশু-কিশোর নূরানী, কালিমা ও দোয়া ব্যাচ',
    titleEn: 'Kids Noorani, Kalima & Daily Duas',
    titleAr: 'دورة الأطفال في القاعدة والأدعية اليومية',
    descriptionBn:
      'প্রবাসী ও দেশি শিশুদের উপযোগী যত্নশীল পরিবেশে আরবি হরফ, ছোট সূরা, ৬ কালিমা, ওযু-নামায ও ইসলামী আদব শিক্ষা।',
    descriptionEn:
      'Engaging, gentle curriculum tailored for children in Bangladesh and abroad covering Qaida, short Surahs, Kalimahs, and manners.',
    descriptionAr: 'منهج لطيف ومشوق للأطفال يشمل الحروف وقصار السور والآداب.',
    category: 'noorani',
    level: 'beginner',
    duration: '৬ মাস',
    schedule: 'আলোচনা সাপেক্ষে (আন্তর্জাতিক সময়)',
    monthlyFee: 'আলোচনা সাপেক্ষে',
    instructor: 'অভিজ্ঞ হাফেজ / আলেম উস্তায',
    batchType: 'kids',
    seatsLeft: 7,
    featured: false,
    isStarter: true,
  },
];

export const STARTER_LIVE_CLASSES: LiveClass[] = [
  {
    id: 'class-noorani-bat-a',
    titleBn: 'নূরানী কায়দা — মাখরাজ ও হরকত অনুশীলন',
    titleEn: 'Noorani Qaida — Makharij & Vowel Practice',
    courseId: 'course-noorani-qaida',
    courseTitle: 'নূরানী কায়দা ও মাখরাজ শিক্ষা',
    instructor: 'হাফেজ মাওলানা আব্দুল্লাহ',
    dayOfWeek: 'sat',
    timeBst: '20:00',
    durationMinutes: 45,
    batchName: 'ব্যাচ-০১ (নতুন শিক্ষার্থী)',
    meetingUrl: 'https://meet.google.com',
    currentTopic: 'পাঠ ৪: হালকী ও লিসানী হরফের বিশুদ্ধ উচ্চারণ অনুশীলন',
    surahRef: 'সূরা আল-ফাতিহা (আয়াত ১–৭)',
    status: 'live',
    isStarter: true,
  },
  {
    id: 'class-tajweed-bat-b',
    titleBn: 'নাজেরা ও তাজবীদ — ইদগাম ও গুন্নাহ',
    titleEn: 'Nazera & Tajweed — Idgham & Ghunnah',
    courseId: 'course-nazera-tajweed',
    courseTitle: 'সহিহ নাজেরা ও তাজবীদ কোর্স',
    instructor: 'কারী মাওলানা মাহদী হাসান',
    dayOfWeek: 'sun',
    timeBst: '21:00',
    durationMinutes: 50,
    batchName: 'ব্যাচ-০২ (আন্তর্জাতিক)',
    meetingUrl: 'https://meet.google.com',
    currentTopic: 'নূন সাকিন ও তানবীনের চারটি কায়দা প্রয়োগ',
    surahRef: 'সূরা ইয়াসীন (আয়াত ১–১২)',
    status: 'scheduled',
    isStarter: true,
  },
  {
    id: 'class-hifz-morning',
    titleBn: 'হিফজুল কুরআন — দৈনিক সবক ও সাত সবক',
    titleEn: 'Hifz-ul-Quran — Daily Sabaq & Revision',
    courseId: 'course-hifz-quran',
    courseTitle: 'অনলাইন হিফজুল কুরআন ও আম্মাপারা',
    instructor: 'হাফেজ কারী ইউসুফ বিন আলী',
    dayOfWeek: 'mon',
    timeBst: '06:30',
    durationMinutes: 60,
    batchName: 'হিফজ ফজর ব্যাচ',
    meetingUrl: 'https://meet.google.com',
    currentTopic: 'আম্মাপারা মুখস্থ শোনানো এবং সূরা মুলক রিভিশন',
    surahRef: 'সূরা আন-নাবা (আয়াত ১–২০)',
    status: 'scheduled',
    isStarter: true,
  },
  {
    id: 'class-sisters-evening',
    titleBn: 'বোনদের তিলাওয়াত ও নামাযের মাসায়েল',
    titleEn: 'Sisters Recitation & Salah Masail',
    courseId: 'course-sisters-batch',
    courseTitle: 'মহিলা ও বোনদের বিশেষ কুরআন ও মাসায়েল ব্যাচ',
    instructor: 'মুয়াল্লিমা উম্মে সালমা',
    dayOfWeek: 'wed',
    timeBst: '21:30',
    durationMinutes: 45,
    batchName: 'মহিলা ব্যাচ-০৩',
    meetingUrl: 'https://meet.google.com',
    currentTopic: 'নামাযের ওয়াজিব ও সুন্নাত এবং শেষ ১০ সূরা মশক',
    surahRef: 'সূরা আল-ইখলাস ও আল-ফালাক',
    status: 'scheduled',
    isStarter: true,
  },
  {
    id: 'class-kids-weekend',
    titleBn: 'শিশু-কিশোর ব্যাচ — ছোট সূরা ও মাসনূন দোয়া',
    titleEn: 'Kids Batch — Short Surahs & Daily Duas',
    courseId: 'course-kids-islamic',
    courseTitle: 'শিশু-কিশোর নূরানী, কালিমা ও দোয়া ব্যাচ',
    instructor: 'হাফেজ মাওলানা ফয়সাল আহমদ',
    dayOfWeek: 'fri',
    timeBst: '17:00',
    durationMinutes: 40,
    batchName: 'প্রবাসী শিশু ব্যাচ (UK/EU/BD)',
    meetingUrl: 'https://meet.google.com',
    currentTopic: 'ঘুমানো ও খাবারের দোয়া এবং সূরা আল-আসর মশক',
    surahRef: 'সূরা আল-আসর (আয়াত ১–৩)',
    status: 'scheduled',
    isStarter: true,
  },
];

export const STARTER_NOTICES: Notice[] = [
  {
    id: 'notice-new-batch-2026',
    titleBn: 'নতুন ব্যাচে ভর্তি চলছে',
    titleEn: 'Enrollment open for new batches',
    titleAr: 'التسجيل مفتوح في الدفعات الجديدة',
    contentBn:
      'আসসালামু আলাইকুম। নূরানী কায়দা, সহিহ নাজেরা ও তাজবীদ, হিফজুল কুরআন এবং বোনদের পৃথক ব্যাচে সীমিত আসনে নতুন শিক্ষার্থী ভর্তি চলছে। আগ্রহীগণ অনলাইন ভর্তি ফর্ম পূরণ করে দ্রুত আসন নিশ্চিত করুন।',
    contentEn:
      'Assalamu Alaikum. Enrollment is now open with limited seats for Noorani Qaida, Nazera & Tajweed, Hifz, and dedicated Sisters batches. Please submit the online admission form to reserve your seat.',
    category: 'urgent',
    isUrgent: true,
    dateLabel: 'নতুন ঘোষণা',
    isStarter: true,
  },
  {
    id: 'notice-live-tracking',
    titleBn: 'সকল শিক্ষার্থীর জন্য লাইভ প্রোগ্রেস ট্র্যাকিং ড্যাশবোর্ড চালু হয়েছে',
    titleEn: 'Live progress tracking dashboard is now active for all students',
    titleAr: 'تم تفعيل لوحة متابعة التقدم لجميع الطلاب',
    contentBn:
      'এখন থেকে প্রতিটি শিক্ষার্থী ও অভিভাবক লগইন করে নিজের বর্তমান সূরা, তাজবীদ মূল্যায়ন, উপস্থিতি এবং উস্তাযের পরামর্শ সরাসরি দেখতে পারবেন।',
    contentEn:
      'Students and parents can now sign in to check their current Surah, Tajweed score, attendance count, and teacher remarks anytime.',
    category: 'general',
    isUrgent: true,
    dateLabel: 'একাডেমিক আপডেট',
    isStarter: true,
  },
  {
    id: 'notice-exam-schedule',
    titleBn: 'ত্রৈমাসিক তাজবীদ ও মাখরাজ মূল্যায়ন পরীক্ষার সময়সূচি',
    titleEn: 'Quarterly Tajweed and Makharij assessment schedule',
    titleAr: 'جدول التقييم الفصلي للتجويد والمخارج',
    contentBn:
      'চলমান সকল ব্যাচের শিক্ষার্থীদের ত্রৈমাসিক মৌখিক মূল্যায়ন পরীক্ষা আগামী মাসের প্রথম সপ্তাহে লাইভ ক্লাস রুমে অনুষ্ঠিত হবে। নিয়মিত সবক রিভিশন করার অনুরোধ জানানো হচ্ছে।',
    contentEn:
      'Oral Tajweed and Makharij assessments for all active batches will be conducted inside the live classroom during the first week of next month.',
    category: 'exam',
    isUrgent: false,
    dateLabel: 'পরীক্ষা বিজ্ঞপ্তি',
    isStarter: true,
  },
];

export const QURAN_SAMPLE_VERSES: Record<
  string,
  { arabic: string; transliteration: string; meaningBn: string; meaningEn: string; tajweedTip: string }
> = {
  'সূরা আল-ফাতিহা (আয়াত ১–৭)': {
    arabic: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ ۝ الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ ۝ الرَّحْمَٰنِ الرَّحِيمِ ۝ مَالِكِ يَوْمِ الدِّينِ ۝',
    transliteration: 'Bismillaahir-Rahmaanir-Raheem. Al-hamdu lillaahi Rabbil-‘aalameen.',
    meaningBn: 'পরম করুণাময় অসীম দয়ালু আল্লাহর নামে। সকল প্রশংসা জগতসমূহের প্রতিপালক আল্লাহর জন্য।',
    meaningEn: 'In the name of Allah, the Entirely Merciful, the Especially Merciful. All praise is due to Allah, Lord of the worlds.',
    tajweedTip: '“হ” (ح) গলার মধ্যভাগ থেকে পরিষ্কারভাবে উচ্চারণ করুন এবং “আ-লামীন” শব্দে আরযী মাদ্দ ২–৪ আলিফ টানুন।',
  },
  'সূরা ইয়াসীন (আয়াত ১–১২)': {
    arabic: 'يس ۝ وَالْقُرْآنِ الْحَكِيمِ ۝ إِنَّكَ لَمِنَ الْمُرْسَلِينَ ۝ عَلَىٰ صِرَاطٍ مُّسْتَقِيمٍ ۝',
    transliteration: 'Yaa-Seen. Wal-Qur’aanil-Hakeem. Innaka laminal-mursaleen.',
    meaningBn: 'ইয়া-সীন। প্রজ্ঞাময় কুরআনের শপথ। নিশ্চয়ই আপনি রাসূলগণের অন্যতম।',
    meaningEn: 'Ya-Sin. By the wise Quran, indeed you are from among the messengers.',
    tajweedTip: '“س” (সীন) হরফে মাদ্দে লাযিম ৬ আলিফ এবং “إِنَّكَ” এর নূন তাশদীদে ১ আলিফ গুন্নাহ করুন।',
  },
  'সূরা আন-নাবা (আয়াত ১–২০)': {
    arabic: 'عَمَّ يَتَسَاءَلُونَ ۝ عَنِ النَّبَإِ الْعَظِيمِ ۝ الَّذِي هُمْ فِيهِ مُخْتَلِفُونَ ۝',
    transliteration: '‘Amma yatasaa-aloon. ‘Anin-naba-il-‘azeem.',
    meaningBn: 'তারা পরস্পরে কী বিষয়ে জিজ্ঞাসাবাদ করছে? সেই মহাসংবাদ সম্পর্কে।',
    meaningEn: 'About what are they asking one another? About the great news.',
    tajweedTip: '“عَمَّ” এর মীম তাশদীদে স্পষ্ট গুন্নাহ এবং “يَتَسَاءَلُونَ” এ মাদ্দে মুত্তাসিল ৪ আলিফ টানুন।',
  },
  'সূরা আল-ইখলাস ও আল-ফালাক': {
    arabic: 'قُلْ هُوَ اللَّهُ أَحَدٌ ۝ اللَّهُ الصَّمَدُ ۝ لَمْ يَلِدْ وَلَمْ يُولَدْ ۝ وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ ۝',
    transliteration: 'Qul huwa Allaahu Ahad. Allaahus-Samad. Lam yalid wa lam yoolad.',
    meaningBn: 'বলুন, তিনি আল্লাহ, এক ও অদ্বিতীয়। আল্লাহ অমুখাপেক্ষী। তিনি কাউকে জন্ম দেননি এবং কেউ তাঁকে জন্ম দেয়নি।',
    meaningEn: 'Say, He is Allah, the One. Allah, the Eternal Refuge. He neither begets nor is born.',
    tajweedTip: 'আয়াত শেষে দাল (د) হরফে সুস্পষ্ট কলকলা করুন এবং “يَكُن لَّهُ” এ গুন্নাহবিহীন ইদগাম (বিলা গুন্নাহ) করুন।',
  },
  'সূরা আল-আসর (আয়াত ১–৩)': {
    arabic: 'وَالْعَصْرِ ۝ إِنَّ الْإِنسَانَ لَفِي خُسْرٍ ۝ إِلَّا الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ ۝',
    transliteration: 'Wal-‘asr. Innal-insaana lafee khusr.',
    meaningBn: 'সময়ের শপথ! নিশ্চয়ই মানুষ ক্ষতির মধ্যে রয়েছে। তবে তারা ছাড়া যারা ঈমান এনেছে ও সৎকর্ম করেছে।',
    meaningEn: 'By time, indeed mankind is in loss, except for those who have believed and done righteous deeds.',
    tajweedTip: '“إِنسَانَ” এর নূন সাকিনে ইখফা গুন্নাহ এবং “ص” (স্বদ) মোটা করে উচ্চারণ করুন।',
  },
};

export const DAY_LABELS: Record<DayOfWeek, { bn: string; en: string; ar: string }> = {
  sat: { bn: 'শনিবার', en: 'Saturday', ar: 'السبت' },
  sun: { bn: 'রবিবার', en: 'Sunday', ar: 'الأحد' },
  mon: { bn: 'সোমবার', en: 'Monday', ar: 'الإثنين' },
  tue: { bn: 'মঙ্গলবার', en: 'Tuesday', ar: 'الثلاثاء' },
  wed: { bn: 'বুধবার', en: 'Wednesday', ar: 'الأربعاء' },
  thu: { bn: 'বৃহস্পতিবার', en: 'Thursday', ar: 'الخميس' },
  fri: { bn: 'শুক্রবার', en: 'Friday', ar: 'الجمعة' },
};

export const TIMEZONES = [
  { id: 'BST', labelBn: 'বাংলাদেশ (BST)', labelEn: 'Bangladesh (BST)', offsetHours: 0 },
  { id: 'KSA', labelBn: 'সৌদি আরব (KSA)', labelEn: 'Saudi Arabia (AST)', offsetHours: -3 },
  { id: 'UK', labelBn: 'যুক্তরাজ্য (UK)', labelEn: 'United Kingdom (GMT)', offsetHours: -6 },
  { id: 'USA', labelBn: 'যুক্তরাষ্ট্র (EST)', labelEn: 'USA East (EST)', offsetHours: -11 },
] as const;

export function convertBstTime(timeBst: string, offsetHours: number): string {
  const parts = timeBst.split(':');
  if (parts.length !== 2) return timeBst;
  const h = parseInt(parts[0], 10);
  const m = parseInt(parts[1], 10);
  if (Number.isNaN(h) || Number.isNaN(m)) return timeBst;
  const adjusted = (h + offsetHours + 24) % 24;
  const period = adjusted >= 12 ? 'PM' : 'AM';
  const h12 = adjusted % 12 === 0 ? 12 : adjusted % 12;
  return `${h12}:${m.toString().padStart(2, '0')} ${period}`;
}

export interface DiasporaCountry {
  id: string;
  nameBn: string;
  nameEn: string;
  cityBn: string;
  cityEn: string;
  ianaZone: string;
  tzCode: string;
  offsetFromBst: number;
}

export interface DiasporaRegion {
  id: 'europe' | 'middle-east' | 'americas' | 'asia';
  labelBn: string;
  labelEn: string;
  labelAr: string;
  countries: DiasporaCountry[];
}

export const DIASPORA_REGIONS: DiasporaRegion[] = [
  {
    id: 'europe',
    labelBn: 'ইউরোপ',
    labelEn: 'Europe',
    labelAr: 'أوروبا',
    countries: [
      { id: 'uk', nameBn: 'যুক্তরাজ্য', nameEn: 'United Kingdom', cityBn: 'লন্ডন', cityEn: 'London', ianaZone: 'Europe/London', tzCode: 'GMT/BST', offsetFromBst: -6 },
      { id: 'italy', nameBn: 'ইতালি', nameEn: 'Italy', cityBn: 'রোম', cityEn: 'Rome', ianaZone: 'Europe/Rome', tzCode: 'CET', offsetFromBst: -5 },
      { id: 'spain', nameBn: 'স্পেন', nameEn: 'Spain', cityBn: 'মাদ্রিদ', cityEn: 'Madrid', ianaZone: 'Europe/Madrid', tzCode: 'CET', offsetFromBst: -5 },
      { id: 'portugal', nameBn: 'পর্তুগাল', nameEn: 'Portugal', cityBn: 'লিসবন', cityEn: 'Lisbon', ianaZone: 'Europe/Lisbon', tzCode: 'WET', offsetFromBst: -6 },
      { id: 'germany', nameBn: 'জার্মানি', nameEn: 'Germany', cityBn: 'বার্লিন', cityEn: 'Berlin', ianaZone: 'Europe/Berlin', tzCode: 'CET', offsetFromBst: -5 },
      { id: 'france', nameBn: 'ফ্রান্স', nameEn: 'France', cityBn: 'প্যারিস', cityEn: 'Paris', ianaZone: 'Europe/Paris', tzCode: 'CET', offsetFromBst: -5 },
      { id: 'greece', nameBn: 'গ্রিস', nameEn: 'Greece', cityBn: 'এথেন্স', cityEn: 'Athens', ianaZone: 'Europe/Athens', tzCode: 'EET', offsetFromBst: -4 },
      { id: 'netherlands', nameBn: 'নেদারল্যান্ডস', nameEn: 'Netherlands', cityBn: 'আমস্টারডাম', cityEn: 'Amsterdam', ianaZone: 'Europe/Amsterdam', tzCode: 'CET', offsetFromBst: -5 },
      { id: 'sweden', nameBn: 'সুইডেন', nameEn: 'Sweden', cityBn: 'স্টকহোম', cityEn: 'Stockholm', ianaZone: 'Europe/Stockholm', tzCode: 'CET', offsetFromBst: -5 },
      { id: 'belgium', nameBn: 'বেলজিয়াম', nameEn: 'Belgium', cityBn: 'ব্রাসেলস', cityEn: 'Brussels', ianaZone: 'Europe/Brussels', tzCode: 'CET', offsetFromBst: -5 },
    ],
  },
  {
    id: 'middle-east',
    labelBn: 'মধ্যপ্রাচ্য',
    labelEn: 'Middle East',
    labelAr: 'الشرق الأوسط',
    countries: [
      { id: 'ksa', nameBn: 'সৌদি আরব', nameEn: 'Saudi Arabia', cityBn: 'রিয়াদ', cityEn: 'Riyadh', ianaZone: 'Asia/Riyadh', tzCode: 'AST', offsetFromBst: -3 },
      { id: 'uae', nameBn: 'সংযুক্ত আরব আমিরাত', nameEn: 'UAE', cityBn: 'দুবাই', cityEn: 'Dubai', ianaZone: 'Asia/Dubai', tzCode: 'GST', offsetFromBst: -2 },
      { id: 'qatar', nameBn: 'কাতার', nameEn: 'Qatar', cityBn: 'দোহা', cityEn: 'Doha', ianaZone: 'Asia/Qatar', tzCode: 'AST', offsetFromBst: -3 },
      { id: 'kuwait', nameBn: 'কুয়েত', nameEn: 'Kuwait', cityBn: 'কুয়েত সিটি', cityEn: 'Kuwait City', ianaZone: 'Asia/Kuwait', tzCode: 'AST', offsetFromBst: -3 },
      { id: 'oman', nameBn: 'ওমান', nameEn: 'Oman', cityBn: 'মাস্কাট', cityEn: 'Muscat', ianaZone: 'Asia/Muscat', tzCode: 'GST', offsetFromBst: -2 },
      { id: 'bahrain', nameBn: 'বাহরাইন', nameEn: 'Bahrain', cityBn: 'মানামা', cityEn: 'Manama', ianaZone: 'Asia/Bahrain', tzCode: 'AST', offsetFromBst: -3 },
    ],
  },
  {
    id: 'americas',
    labelBn: 'আমেরিকা ও অস্ট্রেলিয়া',
    labelEn: 'Americas & AU',
    labelAr: 'أمريكا وأستراليا',
    countries: [
      { id: 'usa-east', nameBn: 'যুক্তরাষ্ট্র (পূর্ব)', nameEn: 'USA (East)', cityBn: 'নিউইয়র্ক', cityEn: 'New York', ianaZone: 'America/New_York', tzCode: 'EST/EDT', offsetFromBst: -11 },
      { id: 'usa-central', nameBn: 'যুক্তরাষ্ট্র (মধ্য)', nameEn: 'USA (Central)', cityBn: 'শিকাগো', cityEn: 'Chicago', ianaZone: 'America/Chicago', tzCode: 'CST/CDT', offsetFromBst: -12 },
      { id: 'canada', nameBn: 'কানাডা', nameEn: 'Canada', cityBn: 'টরন্টো', cityEn: 'Toronto', ianaZone: 'America/Toronto', tzCode: 'EST/EDT', offsetFromBst: -11 },
      { id: 'australia', nameBn: 'অস্ট্রেলিয়া', nameEn: 'Australia', cityBn: 'সিডনি', cityEn: 'Sydney', ianaZone: 'Australia/Sydney', tzCode: 'AEST/AEDT', offsetFromBst: 5 },
    ],
  },
  {
    id: 'asia',
    labelBn: 'বাংলাদেশ ও এশিয়া',
    labelEn: 'BD & Asia',
    labelAr: 'بنغلاديش وآسيا',
    countries: [
      { id: 'bd', nameBn: 'বাংলাদেশ', nameEn: 'Bangladesh', cityBn: 'ঢাকা', cityEn: 'Dhaka', ianaZone: 'Asia/Dhaka', tzCode: 'BST', offsetFromBst: 0 },
      { id: 'malaysia', nameBn: 'মালয়েশিয়া', nameEn: 'Malaysia', cityBn: 'কুয়ালালামপুর', cityEn: 'Kuala Lumpur', ianaZone: 'Asia/Kuala_Lumpur', tzCode: 'MYT', offsetFromBst: 2 },
      { id: 'singapore', nameBn: 'সিঙ্গাপুর', nameEn: 'Singapore', cityBn: 'সিঙ্গাপুর', cityEn: 'Singapore', ianaZone: 'Asia/Singapore', tzCode: 'SGT', offsetFromBst: 2 },
      { id: 'japan', nameBn: 'জাপান', nameEn: 'Japan', cityBn: 'টোকিও', cityEn: 'Tokyo', ianaZone: 'Asia/Tokyo', tzCode: 'JST', offsetFromBst: 3 },
      { id: 'south-korea', nameBn: 'দক্ষিণ কোরিয়া', nameEn: 'South Korea', cityBn: 'সিউল', cityEn: 'Seoul', ianaZone: 'Asia/Seoul', tzCode: 'KST', offsetFromBst: 3 },
    ],
  },
];

export const ALL_DIASPORA_COUNTRIES: DiasporaCountry[] = DIASPORA_REGIONS.flatMap(
  (region) => region.countries
);

export function getLiveTimeInZone(ianaZone: string): string {
  try {
    return new Intl.DateTimeFormat('en-US', {
      timeZone: ianaZone,
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    }).format(new Date());
  } catch {
    return '--:--';
  }
}

export function convertBstToZone(
  timeBst: string,
  ianaZone: string,
  fallbackOffset: number
): string {
  const parts = timeBst.split(':');
  if (parts.length !== 2) return timeBst;
  const h = parseInt(parts[0], 10);
  const m = parseInt(parts[1], 10);
  if (Number.isNaN(h) || Number.isNaN(m)) return timeBst;

  try {
    // Anchor on today's UTC date interpreting timeBst as Bangladesh Standard Time (UTC+6, no DST)
    const now = new Date();
    const utcTimestamp = Date.UTC(
      now.getUTCFullYear(),
      now.getUTCMonth(),
      now.getUTCDate(),
      h - 6,
      m
    );
    return new Intl.DateTimeFormat('en-US', {
      timeZone: ianaZone,
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    }).format(new Date(utcTimestamp));
  } catch {
    return convertBstTime(timeBst, fallbackOffset);
  }
}

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  establishedBn: 'স্থাপিত: ২০২০ ইং',
  establishedEn: 'Est: 2020',
  helplinePhone: '+8801518-494454',
  whatsappNumber: '8801518494454',
  officialEmail: 'easylearnquranbd@gmail.com',
  facebookUrl: 'https://www.facebook.com/Easylearnquranbd',
  instagramUrl: 'https://www.instagram.com/easylearnquranbd',
  supportHoursBn: 'সপ্তাহে ৭ দিন, ২৪ ঘণ্টা সেবা খোলা',
  supportHoursEn: 'Open 24/7 — Every Day of the Week',
  operationsBn: 'বাংলাদেশভিত্তিক আন্তর্জাতিক অনলাইন কুরআন একাডেমি (স্থানীয় উপস্থিতি: কিশোরগঞ্জ) — বিশ্বব্যাপী সেবা উপলব্ধ',
  operationsEn: 'International online Quran learning academy based in Bangladesh (local presence: Kishoreganj) — serving students worldwide',
  heroBadgeBn: 'সীমিত আসনে নতুন ব্যাচে ভর্তি চলছে',
  heroBadgeEn: 'Limited seats open for the new batch',
  heroTitle1Bn: 'সহজ কুরআন শিক্ষা ',
  heroTitle2Bn: 'বাংলাদেশ',
  heroTitle1En: 'Easy Learn Quran ',
  heroTitle2En: 'Bangladesh',
  heroSubtitleBn:
    'ঘরে বসেই শুদ্ধভাবে কুরআন শিখুন। দেশ-বিদেশের শিক্ষার্থীদের জন্য অনলাইনে কুরআন শিক্ষার একটি নির্ভরযোগ্য ঠিকানা।',
  heroSubtitleEn:
    'Learn the Holy Quran accurately from home. A trusted online academy for students across Bangladesh and worldwide.',
  stat1Value: '২০২০ ইং',
  stat1LabelBn: 'প্রতিষ্ঠিত',
  stat1LabelEn: 'Founded',
  stat2Value: '৩০০+',
  stat2LabelBn: 'বিশ্বব্যাপী শিক্ষার্থী',
  stat2LabelEn: 'Students Worldwide',
  stat3Value: '৫+ কোর্স',
  stat3LabelBn: 'কায়দা থেকে হিফজ',
  stat3LabelEn: 'Qaida to Hifz',
  stat4Value: '১-টু-১ লাইভ',
  stat4LabelBn: 'ব্যক্তিগত পাঠদান',
  stat4LabelEn: 'Private Classes',
  aboutKickerBn: 'পরিচিতি ও লক্ষ্য',
  aboutKickerEn: 'About Our Academy',
  aboutTitleBn:
    'ঘরে বসে সহিহ শুদ্ধভাবে কুরআন ও মাসায়েল শিক্ষার বিশ্বস্ত অনলাইন প্রতিষ্ঠান',
  aboutTitleEn:
    'A trusted online institution for authentic Quran and Masail education at home',
  aboutBodyBn:
    'সহজ কুরআন শিক্ষা বাংলাদেশ ২০২০ সাল থেকে দেশ-বিদেশের বাংলা ভাষাভাষী শিশু, কিশোর, তরুণ এবং বয়স্ক ভাই-বোনদের জন্য মানসম্মত অনলাইন কুরআন শিক্ষা পরিচালনা করে আসছে। প্রতিটি শিক্ষার্থীর উচ্চারণ, মাখরাজ, তাজবীদ এবং দৈনিক সবক ব্যক্তিগত ড্যাশবোর্ডে নিয়মিত ট্র্যাক করা হয়।',
  aboutBodyEn:
    'Since 2020, Easy Learn Quran Bangladesh has guided Bengali-speaking children, youth, and adults worldwide through structured Quran recitation, Makharij, Tajweed, and Hifz programs with real-time progress tracking.',
  footerNoteBn:
    'বিশ্বব্যাপী বাংলা ভাষাভাষী শিক্ষার্থীদের সহিহ কুরআন ও দ্বীনি শিক্ষার অনলাইন একাডেমি।',
  footerNoteEn:
    'International online Quran education academy for Bengali-speaking students worldwide.',
  copyrightBn: '© ২০২৬ সহজ কুরআন শিক্ষা বাংলাদেশ। সর্বস্বত্ব সংরক্ষিত।',
  copyrightEn: '© 2026 Easy Learn Quran Bangladesh. All rights reserved.',
  founderNameBn: 'এস. এম. নাজমুল হাসান',
  founderNameEn: 'S.M. Nazmul Hasan',
  founderTitleBn: 'প্রতিষ্ঠাতা ও পরিচালক',
  founderTitleEn: 'Founder & Director',
  founderInitialsBn: 'না',
  founderInitialsEn: 'NH',
};

export const STARTER_TEACHERS: Teacher[] = [
  {
    id: 'teacher-abdullah',
    initialsBn: 'হা',
    initialsEn: 'HA',
    nameBn: 'হাফেজ মাওলানা আব্দুল্লাহ',
    nameEn: 'Hafiz Mawlana Abdullah',
    roleBn: 'প্রধান উস্তায, নূরানী ও তাজবীদ বিভাগ',
    roleEn: 'Senior Qaida & Tajweed Instructor',
    metaBn: '৮+ বছরের অভিজ্ঞতা · ছেলে ও শিশু ব্যাচ',
    metaEn: '8+ Years Experience · Male & Kids',
    specialtyBn: 'মাখরাজ ও বিশুদ্ধ উচ্চারণ বিশেষজ্ঞ',
    specialtyEn: 'Makharij & Fluent Recitation',
    order: 1,
    isStarter: true,
  },
  {
    id: 'teacher-mahdi',
    initialsBn: 'কা',
    initialsEn: 'QM',
    nameBn: 'কারী মাওলানা মাহদী হাসান',
    nameEn: 'Qari Mawlana Mahdi Hasan',
    roleBn: 'উস্তায, নাজেরা ও তাজবীদ কোর্স',
    roleEn: 'Applied Tajweed & Qiraat Teacher',
    metaBn: '৭+ বছরের অভিজ্ঞতা · প্রবাসী ও আন্তর্জাতিক ব্যাচ',
    metaEn: '7+ Years Experience · International',
    specialtyBn: 'তাজবীদ ও কিরাআত প্রশিক্ষক',
    specialtyEn: 'Applied Tajweed Rules',
    order: 2,
    isStarter: true,
  },
  {
    id: 'teacher-yusuf',
    initialsBn: 'ইউ',
    initialsEn: 'HY',
    nameBn: 'হাফেজ কারী ইউসুফ বিন আলী',
    nameEn: 'Hafiz Qari Yusuf Bin Ali',
    roleBn: 'তত্ত্বাবধায়ক, হিফজুল কুরআন বিভাগ',
    roleEn: 'Hifz-ul-Quran Supervisor',
    metaBn: '১০+ বছরের অভিজ্ঞতা · হিফজ ফজর ব্যাচ',
    metaEn: '10+ Years Experience · Hifz Program',
    specialtyBn: 'দৈনিক সবক ও রিভিশন পরিচালনা',
    specialtyEn: 'Sabaq, Sabqi & Manzil System',
    order: 3,
    isStarter: true,
  },
  {
    id: 'teacher-umme-salma',
    initialsBn: 'মু',
    initialsEn: 'MS',
    nameBn: 'মুয়াল্লিমা উম্মে সালমা',
    nameEn: 'Muallimah Umme Salma',
    roleBn: 'প্রধান শিক্ষিকা, মহিলা ও বোনদের বিভাগ',
    roleEn: 'Head Instructor, Sisters Section',
    metaBn: '৬+ বছরের অভিজ্ঞতা · সম্পূর্ণ পর্দার সাথে পৃথক ক্লাস',
    metaEn: '6+ Years Experience · Ladies Only',
    specialtyBn: 'সহিহ তিলাওয়াত ও নামাযের মাসায়েল',
    specialtyEn: 'Quran Recitation & Daily Masail',
    order: 4,
    isStarter: true,
  },
];

export const STARTER_TESTIMONIALS: Testimonial[] = [
  {
    id: 'testimonial-rafiqul',
    quoteBn:
      'লন্ডনে ব্যস্ত চাকরির পাশাপাশি ঘরে বসেই আমার দুই সন্তান এখন সহিহভাবে নূরানী কায়দা শেষ করে নাজেরা পড়ছে। ড্যাশবোর্ডে নিয়মিত সবকের অগ্রগতি দেখা যায় বলে আমরা খুবই নিশ্চিন্ত।',
    quoteEn:
      'Even with a busy schedule in London, both of my children have completed Noorani Qaida accurately and are now reading Nazera. Tracking their daily progress in the dashboard gives us complete peace of mind.',
    authorBn: 'মোহাম্মদ রফিকুল ইসলাম',
    authorEn: 'Mohammad Rafiqul Islam',
    roleBn: 'অভিভাবক · লন্ডন, যুক্তরাজ্য',
    roleEn: 'Parent · London, United Kingdom',
    order: 1,
    isStarter: true,
  },
  {
    id: 'testimonial-farzana',
    quoteBn:
      'পর্দার সাথে অভিজ্ঞ মুয়াল্লিমা আপার কাছে তাজবীদ ও নামাযের জরুরি মাসায়েল শিখতে পেরে আলহামদুলিল্লাহ আমার তিলাওয়াতের ভুলগুলো অনেকটাই শুধরে গেছে।',
    quoteEn:
      'Learning Tajweed and essential Salah rulings privately with an experienced female teacher has helped me correct many recitation mistakes, Alhamdulillah.',
    authorBn: 'ফারজানা আক্তার',
    authorEn: 'Farzana Akter',
    roleBn: 'শিক্ষার্থী (বোনদের ব্যাচ) · ঢাকা, বাংলাদেশ',
    roleEn: 'Student (Sisters Section) · Dhaka, Bangladesh',
    order: 2,
    isStarter: true,
  },
  {
    id: 'testimonial-tanvir',
    quoteBn:
      'সৌদি আরবে কাজের সময়ের সাথে মিলিয়ে রাতের ব্যাচে যুক্ত হয়েছি। উস্তাযের ধৈর্যশীল পাঠদান এবং সাপ্তাহিক মূল্যায়ন পদ্ধতি সত্যিই প্রশংসনীয়।',
    quoteEn:
      'I joined evening 1-to-1 sessions around my work hours in Saudi Arabia. The patient teaching style and weekly evaluation system are truly commendable.',
    authorBn: 'তানভীর আহমেদ চৌধুরী',
    authorEn: 'Tanvir Ahmed Chowdhury',
    roleBn: 'শিক্ষার্থী (তাজবীদ কোর্স) · রিয়াদ, সৌদি আরব',
    roleEn: 'Student (Tajweed Course) · Riyadh, Saudi Arabia',
    order: 3,
    isStarter: true,
  },
];

export const STARTER_FAQS: FaqItem[] = [
  {
    id: 'faq-timezone',
    questionBn: 'বিদেশে অবস্থান করেও কি নিজের সময় অনুযায়ী ক্লাস করা যাবে?',
    questionEn: 'Can I take classes according to my local timezone abroad?',
    answerBn:
      'জি, অবশ্যই। ইউরোপ (যুক্তরাজ্য, ইতালি, স্পেন, পর্তুগাল, জার্মানি, ফ্রান্স, গ্রিস ইত্যাদি), মধ্যপ্রাচ্য, আমেরিকা, কানাডা, অস্ট্রেলিয়া ও বাংলাদেশসহ ২৫+ দেশ থেকে শিক্ষার্থীরা নিজেদের স্থানীয় সময় অনুযায়ী আলোচনা সাপেক্ষে ১-টু-১ ক্লাস করতে পারবেন।',
    answerEn:
      'Yes, certainly. Students across Europe (UK, Italy, Spain, Portugal, Germany, France, Greece, etc.), the Middle East, USA, Canada, Australia, and Bangladesh can arrange 1-to-1 classes at their preferred local time.',
    order: 1,
    isStarter: true,
  },
  {
    id: 'faq-hadiya',
    questionBn: 'ক্লাসের সময়সূচি ও হাদিয়া কীভাবে নির্ধারিত হয়?',
    questionEn: 'How are class schedules and monthly hadiya decided?',
    answerBn:
      'আমাদের প্রতিটি ক্লাস ১-টু-১ ব্যক্তিগত পদ্ধতিতে পরিচালিত হয়। কোর্সের ধরন, সপ্তাহে ক্লাসের সংখ্যা এবং শিক্ষার্থীর সুবিধাজনক সময় বিবেচনা করে পারস্পরিক আলোচনা সাপেক্ষে সময়সূচি ও সহনীয় হাদিয়া নির্ধারণ করা হয়।',
    answerEn:
      'Every class is conducted privately 1-to-1. Both the weekly schedule and fair monthly hadiya are finalized through mutual discussion based on course level, weekly classes, and student convenience.',
    order: 2,
    isStarter: true,
  },
  {
    id: 'faq-separate-teachers',
    questionBn: 'ছেলে ও মেয়েদের জন্য কি আলাদা শিক্ষক ও পর্দার ব্যবস্থা আছে?',
    questionEn: 'Are there separate male and female instructors for brothers and sisters?',
    answerBn:
      'হ্যাঁ, আমাদের একাডেমিতে ভাই ও বোনদের জন্য সম্পূর্ণ পৃথক শিক্ষক প্যানেল রয়েছে। মহিলা ও বোনদের সকল ক্লাস অভিজ্ঞ মুয়াল্লিমা শিক্ষিকার মাধ্যমে পর্দার সাথে পরিচালিত হয়।',
    answerEn:
      'Yes. We have completely separate faculty panels for brothers and sisters. All classes for sisters are led privately by qualified female Muallimah instructors.',
    order: 3,
    isStarter: true,
  },
  {
    id: 'faq-missed-class',
    questionBn: 'কোনো ক্লাস মিস হলে বা রিভিশন করতে চাইলে কী ব্যবস্থা আছে?',
    questionEn: 'What happens if I miss a class or want to revise a lesson?',
    answerBn:
      'প্রয়োজনীয় পাঠ নোট, তাজবীদ নির্দেশনা ও সূরা রেফারেন্স লাইভ ক্লাসরুম বোর্ডে সংরক্ষিত থাকে। পাশাপাশি পরের ক্লাসে উস্তাযের সাথে অতিরিক্ত সময় নিয়ে সবক মিলিয়ে নেওয়ার সুযোগ রয়েছে।',
    answerEn:
      'Lesson notes, Tajweed reminders, and Surah references stay available on the classroom board, and you can also review missed lessons directly with your teacher in the next session.',
    order: 4,
    isStarter: true,
  },
  {
    id: 'faq-certificate',
    questionBn: 'কোর্স শেষে কি সনদ ও প্রোগ্রেস রিপোর্ট দেওয়া হয়?',
    questionEn: 'Do students receive progress reports and certificates?',
    answerBn:
      'জি, প্রতিটি শিক্ষার্থীর দৈনিক অনুশীলন, উপস্থিতি, তাজবীদ স্কোর ও মুখস্থ অগ্রগতি অনলাইন ড্যাশবোর্ডে সংরক্ষিত থাকে এবং কোর্স সফলভাবে সম্পন্ন করলে একাডেমির পক্ষ থেকে সনদ প্রদান করা হয়।',
    answerEn:
      'Yes. Daily practice, attendance, Tajweed score, and memorization progress are tracked in the online dashboard, and a completion certificate is issued upon finishing the course.',
    order: 5,
    isStarter: true,
  },
  {
    id: 'faq-admission',
    questionBn: 'অনলাইনে ভর্তি প্রক্রিয়া কীভাবে সম্পন্ন করব?',
    questionEn: 'How do I complete online admission?',
    answerBn:
      'ওয়েবসাইটের “অনলাইন ভর্তি” ফর্মটি পূরণ করে জমা দিলেই আমাদের টিম আপনার সাথে যোগাযোগ করে সময়সূচি ও শিক্ষক নিশ্চিত করবে এবং আপনার ড্যাশবোর্ডে ভর্তির অবস্থা দেখতে পারবেন।',
    answerEn:
      'Simply submit the Online Admission form on this website. Our team will reach out to confirm your schedule and assigned teacher, and you can track approval inside your dashboard.',
    order: 6,
    isStarter: true,
  },
];

export const STARTER_PACKAGES: FeePackage[] = [
  {
    id: 'pkg-basic-noorani',
    titleBn: 'বেসিক নূরানী ও কায়দা',
    titleEn: 'Basic Noorani & Qaida',
    subtitleBn: 'একদম শুরু থেকে শিশু ও নতুন শিক্ষার্থীদের জন্য',
    subtitleEn: 'Ideal for children and beginners starting from scratch',
    classesPerWeekBn: 'সপ্তাহে ৩ দিন ক্লাস',
    classesPerWeekEn: '3 Classes / Week',
    durationBn: 'প্রতি ক্লাস ৩০ মিনিট',
    durationEn: '30 Minutes / Session',
    hadiyaLabelBn: 'আলোচনা সাপেক্ষে',
    hadiyaLabelEn: 'By Discussion',
    featuresBn: [
      '১-টু-১ ব্যক্তিগত লাইভ পাঠদান',
      'আরবি হরফ, মাখরাজ ও হরকত শিক্ষা',
      'ছোট সূরা, কালিমা ও মাসনূন দোয়া',
      'মাসিক অগ্রগতি মূল্যায়ন ও রিপোর্ট',
    ],
    featuresEn: [
      '1-to-1 private live sessions',
      'Arabic letters, Makharij & vowels',
      'Short Surahs, Kalimahs & daily duas',
      'Monthly progress evaluation & report',
    ],
    recommended: false,
    order: 1,
    isStarter: true,
  },
  {
    id: 'pkg-standard-nazera',
    titleBn: 'স্ট্যান্ডার্ড নাজেরা ও তাজবীদ',
    titleEn: 'Standard Nazera & Tajweed',
    subtitleBn: 'সবচেয়ে জনপ্রিয় — বিশুদ্ধ তিলাওয়াত ও তাজবীদ অনুশীলন',
    subtitleEn: 'Most popular — fluent recitation with applied Tajweed',
    classesPerWeekBn: 'সপ্তাহে ৫ দিন ক্লাস',
    classesPerWeekEn: '5 Classes / Week',
    durationBn: 'প্রতি ক্লাস ৩০–৪০ মিনিট',
    durationEn: '30–40 Minutes / Session',
    hadiyaLabelBn: 'আলোচনা সাপেক্ষে',
    hadiyaLabelEn: 'By Discussion',
    featuresBn: [
      '১-টু-১ অভিজ্ঞ হাফেজ / মুয়াল্লিমা',
      'তাজবীদের সকল নিয়ম ও ব্যবহারিক মশক',
      'নামায ও দৈনন্দিন জরুরি মাসায়েল',
      'ড্যাশবোর্ডে নিয়মিত সবক ও উপস্থিতি ট্র্যাকিং',
    ],
    featuresEn: [
      'Dedicated Hafiz / Muallimah instructor',
      'Applied Tajweed rules & guided practice',
      'Salah rulings & essential daily Masail',
      'Dashboard lesson & attendance tracking',
    ],
    recommended: true,
    order: 2,
    isStarter: true,
  },
  {
    id: 'pkg-intensive-hifz',
    titleBn: 'নিবিড় হিফজুল কুরআন',
    titleEn: 'Intensive Hifz-ul-Quran',
    subtitleBn: 'আম্মাপারা ও সম্পূর্ণ কুরআন হিফজ প্রোগ্রাম',
    subtitleEn: 'Structured Juz Amma & full Quran memorization',
    classesPerWeekBn: 'সপ্তাহে ৫–৬ দিন ক্লাস',
    classesPerWeekEn: '5–6 Classes / Week',
    durationBn: 'প্রতি ক্লাস ৪৫–৬০ মিনিট',
    durationEn: '45–60 Minutes / Session',
    hadiyaLabelBn: 'আলোচনা সাপেক্ষে',
    hadiyaLabelEn: 'By Discussion',
    featuresBn: [
      'দৈনিক সবক, সাত সবক ও আমুখতা পদ্ধতি',
      'হিফজ তত্ত্বাবধায়কের সাপ্তাহিক পরীক্ষা',
      'অভিভাবকের জন্য সরাসরি অগ্রগতি প্রতিবেদন',
      'কোর্স শেষে একাডেমির অফিসিয়াল সনদ',
    ],
    featuresEn: [
      'Daily Sabaq, Sabqi & Manzil cycles',
      'Weekly assessment by Hifz supervisor',
      'Direct parent progress briefings',
      'Official completion certificate',
    ],
    recommended: false,
    order: 3,
    isStarter: true,
  },
  {
    id: 'pkg-family-combo',
    titleBn: 'ফ্যামিলি ও প্রবাসী কম্বো',
    titleEn: 'Family & Diaspora Combo',
    subtitleBn: 'একই পরিবারের একাধিক সদস্যের জন্য বিশেষ ব্যবস্থা',
    subtitleEn: 'Tailored plan for siblings and families worldwide',
    classesPerWeekBn: 'কাস্টম সাপ্তাহিক রুটিন',
    classesPerWeekEn: 'Custom Weekly Schedule',
    durationBn: 'সদস্য অনুযায়ী নমনীয় সময়',
    durationEn: 'Flexible Per Member',
    hadiyaLabelBn: 'আলোচনা সাপেক্ষে',
    hadiyaLabelEn: 'By Discussion',
    featuresBn: [
      'একই পরিবারের সবার জন্য সুবিধাজনক সময়সূচি',
      'ভাই ও বোনদের জন্য পৃথক শিক্ষক প্যানেল',
      'ইউরোপ, যুক্তরাজ্য, মধ্যপ্রাচ্য ও আমেরিকা টাইমজোন',
      'একক ড্যাশবোর্ডে সবার অগ্রগতি পর্যবেক্ষণ',
    ],
    featuresEn: [
      'Coordinated timings for the whole family',
      'Separate male and female instructors',
      'UK, Europe, Middle East & US timezones',
      'Unified progress tracking & support',
    ],
    recommended: false,
    order: 4,
    isStarter: true,
  },
];

export const STARTER_ARTICLES: Article[] = [
  {
    id: 'article-makharij-basics',
    titleBn: 'সহিহ কুরআন তিলাওয়াতের প্রথম শর্ত: মাখরাজের গুরুত্ব ও অনুশীলন',
    titleEn: 'The Foundation of Accurate Recitation: Importance of Makharij',
    category: 'tajweed',
    excerptBn: 'আরবি ২৯টি হরফের সঠিক উচ্চারণস্থান না জানলে অর্থ বদলে যাওয়ার ঝুঁকি থাকে। জানুন সহজ অনুশীলনের ৫টি কার্যকর কৌশল।',
    excerptEn: 'Learn why precise articulation points (Makharij) preserve the meaning of the Quran and five practical ways to master them.',
    bodyBn: `পবিত্র কুরআন তিলাওয়াত করার সময় প্রতিটি আরবি হরফকে তার নিজস্ব উচ্চারণস্থান বা মাখরাজ থেকে আদায় করা অত্যন্ত জরুরি। বাংলা ভাষার উচ্চারণের সাথে আরবি হরফের উচ্চারণের বেশ কিছু পার্থক্য রয়েছে—যেমন ح (হা), ع (আইন), ص (স্বদ), ض (দ্বদ) এবং ق (ক্বফ)।

১. সরাসরি শিক্ষকের কাছ থেকে শ্রবণ করুন:
মাখরাজ কখনোই কেবল বই পড়ে পুরোপুরি শেখা যায় না। অভিজ্ঞ হাফেজ বা কারী উস্তাযের সামনে উচ্চারণ করে ভুল শুধরে নেওয়াই সবচেয়ে নির্ভরযোগ্য উপায়।

২. গলার হরফগুলো (হুরূফে হালকী) আলাদা করুন:
ء هـ (হালকের শুরু), ع ح (মাঝখান) এবং غ خ (শেষ প্রান্ত) — আয়নার সামনে দাঁড়িয়ে প্রতিদিন ৫ মিনিট ধীরে ধীরে মশক করুন।

৩. মোটা ও পাতলা হরফের পার্থক্য:
خ ص ض غ ط ق ظ — এই ৭টি হরফ সর্বদা মোটা করে পড়তে হয়। বাকি অধিকাংশ হরফ সাধারণত পাতলা করে উচ্চারণ করা হয়।

৪. ধীরগতিতে (তারতীলসহ) তিলাওয়াত:
তাড়াহুড়া করে পড়লে মাখরাজ ও গুন্নাহ নষ্ট হয়। অল্প পড়ুন কিন্তু স্পষ্ট ও সুন্দরভাবে পড়ুন।

৫. নিয়মিত রেকর্ড শুনে সংশোধন:
নিজের তিলাওয়াত মোবাইল ফোনে রেকর্ড করে প্রসিদ্ধ কারীদের তিলাওয়াতের সাথে মিলিয়ে দেখুন এবং ক্লাসে উস্তাযকে শোনান।`,
    bodyEn: `Pronouncing each Arabic letter from its exact articulation point (Makhraj) is essential when reciting the Holy Quran. Several Arabic letters such as ح, ع, ص, ض, and ق have no exact equivalent in English or Bengali.

1. Learn Directly from a Qualified Teacher:
Makharij cannot be perfected from books alone. Reciting live before an experienced Hafiz or Qari ensures immediate gentle correction.

2. Practice Throat Letters Separately:
Distinguish the lower throat (ء هـ), middle throat (ع ح), and upper throat (غ خ) with slow, mindful repetition for five minutes daily.

3. Master Heavy vs. Light Letters:
The seven elevated letters (خ ص ض غ ط ق ظ) are consistently pronounced with fullness, while most remaining letters stay light.

4. Recite with Calm Pace (Tarteel):
Rushing blurs articulation and elongations. Recite fewer verses with clarity and poise.

5. Listen and Self-Check:
Record a short recitation, compare gently with an acclaimed Qari, and bring questions to your next 1-to-1 class.`,
    authorBn: 'তাজবীদ বিভাগ, সহজ কুরআন শিক্ষা বাংলাদেশ',
    authorEn: 'Tajweed Faculty, Easy Learn Quran Bangladesh',
    readTimeBn: '৪ মিনিট পাঠ',
    readTimeEn: '4 min read',
    dateLabel: 'তাজবীদ গাইড',
    arabicVerse: 'وَرَتِّلِ الْقُرْآنَ تَرْتِيلًا',
    featured: true,
    order: 1,
    isStarter: true,
  },
  {
    id: 'article-kids-online-tips',
    titleBn: 'প্রবাসী শিশুদের ঘরে বসে কুরআন শেখার আগ্রহ তৈরির ৭টি উপায়',
    titleEn: '7 Practical Ways to Inspire Diaspora Children to Love Quran Learning',
    category: 'article',
    excerptBn: 'ইউরোপ, আমেরিকা বা মধ্যপ্রাচ্যের ব্যস্ত স্কুল রুটিনের মাঝেও সন্তানকে আনন্দের সাথে কুরআনের সাথে যুক্ত রাখার অভিভাবক গাইড।',
    excerptEn: 'A practical parent guide for balancing busy school schedules abroad with joyful, consistent Quran study at home.',
    bodyBn: `প্রবাসে বড় হওয়া শিশুদের জন্য ইংরেজি বা স্থানীয় ভাষার পরিবেশে আরবি ও কুরআন শিক্ষা কিছুটা চ্যালেঞ্জিং মনে হতে পারে। তবে সঠিক পরিবেশ ও ভালোবাসাপূর্ণ পদ্ধতির মাধ্যমে শিশুরা খুব দ্রুত কুরআনের প্রতি গভীর অনুরাগী হয়ে ওঠে।

• নির্দিষ্ট ও শান্ত সময় নির্ধারণ: স্কুল থেকে ফিরে বিশ্রামের পর প্রতিদিন একই সময়ে ক্লাসের রুটিন রাখুন।
• ছোট ছোট লক্ষ্য ও উৎসাহ: একটি সূরা বা কায়দার পাঠ শেষ হলে আন্তরিক প্রশংসা করুন।
• ১-টু-১ ব্যক্তিগত মনোযোগ: দলগত ভিড়ের চেয়ে একজন বন্ধুসুলভ শিক্ষকের সাথে ১-টু-১ ক্লাসে শিশু বেশি স্বাচ্ছন্দ্য বোধ করে।
• ড্যাশবোর্ডে অগ্রগতি দেখা: প্রতি সপ্তাহে সন্তানের উপস্থিতি ও তাজবীদ স্কোর একসাথে দেখলে শিশুর আত্মবিশ্বাস বাড়ে।
• পরিবারের সবার অংশগ্রহণ: মাগরিব বা ফজরের পর পরিবারসহ ১০ মিনিট কুরআন তিলাওয়াত ও দোয়া করুন।
• ধৈর্য ও দোয়া: কখনোই কঠোরভাবে চাপ দেবেন না; বরং আল্লাহর কাছে সন্তানের জন্য আন্তরিক দোয়া করুন।`,
    bodyEn: `Raising children abroad while nurturing a deep connection with the Quran takes consistency, warmth, and patience. With a supportive environment, young learners quickly look forward to their sessions.

• Keep a Calm, Predictable Routine: Choose a consistent daily slot when your child is rested and alert.
• Celebrate Small Milestones: Praise effort whenever a Qaida lesson or short Surah is completed.
• Benefit from 1-to-1 Focus: Friendly individual attention builds confidence much faster than crowded group calls.
• Review Progress Together: Checking attendance and Tajweed scores on the dashboard keeps children motivated.
• Model Quran at Home: Ten quiet minutes of family recitation after Maghrib or Fajr leaves a lasting impression.
• Lead with Gentleness and Dua: Avoid harsh pressure and ask Allah sincerely to place love for His Book in their hearts.`,
    authorBn: 'একাডেমিক পরিচালনা পরিষদ',
    authorEn: 'Academic Advisory Team',
    readTimeBn: '৫ মিনিট পাঠ',
    readTimeEn: '5 min read',
    dateLabel: 'অভিভাবক গাইড',
    arabicVerse: 'رَبِّ هَبْ لِي مِنَ الصَّالِحِينَ',
    featured: true,
    order: 2,
    isStarter: true,
  },
  {
    id: 'article-daily-duas',
    titleBn: 'শিক্ষার্থীদের দৈনন্দিন আমলের জরুরি ৫টি মাসনূন দোয়া',
    titleEn: '5 Essential Daily Masnoon Duas for Every Student',
    category: 'dua',
    excerptBn: 'জ্ঞান বৃদ্ধি, ঘুম, খাবার ও পড়াশোনার বরকতের জন্য শিশু ও বড়দের নিয়মিত মুখস্থ করার মতো সংক্ষিপ্ত দোয়া সমূহ।',
    excerptEn: 'Short authentic supplications for seeking beneficial knowledge, gratitude before meals, and peace at bedtime.',
    bodyBn: `কুরআন শিক্ষার পাশাপাশি দৈনন্দিন মাসনূন দোয়ার চর্চা একজন মুসলিমের জীবনকে বরকতময় করে তোলে।

১. জ্ঞান বৃদ্ধির দোয়া:
رَبِّ زِدْنِي عِلْمًا
অর্থ: হে আমার প্রতিপালক! আমার জ্ঞান বৃদ্ধি করে দিন।

২. পড়াশোনা শুরু করার দোয়া:
رَبِّ اشْرَحْ لِي صَدْرِي وَيَسِّرْ لِي أَمْرِي
অর্থ: হে আমার রব! আমার বক্ষ প্রশস্ত করে দিন এবং আমার কাজ সহজ করে দিন।

৩. খাবারের আগের দোয়া:
بِسْمِ اللَّهِ وَعَلَى بَرَكَةِ اللَّهِ
অর্থ: আল্লাহর নামে এবং আল্লাহর বরকতের ওপর শুরু করছি।

৪. ঘুমানোর আগের দোয়া:
اللَّهُمَّ بِاسْمِكَ أَمُوتُ وَأَحْيَا
অর্থ: হে আল্লাহ! আপনার নামেই আমি মৃত্যুবরণ করি (ঘুমাই) এবং আপনার নামেই জীবিত হই (জাগ্রত হই)।

৫. পিতা-মাতার জন্য দোয়া:
رَبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا
অর্থ: হে আমার প্রতিপালক! তাঁদের উভয়ের প্রতি দয়া করুন, যেমন তাঁরা আমাকে শৈশবে লালন-পালন করেছেন।`,
    bodyEn: `Alongside accurate recitation, practicing daily Masnoon duas brings barakah and mindfulness into every part of a student’s day.

1. For Increase in Knowledge:
رَبِّ زِدْنِي عِلْمًا — "My Lord, increase me in knowledge."

2. Before Beginning Study:
رَبِّ اشْرَحْ لِي صَدْرِي وَيَسِّرْ لِي أَمْرِي — "My Lord, expand my chest and ease my task for me."

3. Before Meals:
بِسْمِ اللَّهِ وَعَلَى بَرَكَةِ اللَّهِ — "In the name of Allah and with the blessings of Allah."

4. Before Sleep:
اللَّهُمَّ بِاسْمِكَ أَمُوتُ وَأَحْيَا — "O Allah, in Your name I die and I live."

5. For Parents:
رَبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا — "My Lord, have mercy upon them as they brought me up when I was small."`,
    authorBn: 'মাসায়েল ও দোয়া বিভাগ',
    authorEn: 'Masail & Dua Section',
    readTimeBn: '৩ মিনিট পাঠ',
    readTimeEn: '3 min read',
    dateLabel: 'দোয়া ও আমল',
    arabicVerse: 'رَبِّ زِدْنِي عِلْمًا',
    featured: false,
    order: 3,
    isStarter: true,
  },
  {
    id: 'article-hifz-revision',
    titleBn: 'হিফজুল কুরআন দীর্ঘদিন মনে রাখার “সবক-সাত সবক-আমুখতা” পদ্ধতি',
    titleEn: 'The Proven Sabaq–Sabqi–Manzil Method for Lasting Hifz Retention',
    category: 'masail',
    excerptBn: 'নতুন আয়াত মুখস্থের চেয়ে পুরোনো পড়া ধরে রাখাই হিফজের আসল সাফল্য। জানুন একাডেমির পরীক্ষিত তিন-স্তরের রিভিশন কাঠামো।',
    excerptEn: 'Why consistent revision matters more than speed, and how our structured three-tier cycle keeps memorized pages strong.',
    bodyBn: `কুরআন মুখস্থ করা আল্লাহর এক অসাধারণ নেয়ামত, আর তা দীর্ঘদিন স্মৃতিতে সংরক্ষণ করার জন্য প্রয়োজন সুশৃঙ্খল রিভিশন পদ্ধতি। সহজ কুরআন শিক্ষা বাংলাদেশে আমরা ঐতিহ্যবাহী তিন-স্তরের নিয়ম অনুসরণ করি:

১. সবক (নতুন পাঠ):
প্রতিদিন শিক্ষার্থীর সক্ষমতা অনুযায়ী অল্প কিন্তু নিশ্চিত পরিমাণ নতুন আয়াত বিশুদ্ধ তাজবীদসহ মুখস্থ করা।

২. সাত সবক (সাম্প্রতিক রিভিশন):
গত ৭ দিনে যা কিছু মুখস্থ হয়েছে, প্রতিদিন নতুন সবকের পরপরই তা না দেখে শোনানো।

৩. আমুখতা / মানযিল (পুরোনো রিভিশন):
আগের মুখস্থকৃত পারাগুলো নির্দিষ্ট চক্রাকারে প্রতিদিন অন্তত আধা পারা বা এক পারা করে তিলাওয়াত করা।

এই তিনটি স্তর নিয়মিত মেনে চললে শিক্ষার্থী চাপমুক্তভাবে, আত্মবিশ্বাসের সাথে এবং ভুলমুক্তভাবে হিফজ সম্পন্ন করতে পারেন, ইনশাআল্লাহ।`,
    bodyEn: `Memorizing the Quran is an immense blessing, and safeguarding those verses requires steady revision. At Easy Learn Quran Bangladesh, we follow the classical three-tier cycle:

1. Sabaq (New Lesson):
A realistic daily portion recited accurately with Tajweed rules before committing it to memory.

2. Sabqi (Recent Revision):
Reciting the past seven days of newly memorized lines without looking to lock them into short-term memory.

3. Manzil (Older Revision):
Rotating through earlier memorized juz systematically every week so nothing fades over time.

When balanced patiently, students progress calmly with lasting accuracy and confidence, InshaAllah.`,
    authorBn: 'হিফজুল কুরআন বিভাগ',
    authorEn: 'Hifz-ul-Quran Department',
    readTimeBn: '৪ মিনিট পাঠ',
    readTimeEn: '4 min read',
    dateLabel: 'হিফজ নির্দেশিকা',
    arabicVerse: 'وَلَقَدْ يَسَّرْنَا الْقُرْآنَ لِلذِّكْرِ',
    featured: false,
    order: 4,
    isStarter: true,
  },
];

export const STARTER_GALLERY: GalleryItem[] = [
  {
    id: 'gallery-online-classroom',
    titleBn: '১-টু-১ লাইভ কুরআন পাঠদান পরিবেশ',
    titleEn: '1-to-1 Live Quran Learning Environment',
    captionBn: 'ঘরে বসেই শান্ত ও মনোযোগী পরিবেশে অভিজ্ঞ উস্তায ও মুয়াল্লিমার সাথে সরাসরি তাজবীদ অনুশীলন।',
    captionEn: 'Calm, focused online sessions with certified teachers directly from home.',
    mediaType: 'photo',
    categoryBn: 'ক্লাস পরিবেশ',
    categoryEn: 'Classroom',
    imageUrl: '/assets/optimized/og-banner-1024.webp',
    order: 1,
    isStarter: true,
  },
  {
    id: 'gallery-student-portal',
    titleBn: 'ডিজিটাল স্টুডেন্ট ড্যাশবোর্ড ও প্রোগ্রেস ট্র্যাকার',
    titleEn: 'Digital Student Dashboard & Progress Tracker',
    captionBn: 'প্রতিটি শিক্ষার্থীর উপস্থিতি, তাজবীদ স্কোর, মুখস্থ অগ্রগতি এবং উস্তাযের মন্তব্য অনলাইনে সংরক্ষিত থাকে।',
    captionEn: 'Attendance, Tajweed scores, memorization milestones, and teacher remarks tracked online.',
    mediaType: 'photo',
    categoryBn: 'প্রযুক্তি ও পোর্টাল',
    categoryEn: 'Portal',
    imageUrl: '/assets/optimized/gallery-portal-1024.webp',
    order: 2,
    isStarter: true,
  },
  {
    id: 'gallery-academy-identity',
    titleBn: 'সহজ কুরআন শিক্ষা বাংলাদেশ — অফিসিয়াল ব্যানার',
    titleEn: 'Easy Learn Quran Bangladesh — Official Emblem',
    captionBn: '২০২০ সাল থেকে বিশ্বব্যাপী বাংলা ভাষাভাষী শিক্ষার্থীদের সহিহ কুরআন ও মাসায়েল শিক্ষার বিশ্বস্ত প্রতিষ্ঠান।',
    captionEn: 'Serving Bengali-speaking families worldwide with authentic Quran education since 2020.',
    mediaType: 'photo',
    categoryBn: 'একাডেমি পরিচিতি',
    categoryEn: 'Academy',
    imageUrl: '/assets/optimized/gallery-emblem-1024.webp',
    order: 3,
    isStarter: true,
  },
  {
    id: 'gallery-live-demo-video',
    titleBn: 'অনলাইন ক্লাস পরিচিতি ও তাজবীদ ডেমো সেশন',
    titleEn: 'Online Class Orientation & Tajweed Demo Session',
    captionBn: 'কীভাবে আমাদের ১-টু-১ লাইভ ক্লাসরুম ও সবক বোর্ড কাজ করে তা জানতে ৩ দিনের ফ্রি ট্রায়াল ক্লাস বুক করুন।',
    captionEn: 'Book a 3 Days Free Trial Class to experience our interactive 1-to-1 live classroom firsthand.',
    mediaType: 'video',
    categoryBn: 'ভিডিও পরিচিতি',
    categoryEn: 'Video Tour',
    imageUrl: '/assets/optimized/gallery-demo-1024.webp',
    videoUrl: 'https://www.facebook.com/Easylearnquranbd',
    order: 4,
    isStarter: true,
  },
];

export const STARTER_POLICIES: PolicyDoc[] = [
  {
    id: 'policy-payment-refund',
    slug: 'payment-refund',
    titleBn: 'পেমেন্ট ও অর্থ ফেরত নীতিমালা',
    titleEn: 'Payment & Refund Policy',
    summaryBn: 'হাদিয়া নির্ধারণ, পরিশোধের পদ্ধতি এবং অর্থ ফেরতের স্বচ্ছ নিয়মাবলি।',
    summaryEn: 'Transparent guidelines covering hadiya arrangement, payment channels, and refund requests.',
    bodyBn: `১. হাদিয়া নির্ধারণ:
আমাদের প্রতিটি কোর্স ১-টু-১ ব্যক্তিগত পদ্ধতিতে পরিচালিত হয়। কোর্সের ধরন, সপ্তাহে ক্লাসের সংখ্যা ও শিক্ষার্থীর অবস্থান বিবেচনা করে পারস্পরিক আলোচনা সাপেক্ষে মাসিক হাদিয়া নির্ধারণ করা হয়।

২. পরিশোধ পদ্ধতি:
হাদিয়া প্রতি মাসের শুরুতে একাডেমি কর্তৃক অনুমোদিত নিরাপদ ব্যাংক, মোবাইল ব্যাংকিং (বিকাশ/নগদ) অথবা আন্তর্জাতিক রেমিট্যান্স মাধ্যম দিয়ে পরিশোধ করা যাবে।

৩. অর্থ ফেরত (Refund) নীতিমালা:
কোনো শিক্ষার্থী যদি অনিবার্য কারণে ক্লাস শুরুর আগেই ভর্তি বাতিল করেন, অথবা একাডেমি নির্ধারিত শিক্ষক/সময় সরবরাহ করতে না পারে, তবে ৭ কর্মদিবসের মধ্যে যাচাই-বাছাই সাপেক্ষে পরিশোধকৃত অব্যবহৃত হাদিয়া ফেরত দেওয়া হবে।

৪. চলমান মাসের ক্ষেত্রে:
ইতিমধ্যে সম্পন্ন হওয়া ক্লাসগুলোর হাদিয়া ফেরতযোগ্য নয়। তবে জরুরি প্রয়োজনে পরবর্তী মাসের জন্য ক্লাস স্থগিত (Hold) রাখার সুবিধা আলোচনা সাপেক্ষে দেওয়া হয়।

যোগাযোগ: easylearnquranbd@gmail.com | হেল্পলাইন: +8801518-494454`,
    bodyEn: `1. Hadiya Arrangement:
All programs are conducted privately 1-to-1. Monthly hadiya is agreed through mutual discussion based on the course level, weekly class frequency, and family circumstances.

2. Payment Methods:
Monthly hadiya is payable via approved bank transfer, local mobile financial services (bKash/Nagad), or verified international transfer channels provided after admission approval.

3. Refund Eligibility:
If an admission is cancelled before classes begin, or if the academy cannot provide the agreed schedule/instructor, unused hadiya is eligible for refund within 7 working days upon review.

4. Ongoing Month Credits:
Completed sessions are non-refundable. In genuine emergencies, families may request a temporary pause or credit rollover to the following month by contacting the office.

Support: easylearnquranbd@gmail.com | Helpline: +8801518-494454`,
    updatedLabel: 'হালনাগাদ: ২০২৬',
    order: 1,
    isStarter: true,
  },
  {
    id: 'policy-privacy',
    slug: 'privacy',
    titleBn: 'গোপনীয়তা নীতিমালা',
    titleEn: 'Privacy Policy',
    summaryBn: 'শিক্ষার্থী ও অভিভাবকদের ব্যক্তিগত তথ্যের সুরক্ষা ও নিরাপদ ব্যবহারের অঙ্গীকার।',
    summaryEn: 'Our commitment to safeguarding student and parent personal information.',
    bodyBn: `১. সংগৃহীত তথ্য:
ভর্তি, ফ্রি ট্রায়াল বুকিং বা শিক্ষক আবেদনের সময় আমরা কেবল প্রয়োজনীয় তথ্য যেমন নাম, ইমেইল, ফোন/হোয়াটসঅ্যাপ নম্বর, দেশ, বয়স ও পছন্দের কোর্স সংগ্রহ করি।

২. তথ্যের ব্যবহার:
সংগৃহীত তথ্য কেবল ক্লাস পরিচালনা, শিক্ষক নির্ধারণ, স্টুডেন্ট ড্যাশবোর্ডে অগ্রগতি প্রদর্শন এবং একাডেমিক যোগাযোগের জন্য ব্যবহৃত হয়।

৩. তৃতীয় পক্ষের সাথে শেয়ার না করা:
আমরা কখনোই কোনো শিক্ষার্থী বা অভিভাবকের ব্যক্তিগত তথ্য বিজ্ঞাপনদাতা বা অন্য কোনো তৃতীয় পক্ষের কাছে বিক্রি বা হস্তান্তর করি না।

৪. ডেটা নিরাপত্তা:
শিক্ষার্থীদের ড্যাশবোর্ড তথ্য, ভর্তি আবেদন এবং যোগাযোগ বার্তা কঠোর অ্যাক্সেস কন্ট্রোল ও নিরাপদ ক্লাউড ডাটাবেজে সংরক্ষিত থাকে। কেবল সংশ্লিষ্ট শিক্ষার্থী এবং অনুমোদিত একাডেমি অ্যাডমিনই নিজ নিজ তথ্য দেখতে পারেন।

৫. তথ্য সংশোধন বা মুছে ফেলা:
যেকোনো সময় আপনার ব্যক্তিগত তথ্য সংশোধন বা অ্যাকাউন্ট মুছে ফেলার অনুরোধ করতে আমাদের অফিসিয়াল ইমেইলে যোগাযোগ করুন।`,
    bodyEn: `1. Information We Collect:
We collect only essential academic details during admission, free trial booking, or team applications—such as name, email, phone/WhatsApp, country, age, and preferred course.

2. How We Use Information:
Data is used strictly for teacher matching, class scheduling, dashboard progress tracking, and official academy communication.

3. Zero Third-Party Sharing:
We never sell, rent, or trade student or parent information with advertisers or external third parties.

4. Data Security:
Student records, admission forms, and trial inquiries are stored behind strict role-based security rules so only the student owner or authorized academy administrators can access private details.

5. Data Updates & Deletion:
Families may request updates or account deletion at any time by emailing easylearnquranbd@gmail.com.`,
    updatedLabel: 'হালনাগাদ: ২০২৬',
    order: 2,
    isStarter: true,
  },
  {
    id: 'policy-terms',
    slug: 'terms',
    titleBn: 'ব্যবহারের শর্তাবলি',
    titleEn: 'Terms & Conditions',
    summaryBn: 'ওয়েবসাইট, ড্যাশবোর্ড এবং অনলাইন ক্লাসে অংশগ্রহণের সাধারণ নিয়মাবলি।',
    summaryEn: 'General rules governing use of our website, student portal, and live classes.',
    bodyBn: `১. একাডেমিক শৃঙ্খলা ও আদব:
সকল শিক্ষার্থী ও অভিভাবকের প্রতি অনুরোধ, ক্লাসের নির্ধারিত সময়ে উপস্থিত থাকুন এবং শিক্ষক ও সহপাঠীদের সাথে শালীন ইসলামী আদব বজায় রাখুন।

২. অ্যাকাউন্ট নিরাপত্তা:
ভর্তির সময় ব্যবহৃত ইমেইল, পাসওয়ার্ড এবং অনুমোদনের পর প্রাপ্ত শিক্ষার্থী আইডি (ELQBD-XXXX) ব্যক্তিগত ও গোপন রাখুন। একজনের অ্যাকাউন্ট অন্য কেউ ব্যবহার করতে পারবেন না।

৩. শিক্ষাসামগ্রী ব্যবহার:
একাডেমির দেওয়া পাঠ নোট, তাজবীদ গাইড ও প্রোগ্রেস রেকর্ড কেবল ব্যক্তিগত শিক্ষার উদ্দেশ্যে ব্যবহারযোগ্য; অনুমতি ছাড়া বাণিজ্যিকভাবে বিতরণ নিষিদ্ধ।

৪. সেবা পরিবর্তন ও উন্নয়ন:
শিক্ষার মান উন্নয়নের স্বার্থে একাডেমি যেকোনো সময় ক্লাস রুটিন, কোর্স কারিকুলাম বা নীতিমালা পরিমার্জন করার অধিকার সংরক্ষণ করে।`,
    bodyEn: `1. Academic Conduct & Adab:
Students and parents are expected to join sessions punctually and uphold respectful Islamic manners with faculty and staff.

2. Account Responsibility:
Keep your login email, password, and assigned Student ID (ELQBD-XXXX) confidential. Accounts are personal and may not be shared.

3. Use of Study Materials:
Lesson notes, Tajweed guides, and progress records provided by the academy are for personal educational use only and may not be redistributed commercially.

4. Service Updates:
To continuously improve educational quality, the academy reserves the right to refine schedules, curriculum outlines, or policy statements with notice.`,
    updatedLabel: 'হালনাগাদ: ২০২৬',
    order: 3,
    isStarter: true,
  },
  {
    id: 'policy-child-safety',
    slug: 'child-safety',
    titleBn: 'শিশু সুরক্ষা নীতিমালা',
    titleEn: 'Child Safety Policy',
    summaryBn: 'শিশু-কিশোর শিক্ষার্থীদের জন্য নিরাপদ, সম্মানজনক ও পর্দানশীন অনলাইন শিক্ষার নিশ্চয়তা।',
    summaryEn: 'Dedicated safeguards ensuring a respectful, transparent, and safe learning environment for children.',
    bodyBn: `১. অভিভাবকের তত্ত্বাবধান:
১২ বছরের নিচের সকল শিশুর ক্লাস অভিভাবকের জ্ঞাতসারে এবং সম্ভব হলে অভিভাবকের উপস্থিতিতে পরিচালিত হবে।

২. যাচাইকৃত ও পৃথক শিক্ষক প্যানেল:
আমাদের সকল উস্তায ও মুয়াল্লিমা শিক্ষিকা পরিচয় যাচাইকৃত ও অভিজ্ঞ। ছেলে-মেয়েদের জন্য সম্পূর্ণ পৃথক ব্যাচ এবং বোনদের জন্য কেবল নারী শিক্ষিকা নির্ধারিত থাকেন।

৩. নিরাপদ যোগাযোগ মাধ্যম:
শিক্ষার্থীর সাথে ক্লাস-সংক্রান্ত সকল যোগাযোগ কেবল অফিসিয়াল একাডেমি মাধ্যম (হোয়াটসঅ্যাপ হেল্পলাইন, ইমেইল ও লাইভ ক্লাসরুম) ব্যবহার করেই সম্পন্ন হবে।

৪. শূন্য-সহনশীলতা (Zero Tolerance):
যেকোনো ধরনের অশোভন আচরণ, ভয়ভীতি বা অসম্মানজনক কথাবার্তার বিরুদ্ধে একাডেমি শূন্য-সহনশীলতা নীতি অনুসরণ করে। কোনো অভিযোগ থাকলে অবিলম্বে +8801518-494454 নম্বরে অথবা easylearnquranbd@gmail.com ঠিকানায় জানান।`,
    bodyEn: `1. Parental Oversight:
Sessions for children under 12 are conducted with full parental awareness, and parents are warmly encouraged to remain nearby.

2. Vetted & Separate Faculty:
Every instructor is identity-verified and experienced. Boys’ and girls’ classes are strictly separated, with qualified female teachers serving sisters exclusively.

3. Official Communication Channels:
All scheduling and academic communication occurs through official academy channels—our helpline, email, and live classroom interface.

4. Zero-Tolerance Protection:
Any disrespectful, harsh, or inappropriate behavior is strictly prohibited. Parents may report any concern immediately at +8801518-494454 or easylearnquranbd@gmail.com for prompt leadership review.`,
    updatedLabel: 'হালনাগাদ: ২০২৬',
    order: 4,
    isStarter: true,
  },
  {
    id: 'policy-cancellation',
    slug: 'cancellation',
    titleBn: 'ক্লাস বাতিল ও পুনঃনির্ধারণ নীতিমালা',
    titleEn: 'Class Cancellation & Rescheduling Policy',
    summaryBn: 'ক্লাস পরিবর্তন, অনুপস্থিতি এবং মেক-আপ ক্লাস নেওয়ার সহজ ও ন্যায্য নিয়মাবলি।',
    summaryEn: 'Fair guidelines for rescheduling lessons, absences, and make-up sessions.',
    bodyBn: `১. পূর্বানুমতি ও সময় পরিবর্তন:
অনিবার্য কারণে কোনো ক্লাসে উপস্থিত হতে না পারলে ক্লাস শুরুর অন্তত ৪ ঘণ্টা আগে শিক্ষক অথবা একাডেমি হেল্পলাইনে জানান। সেক্ষেত্রে আলোচনা সাপেক্ষে মেক-আপ ক্লাসের ব্যবস্থা করা হবে।

২. পূর্বঘোষণা ছাড়া অনুপস্থিতি:
কোনো ধরনের খবর না দিয়ে নির্ধারিত সময়ে ক্লাসে অনুপস্থিত থাকলে শিক্ষক ১৫ মিনিট অপেক্ষা করবেন। পরবর্তীতে সেই ক্লাসটি সম্পন্ন হিসেবে গণ্য হবে।

৩. একাডেমি বা শিক্ষকের পক্ষ থেকে বাতিল হলে:
যদি শিক্ষক অসুস্থতা বা কারিগরি সমস্যার কারণে ক্লাস নিতে না পারেন, তবে সেই ক্লাসটি অবশ্যই অন্য সুবিধাজনক সময়ে পুনঃনির্ধারণ (Make-up) করে দেওয়া হবে।

৪. সাময়িক ছুটি ও বিরতি:
পরীক্ষা, সফর বা পারিবারিক প্রয়োজনে দীর্ঘ বিরতির প্রয়োজন হলে অন্তত ৩ দিন আগে অফিসিয়াল হোয়াটসঅ্যাপে জানিয়ে রাখা ভালো, যাতে আপনার নির্ধারিত স্লট ও শিক্ষক সংরক্ষিত থাকে।`,
    bodyEn: `1. Advance Notice for Rescheduling:
Please notify your teacher or academy support at least 4 hours before class if you need to reschedule. We will gladly arrange a make-up session subject to mutual availability.

2. Unannounced Absences:
If a student does not join without prior notice, the instructor will wait 15 minutes, after which the session is marked as completed.

3. Instructor or Technical Cancellations:
Whenever a class is cancelled by the academy or teacher due to illness or technical outage, a full make-up class is guaranteed at a convenient time.

4. Temporary Breaks:
For school exams, travel, or family commitments, please inform support 3 days in advance so your preferred schedule slot remains reserved.`,
    updatedLabel: 'হালনাগাদ: ২০২৬',
    order: 5,
    isStarter: true,
  },
];



