import type { Article } from '../types';

/**
 * Additional flagship SEO article merged cleanly into the blog page without altering
 * existing Firestore starter seeding records or IDs.
 */
export const IMPORTANCE_OF_QURAN_ARTICLE: Article = {
  id: 'article-importance-quran-learning',
  titleBn: 'আধুনিক ও ব্যস্ত জীবনে পবিত্র কুরআন শিক্ষার গুরুত্ব',
  titleEn: 'The Importance of Learning the Holy Quran in Daily Life',
  category: 'article',
  excerptBn:
    'দেশ ও প্রবাসের ব্যস্ত রুটিনের মাঝেও কেন শিশু ও বড়দের জন্য প্রতিদিন সহিহ কুরআন শিক্ষা অপরিহার্য এবং কীভাবে তা সহজেই শুরু করা যায়।',
  excerptEn:
    'Why consistent Quran study remains vital for children and adults today, and how 1-to-1 online lessons help busy families stay connected.',
  bodyBn: `পবিত্র কুরআন সমগ্র মানবজাতির জন্য হিদায়াত, প্রশান্তি এবং সঠিক জীবনব্যবস্থার আলোকবর্তিকা। একজন মুসলিমের জন্য কুরআন কেবল পাঠ করার গ্রন্থ নয়—বরং চরিত্র গঠন, মানসিক শান্তি ও পরকালীন কল্যাণের প্রধান মাধ্যম।

১. শুদ্ধ নামায ও ইবাদতের ভিত্তি:
দৈনন্দিন পাঁচ ওয়াক্ত নামাযে আমরা কুরআনের সূরা ও আয়াত তিলাওয়াত করি। তাই সঠিক মাখরাজ ও তাজবীদসহ কুরআন পড়া শেখা প্রতিটি মুসলিমের জন্য অত্যন্ত গুরুত্বপূর্ণ।

২. সন্তানদের ঈমানি ও নৈতিক পরিচয়:
যুক্তরাজ্য, যুক্তরাষ্ট্র, কানাডা, ইউরোপ বা মধ্যপ্রাচ্যের মতো বহুসাংস্কৃতিক পরিবেশে বেড়ে ওঠা শিশুদের জন্য নিয়মিত কুরআন শিক্ষা তাদের ধর্মীয় পরিচয় ও পারিবারিক মূল্যবোধকে সুদৃঢ় করে।

৩. হৃদয়ের প্রশান্তি ও পারিবারিক বরকত:
যে ঘরে নিয়মিত কুরআন তিলাওয়াত হয়, সে ঘরে প্রশান্তি, শ্রদ্ধাবোধ ও আল্লাহর রহমত নেমে আসে।

৪. অনলাইনে ঘরে বসেই সহজ সমাধান:
ব্যস্ত কর্মজীবন বা দূরে মাদরাসা থাকার কারণে অনেকেই কুরআন শিক্ষা শুরু করতে পারেন না। ১-টু-১ লাইভ অনলাইন ক্লাসের মাধ্যমে এখন নিজের সুবিধাজনক সময়ে ঘরে বসেই শিশু থেকে প্রাপ্তবয়স্ক সবাই সহজে কুরআন শিখতে পারেন।`,
  bodyEn: `The Holy Quran is a timeless source of guidance, comfort, and moral clarity. For Muslim families navigating fast-paced modern life—whether in Bangladesh, the UK, the USA, Canada, Europe, or the Middle East—making room for accurate Quran learning nurtures lasting peace and strength.

1. Strengthening Daily Prayer:
Reciting accurately in Salah begins with learning proper pronunciation (Makharij) and foundational Tajweed rules.

2. Preserving Identity for Children Abroad:
For children growing up in multicultural communities, a steady connection with the Quran anchors their faith, language appreciation, and respectful character (Adab).

3. Calm Routine & Family Barakah:
Even twenty to thirty quiet minutes of recitation and revision brings structure, gratitude, and serenity into a busy household.

4. Accessible 1-to-1 Learning from Home:
Online learning removes commute challenges and rigid schedules. With personalized 1-to-1 sessions, both beginners and adults can learn comfortably at their own pace from trusted teachers.`,
  authorBn: 'একাডেমিক পরিচালনা পরিষদ, সহজ কুরআন শিক্ষা বাংলাদেশ',
  authorEn: 'Academic Team, Easy Learn Quran Bangladesh',
  readTimeBn: '৪ মিনিট পাঠ',
  readTimeEn: '4 min read',
  dateLabel: 'ইসলামিক গাইড',
  arabicVerse: 'خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ',
  featured: true,
  order: 0,
  isStarter: true,
};

export function mergeWithFlagshipArticles(articles: Article[]): Article[] {
  const hasFlagship = articles.some((a) => a.id === IMPORTANCE_OF_QURAN_ARTICLE.id);
  const combined = hasFlagship ? articles : [IMPORTANCE_OF_QURAN_ARTICLE, ...articles];
  return [...combined].sort((a, b) => (a.order ?? 99) - (b.order ?? 99));
}

export function getArticleBySlug(slug: string, articles: Article[]): Article | null {
  const map: Record<string, string> = {
    'importance-of-quran-learning': 'article-importance-quran-learning',
    'benefits-of-learning-quran-with-tajweed': 'article-makharij-basics',
    'how-to-teach-children-quran-at-home': 'article-kids-online-tips',
    'daily-masnoon-duas-for-students': 'article-daily-duas',
    'sabaq-sabqi-manzil-hifz-method': 'article-hifz-revision',
  };
  const targetId = map[slug];
  if (!targetId) return null;
  return mergeWithFlagshipArticles(articles).find((a) => a.id === targetId) || null;
}
