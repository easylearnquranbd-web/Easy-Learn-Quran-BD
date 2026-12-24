import type {
  Course,
  DayOfWeek,
  FaqItem,
  LiveClass,
  Notice,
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
  operationsBn: 'ঢাকা, বাংলাদেশ থেকে বিশ্বব্যাপী সম্পূর্ণ অনলাইনে পরিচালিত',
  operationsEn: 'Operated 100% online worldwide from Dhaka, Bangladesh',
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
  stat2Value: '২৫+ দেশ',
  stat2LabelBn: 'প্রবাসী শিক্ষার্থী',
  stat2LabelEn: 'Global Students',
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
  founderNameEn: 'S. M. Nazmul Hasan',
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


