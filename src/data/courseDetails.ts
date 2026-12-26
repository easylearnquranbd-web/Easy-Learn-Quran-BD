export interface CourseFaqItem {
  qEn: string;
  qBn: string;
  aEn: string;
  aBn: string;
}

export interface CourseDetailContent {
  slug: string;
  firestoreCourseId: string;
  titleEn: string;
  titleBn: string;
  titleAr: string;
  levelEn: string;
  levelBn: string;
  durationEn: string;
  durationBn: string;
  ageGroupEn: string;
  ageGroupBn: string;
  classFormatEn: string;
  classFormatBn: string;
  introEn: string;
  introBn: string;
  whoShouldEnrollEn: string[];
  whoShouldEnrollBn: string[];
  objectivesEn: string[];
  objectivesBn: string[];
  whatYouLearnEn: string[];
  whatYouLearnBn: string[];
  outcomesEn: string[];
  outcomesBn: string[];
  approachEn: string;
  approachBn: string;
  faqs: CourseFaqItem[];
  relatedSlugs: string[];
}

export const COURSE_DETAILS: CourseDetailContent[] = [
  {
    slug: 'noorani-qaida',
    firestoreCourseId: 'course-noorani-qaida',
    titleEn: 'Noorani Qaida Online Course',
    titleBn: 'নূরানী কায়দা ও মাখরাজ শিক্ষা কোর্স',
    titleAr: 'القاعدة النورانية ومخارج الحروف',
    levelEn: 'Beginner Foundation',
    levelBn: 'প্রাথমিক ভিত্তি',
    durationEn: '3–6 Months (Self-paced)',
    durationBn: '৩–৬ মাস (শিক্ষার্থীর গতি অনুযায়ী)',
    ageGroupEn: 'Children (4+), Teens & Adult Beginners',
    ageGroupBn: 'শিশু (৪+), কিশোর ও নতুন প্রাপ্তবয়স্ক শিক্ষার্থী',
    classFormatEn: '1-to-1 Live Online Class · 30 Minutes',
    classFormatBn: '১-টু-১ লাইভ অনলাইন ক্লাস · ৩০ মিনিট',
    introEn:
      'Our Noorani Qaida Online Course builds a strong, accurate foundation for reading the Holy Quran from the very first Arabic letter. Guided live in 1-to-1 sessions, students progress patiently from letter recognition and articulation points (Makharij) to confidently joining words and verses.',
    introBn:
      'নূরানী কায়দা কোর্সটি একদম শুরু থেকে আরবি হরফ চেনা এবং বিশুদ্ধ উচ্চারণে পবিত্র কুরআন পড়ার শক্ত ভিত্তি গড়ে তোলে। ১-টু-১ লাইভ ক্লাসে শিক্ষার্থী ধাপে ধাপে মাখরাজ, হরকত, তানবীন, সাকিন ও তাশদীদ আয়ত্ত করে সরাসরি কুরআন তিলাওয়াতের জন্য প্রস্তুত হয়।',
    whoShouldEnrollEn: [
      'Young children starting their very first Quran lessons at home.',
      'Diaspora kids in the UK, USA, Canada, and Europe learning Arabic script alongside school.',
      'Adults who never had the opportunity to complete Qaida or want to fix letter pronunciation.',
    ],
    whoShouldEnrollBn: [
      'যেই শিশুরা একদম নতুনভাবে ঘরে বসে কুরআন পড়া শুরু করছে।',
      'যুক্তরাজ্য, যুক্তরাষ্ট্র, কানাডা, ইউরোপসহ প্রবাসী পরিবারে বেড়ে ওঠা শিশু-কিশোর।',
      'যেসকল বড়রা ছোটবেলায় কায়দা শেষ করতে পারেননি বা হরফের উচ্চারণ শুধরে নিতে চান।',
    ],
    objectivesEn: [
      'Recognize all 29 Arabic letters independently and in joined word forms.',
      'Articulate every letter accurately from its proper Makhraj.',
      'Master vowel signs, Sukoon, Tashdeed, Tanween, and basic elongation (Madd).',
      'Transition smoothly into fluent Nazera Quran recitation with confidence.',
    ],
    objectivesBn: [
      'আরবি ২৯টি হরফ একক ও যুক্ত অবস্থায় নির্ভুলভাবে চিনতে পারা।',
      'প্রতিটি হরফকে তার সঠিক মাখরাজ থেকে স্পষ্টভাবে উচ্চারণ করা।',
      'হরকত, তানবীন, সাকিন, তাশদীদ ও প্রাথমিক মাদ্দের নিয়ম আয়ত্ত করা।',
      'আত্মবিশ্বাসের সাথে দেখে দেখে কুরআন (নাজেরা) পড়ার উপযোগী হয়ে ওঠা।',
    ],
    whatYouLearnEn: [
      'Individual Arabic alphabet sounds and visual recognition drills',
      'Compound letter shapes and joining patterns',
      'Short vowels (Fatha, Kasra, Damma) and Tanween',
      'Standing vowels, Jazm/Sukoon, and Qalqalah fundamentals',
      'Tashdeed, Ghunnah, Madd basics, and short practice verses',
      'Selected short Surahs, Kalimahs, and daily Masnoon duas alongside Qaida',
    ],
    whatYouLearnBn: [
      'একক আরবি হরফ পরিচয় ও স্পষ্ট উচ্চারণ অনুশীলন',
      'যুক্ত হরফ (মুরাক্কাবাত) চেনা ও পড়ার নিয়ম',
      'হরকত (যবর, যের, পেশ) ও তানবীন',
      'জযম/সাকিন, খাড়া হরকত ও কলকলার প্রাথমিক ধারণা',
      'তাশদীদ, গুন্নাহ, মাদ্দের মৌলিক নিয়ম ও ছোট আয়াতের মশক',
      'পাশাপাশি ছোট সূরা, কালিমা ও দৈনন্দিন প্রয়োজনীয় মাসনূন দুআ',
    ],
    outcomesEn: [
      'Ability to read Arabic words and short Quranic verses independently.',
      'Strong pronunciation habits preventing common Bengali/English phonetic errors.',
      'Readiness to enroll in the Quran with Tajweed (Nazera) program.',
    ],
    outcomesBn: [
      'নিজে নিজে আরবি শব্দ ও কুরআনের ছোট আয়াত নির্ভুলভাবে পড়ার সক্ষমতা।',
      'সঠিক মাখরাজ ও উচ্চারণ অভ্যাস গড়ে ওঠা।',
      'পরবর্তী নাজেরা ও সহিহ তাজবীদ কোর্সে অংশগ্রহণের পূর্ণ প্রস্তুতি।',
    ],
    approachEn:
      'Teachers use calm, repetitive visual drills inside a live 1-to-1 room—never rushing a lesson until the student feels confident. Parents can track completed lessons and attendance directly from the student dashboard.',
    approachBn:
      '১-টু-১ লাইভ ক্লাসে শিক্ষার্থী একটি পাঠ ভালোভাবে আয়ত্ত না করা পর্যন্ত তাড়াহুড়া না করে যত্নসহকারে বারবার মশক করানো হয়। অভিভাবক ড্যাশবোর্ড থেকে সন্তানের অগ্রগতি ও উপস্থিতি নিয়মিত দেখতে পারেন।',
    faqs: [
      {
        qEn: 'What age is best to start Noorani Qaida?',
        qBn: 'নূরানী কায়দা শুরু করার উপযুক্ত বয়স কত?',
        aEn: 'Most children begin comfortably between ages 4 and 6, though older kids and adult beginners progress quickly too because classes are personalized 1-to-1.',
        aBn: 'সাধারণত ৪ থেকে ৬ বছর বয়স থেকেই শিশুরা সহজে শুরু করতে পারে। তবে ১-টু-১ ব্যক্তিগত পাঠদান হওয়ায় কিশোর ও প্রাপ্তবয়স্করাও দ্রুত শিখতে পারেন।',
      },
      {
        qEn: 'How long does it take to finish Noorani Qaida?',
        qBn: 'নূরানী কায়দা শেষ করতে কতদিন সময় লাগে?',
        aEn: 'Depending on weekly class frequency (3 or 5 days/week) and short daily practice at home, most students finish within 3 to 6 months.',
        aBn: 'সপ্তাহে ক্লাসের সংখ্যা (৩ বা ৫ দিন) ও বাসায় সামান্য অনুশীলনের ওপর ভিত্তি করে সাধারণত ৩ থেকে ৬ মাসের মধ্যে শেষ হয়।',
      },
    ],
    relatedSlugs: ['quran-with-tajweed', 'islamic-studies', 'arabic-language'],
  },
  {
    slug: 'quran-with-tajweed',
    firestoreCourseId: 'course-nazera-tajweed',
    titleEn: 'Quran with Tajweed Online Course',
    titleBn: 'সহিহ তাজবীদসহ কুরআন শিক্ষা (নাজেরা) কোর্স',
    titleAr: 'تلاوة القرآن الكريم والتجويد التطبيقي',
    levelEn: 'Intermediate · Applied Recitation',
    levelBn: 'মাধ্যমিক · ব্যবহারিক তিলাওয়াত',
    durationEn: '6–12 Months (Flexible)',
    durationBn: '৬–১২ মাস (নমনীয়)',
    ageGroupEn: 'Kids (6+), Brothers, Sisters & Adults',
    ageGroupBn: 'শিশু (৬+), ভাই, বোন ও প্রাপ্তবয়স্ক',
    classFormatEn: '1-to-1 Live Online Class · 30–40 Minutes',
    classFormatBn: '১-টু-১ লাইভ অনলাইন ক্লাস · ৩০–৪০ মিনিট',
    introEn:
      'Designed for learners who can recognize Arabic words and wish to recite the Holy Quran fluently, calmly, and accurately according to classical Tajweed rules. Every live session pairs real Quran recitation with practical, easy-to-follow correction.',
    introBn:
      'যারা আরবি দেখে পড়তে পারেন কিন্তু মাখরাজ ও তাজবীদের নিয়ম মেনে সুন্দর, শান্ত ও নির্ভুলভাবে সম্পূর্ণ কুরআন তিলাওয়াত করতে চান, তাদের জন্যই আমাদের এই ব্যবহারিক নাজেরা ও তাজবীদ কোর্স।',
    whoShouldEnrollEn: [
      'Students who have completed Noorani Qaida and are ready for Nazera.',
      'Working adults and parents wishing to correct hidden pronunciation mistakes.',
      'Sisters seeking a private female teacher for applied Tajweed improvement.',
    ],
    whoShouldEnrollBn: [
      'যারা নূরানী কায়দা শেষ করে এখন দেখে দেখে কুরআন (নাজেরা) শুরু করতে চান।',
      'কর্মজীবী ভাই ও অভিভাবকরা যারা নিজের তিলাওয়াতের ভুল শুধরে নিতে চান।',
      'বোন ও মায়েরা যারা পৃথক মুয়াল্লিমার কাছে পর্দার সাথে তাজবীদ শিখতে চান।',
    ],
    objectivesEn: [
      'Apply Makharij and letter characteristics (Sifaat) consistently during recitation.',
      'Master Noon Sakinah, Tanween, Meem Sakinah, and Ghunnah timings.',
      'Recite with accurate elongations (Madd), stopping (Waqf), and smooth Tarteel rhythm.',
    ],
    objectivesBn: [
      'তিলাওয়াতের সময় মাখরাজ ও সিফাত ধারাবাহিকভাবে মেনে চলা।',
      'নূন সাকিন, তানবীন, মীম সাকিন ও গুন্নাহর সঠিক প্রয়োগ আয়ত্ত করা।',
      'মাদ্দ, ওয়াকফ-ইবতিদা ও তারতীলসহ সাবলীলভাবে সম্পূর্ণ কুরআন পড়া।',
    ],
    whatYouLearnEn: [
      'Refining Makharij and distinguishing heavy vs. light letters',
      'Noon Sakinah & Tanween: Izhar, Idgham, Iqlab, and Ikhfa',
      'Meem Sakinah rules and Noon/Meem Mushaddadah Ghunnah',
      'Rules of Raa, Lam of Allah, and Qalqalah',
      'Primary & secondary elongations (Madd Asli and Madd Far’i)',
      'Waqf-e-Ibtida stopping signs and complete guided Nazera recitation',
    ],
    whatYouLearnBn: [
      'মাখরাজ ঝালাই এবং মোটা (তাফখীম) ও পাতলা (তারকীক) হরফের পার্থক্য',
      'নূন সাকিন ও তানবীন: ইযহার, ইদগাম, ইকলাব ও ইখফা',
      'মীম সাকিন ও নূন-মীম মুশাদ্দাদার গুন্নাহ',
      '‘র’ ও ‘লাম’-এর নিয়ম এবং কলকলা অনুশীলন',
      'মাদ্দে আসলী ও মাদ্দে ফারয়ীর ব্যবহারিক প্রয়োগ',
      'ওয়াকফ-ইবতিদার চিহ্ন ও সম্পূর্ণ কুরআনের ধারাবাহিক নাজেরা মশক',
    ],
    outcomesEn: [
      'Fluent, confident, and accurate Quran recitation with proper rhythm.',
      'Clear understanding of Tajweed rules applied directly to daily Salah and Tilawah.',
      'Optional readiness to enter our Hifz-ul-Quran or Juz Amma memorization track.',
    ],
    outcomesBn: [
      'নির্ভুল, সাবলীল ও প্রশান্তিময় কুরআন তিলাওয়াতের সক্ষমতা।',
      'নামায ও দৈনন্দিন তিলাওয়াতে তাজবীদের নিয়মগুলোর বাস্তব প্রয়োগ।',
      'ইচ্ছে করলে হিফজুল কুরআন বা আম্মাপারা মুখস্থ প্রোগ্রামে অংশগ্রহণের প্রস্তুতি।',
    ],
    approachEn:
      'Rather than memorizing abstract definitions alone, students learn each rule immediately inside the verses they recite daily, supported by gentle live correction and weekly Tajweed feedback notes.',
    approachBn:
      'শুধু তাত্ত্বিক সংজ্ঞা মুখস্থ করানোর পরিবর্তে প্রতিদিনের তিলাওয়াতের আয়াতগুলোর ভেতরেই হাতে-কলমে প্রতিটি নিয়ম অনুশীলন করানো হয় এবং ড্যাশবোর্ডে নিয়মিত মূল্যায়ন দেওয়া হয়।',
    faqs: [
      {
        qEn: 'Can sisters request a female Tajweed teacher?',
        qBn: 'বোনদের জন্য কি নারী মুয়াল্লিমা পাওয়া যাবে?',
        aEn: 'Yes. We provide completely separate male and female teacher panels so sisters can learn privately and comfortably.',
        aBn: 'জি, আমাদের একাডেমিতে ভাই ও বোনদের জন্য সম্পূর্ণ পৃথক শিক্ষক প্যানেল রয়েছে।',
      },
      {
        qEn: 'Do I need to know Arabic grammar to learn Tajweed?',
        qBn: 'তাজবীদ শিখতে কি আরবি ব্যাকরণ জানা জরুরি?',
        aEn: 'No. We teach applied Tajweed step-by-step directly from the Mushaf in plain Bengali or English.',
        aBn: 'না। সহজ বাংলা বা ইংরেজিতে সরাসরি কুরআন শরীফ দেখে ব্যবহারিকভাবে তাজবীদ শেখানো হয়।',
      },
    ],
    relatedSlugs: ['noorani-qaida', 'hifz-ul-quran', 'arabic-language'],
  },
  {
    slug: 'hifz-ul-quran',
    firestoreCourseId: 'course-hifz-quran',
    titleEn: 'Online Hifz-ul-Quran Classes',
    titleBn: 'অনলাইন হিফজুল কুরআন ও আম্মাপারা কোর্স',
    titleAr: 'تحفيظ القرآن الكريم وجزء عمّ',
    levelEn: 'Structured Memorization',
    levelBn: 'ধারাবাহিক হিফজ প্রোগ্রাম',
    durationEn: 'Ongoing (Juz Amma or Full Quran)',
    durationBn: 'চলমান (আম্মাপারা বা পূর্ণ কুরআন)',
    ageGroupEn: 'Kids (6+), Teens & Adults',
    ageGroupBn: 'শিশু (৬+), কিশোর ও প্রাপ্তবয়স্ক',
    classFormatEn: '1-to-1 Live Online Class · 45–60 Minutes',
    classFormatBn: '১-টু-১ লাইভ অনলাইন ক্লাস · ৪৫–৬০ মিনিট',
    introEn:
      'Memorize the Holy Quran systematically from home without interrupting school or family life. Whether your goal is Juz Amma, selected Surahs, or the complete Quran, our Hifz track follows the classic Sabaq, Sabqi, and Manzil cycle.',
    introBn:
      'স্কুল বা কর্মজীবনের ক্ষতি না করে ঘরে বসেই সুশৃঙ্খলভাবে কুরআন হিফজ করুন। জুয আম্মা, নির্বাচিত সূরা অথবা পূর্ণাঙ্গ ৩০ পারা হিফজ—প্রতিটি লক্ষ্যই অভিজ্ঞ হাফেজ শিক্ষকের তত্ত্বাবধানে সবক, সাত সবক ও আমুখতা পদ্ধতিতে পরিচালিত হয়।',
    whoShouldEnrollEn: [
      'Children and teens ready to memorize Juz Amma or begin full Hifz.',
      'Busy adults aiming to memorize selected Surahs or revise previously memorized Juz.',
      'Students seeking calm accountability and structured daily revision.',
    ],
    whoShouldEnrollBn: [
      'যে শিশুরা ও কিশোররা জুয আম্মা বা সম্পূর্ণ কুরআন হিফজ করতে চায়।',
      'ব্যস্ত প্রাপ্তবয়স্করা যারা নির্বাচিত সূরা মুখস্থ বা পুরোনো পারা রিভিশন করতে চান।',
      'যারা নিয়মিত ও দায়িত্বশীল শিক্ষকের তত্ত্বাবধানে হিফজ ধরে রাখতে চান।',
    ],
    objectivesEn: [
      'Build steady daily memorization momentum without burnout.',
      'Maintain long-term accuracy through structured revision cycles.',
      'Ensure Tajweed precision on every newly memorized verse.',
    ],
    objectivesBn: [
      'অতিরিক্ত চাপ ছাড়াই নিয়মিত ও টেকসইভাবে নতুন আয়াত মুখস্থ করা।',
      'সুশৃঙ্খল রিভিশন চক্রের মাধ্যমে মুখস্থ পড়া দীর্ঘদিন ধরে রাখা।',
      'প্রতিটি নতুন সবক বিশুদ্ধ তাজবীদসহ শোনানো।',
    ],
    whatYouLearnEn: [
      'Sabaq: Daily new portion verified for accuracy before memorizing',
      'Sabqi: Rolling 7-day revision locking recent lines into memory',
      'Manzil (Amukhta): Systematic rotation across older memorized Juz',
      'Tajweed checks, Mutashabihat awareness, and calm pacing',
      'Weekly progress summaries visible in the student dashboard',
    ],
    whatYouLearnBn: [
      'সবক: নতুন পাঠ বিশুদ্ধ তিলাওয়াত যাচাইয়ের পর মুখস্থ করা',
      'সাত সবক: গত ৭ দিনের মুখস্থ করা অংশের নিয়মিত রিভিশন',
      'আমুখতা (মানযিল): পুরোনো মুখস্থ পারাগুলোর চক্রাকার পুনরাবৃত্তি',
      'তাজবীদ যাচাই ও সদৃশ আয়াত (মুতাশাবিহাত) শনাক্তকরণ',
      'সাপ্তাহিক অগ্রগতি প্রতিবেদন ও অভিভাবকের সাথে সমন্বয়',
    ],
    outcomesEn: [
      'Strong, confident memorization backed by reliable retention habits.',
      'Balanced progress alongside school studies in any country.',
      'Steady spiritual discipline and love for daily Quran revision.',
    ],
    outcomesBn: [
      'নির্ভরযোগ্য রিভিশন অভ্যাসের মাধ্যমে শক্তিশালী ও নির্ভুল হিফজ।',
      'যেকোনো দেশের স্কুল রুটিনের সাথে সামঞ্জস্য রেখে ভারসাম্যপূর্ণ অগ্রগতি।',
      'প্রতিদিন কুরআন চর্চার স্থায়ী শৃঙ্খলা ও ভালোবাসা।',
    ],
    approachEn:
      'Quality always comes before speed. Each student receives an individualized daily target based on memory strength, school timetable, and revision load so nothing memorized is left behind.',
    approachBn:
      'দ্রুতগতির চেয়ে মান ও ধরে রাখাকেই আমরা সর্বাধিক গুরুত্ব দিই। শিক্ষার্থীর স্মৃতিশক্তি ও স্কুলের সময়সূচি বুঝে ব্যক্তিগত দৈনিক সবকের লক্ষ্য নির্ধারণ করা হয়।',
    faqs: [
      {
        qEn: 'Can my child memorize just Juz Amma first?',
        qBn: 'আমার সন্তান কি প্রথমে শুধু আম্মাপারা (জুয আম্মা) হিফজ করতে পারবে?',
        aEn: 'Yes! Many international families start with Juz Amma (30th Juz) or selected Surahs before committing to full Quran memorization.',
        aBn: 'অবশ্যই। অনেক অভিভাবকই প্রথমে আম্মাপারা বা প্রয়োজনীয় সূরাগুলো মুখস্থ করিয়ে তারপর পূর্ণাঙ্গ হিফজের সিদ্ধান্ত নেন।',
      },
      {
        qEn: 'How do parents monitor Hifz progress?',
        qBn: 'অভিভাবকরা কীভাবে হিফজের অগ্রগতি দেখবেন?',
        aEn: 'Every student dashboard tracks current Surah, memorization percentage, attendance, and teacher remarks.',
        aBn: 'প্রতিটি শিক্ষার্থীর ড্যাশবোর্ডে বর্তমান সূরা, মুখস্থ শতাংশ, উপস্থিতি ও উস্তাযের মন্তব্য নিয়মিত আপডেট থাকে।',
      },
    ],
    relatedSlugs: ['quran-with-tajweed', 'noorani-qaida', 'islamic-studies'],
  },
  {
    slug: 'islamic-studies',
    firestoreCourseId: 'course-kids-islamic',
    titleEn: 'Islamic Studies & Daily Masail Course',
    titleBn: 'ইসলামিক স্টাডিজ, দুআ ও মাসায়েল কোর্স',
    titleAr: 'الدراسات الإسلامية والأدعية والمسائل',
    levelEn: 'All Levels · Practical Deen',
    levelBn: 'সকল স্তর · ব্যবহারিক দ্বীনি শিক্ষা',
    durationEn: '4–6 Months (Ongoing Modules)',
    durationBn: '৪–৬ মাস (ধারাবাহিক মডিউল)',
    ageGroupEn: 'Kids, Teens, Brothers & Sisters',
    ageGroupBn: 'শিশু-কিশোর, ভাই ও বোন',
    classFormatEn: '1-to-1 Live Online Class · 30–40 Minutes',
    classFormatBn: '১-টু-১ লাইভ অনলাইন ক্লাস · ৩০–৪০ মিনিট',
    introEn:
      'Alongside Quran reading, understanding essential Islamic beliefs, prayer rulings, daily duas, and noble character helps Muslim families thrive with confidence. This course delivers warm, age-appropriate Islamic learning tailored for families in Bangladesh and abroad.',
    introBn:
      'কুরআন তিলাওয়াতের পাশাপাশি মৌলিক আকীদা, ওযু-নামাযের সঠিক নিয়ম, দৈনন্দিন মাসনূন দুআ এবং সুন্দর ইসলামী আদব-আখলাক শেখা প্রত্যেক মুসলিমের জন্য জরুরি। দেশ ও প্রবাসের শিশু-কিশোর ও বোনদের উপযোগী করে সহজ ভাষায় এই কোর্সটি সাজানো হয়েছে।',
    whoShouldEnrollEn: [
      'Children growing up in the UK, USA, Canada, and Europe needing structured Islamic basics.',
      'Sisters looking for a private class covering Salah rulings and daily Masail.',
      'Families wishing to pair Islamic Studies alongside Noorani Qaida or Tajweed.',
    ],
    whoShouldEnrollBn: [
      'প্রবাসে বড় হওয়া শিশু-কিশোর যারা সহজ বাংলা বা ইংরেজিতে দ্বীনের মৌলিক শিক্ষা চায়।',
      'বোন ও মায়েরা যারা নামায ও দৈনন্দিন জরুরি মাসায়েল পর্দার সাথে শিখতে চান।',
      'যারা নূরানী কায়দা বা তাজবীদের পাশাপাশি দ্বীনি আদব ও দুআ শেখাতে চান।',
    ],
    objectivesEn: [
      'Build accurate understanding of Iman, Five Pillars, Wudu, and Salah.',
      'Memorize essential Kalimahs, short Surahs, and everyday Masnoon duas.',
      'Nurture respectful manners (Adab) toward parents, elders, and community.',
    ],
    objectivesBn: [
      'ঈমান, ইসলামের পাঁচ স্তম্ভ, ওযু ও নামাযের সঠিক নিয়ম আয়ত্ত করা।',
      'কালিমা, ছোট সূরা ও দৈনন্দিন প্রয়োজনীয় মাসনূন দুআ মুখস্থ করা।',
      'পিতা-মাতা, গুরুজন ও সবার সাথে সুন্দর ইসলামী আচরণ গড়ে তোলা।',
    ],
    whatYouLearnEn: [
      'Pillars of Iman & Islam explained simply for young minds',
      'Step-by-step Wudu, Ghusl, Tayammum, and practical Salah guide',
      'Six Kalimahs and essential daily Masnoon duas with meanings',
      'Prophetic stories (Seerah) & lessons in honesty, kindness, and gratitude',
      'Essential Masail for brothers and dedicated separate classes for sisters',
    ],
    whatYouLearnBn: [
      'সহজ ভাষায় ঈমান ও ইসলামের মৌলিক স্তম্ভসমূহ',
      'ধাপে ধাপে ওযু, গোসল ও নামাযের ব্যবহারিক প্রশিক্ষণ',
      '৬ কালিমা ও অর্থসহ দৈনন্দিন মাসনূন দুআ',
      'নবী-রাসূলগণের শিক্ষণীয় ঘটনা, সততা, শ্রদ্ধা ও ইসলামী আদব',
      'দৈনন্দিন জরুরি মাসায়েল এবং বোনদের জন্য সম্পূর্ণ পৃথক ব্যাচ',
    ],
    outcomesEn: [
      'Confident daily practice of Salah and Masnoon supplications.',
      'Strong Islamic identity and moral awareness in a multicultural world.',
      'Natural curiosity to continue learning Quran and Seerah.',
    ],
    outcomesBn: [
      'দৈনন্দিন নামায ও মাসনূন দুআর নির্ভুল ও আত্মবিশ্বাসী চর্চা।',
      'প্রবাস বা দেশের আধুনিক পরিবেশেও সুদৃঢ় ইসলামী পরিচয় ও নৈতিকতা।',
      'কুরআন ও সীরাত সম্পর্কে জানার ইতিবাচক আগ্রহ।',
    ],
    approachEn:
      'Lessons stay engaging, respectful, and relatable—connecting Islamic principles to everyday school, home, and family scenarios without harshness or rote overload.',
    approachBn:
      'মুখস্থের চাপ না দিয়ে গল্প, বাস্তব উদাহরণ ও কোমল আচরণের মাধ্যমে দৈনন্দিন জীবনের সাথে মিলিয়ে দ্বীনের শিক্ষা দেওয়া হয়।',
    faqs: [
      {
        qEn: 'Can Islamic Studies be combined with Quran recitation?',
        qBn: 'কুরআন তিলাওয়াতের সাথে কি ইসলামিক স্টাডিজ একত্রে নেওয়া যায়?',
        aEn: 'Yes. Many students dedicate the last 10 minutes of their class to duas, Salah basics, or Islamic manners.',
        aBn: 'জি। অনেক শিক্ষার্থীই ক্লাসের শেষ ১০ মিনিট দুআ, নামায শিক্ষা ও আদব-কায়দার জন্য বরাদ্দ রাখেন।',
      },
    ],
    relatedSlugs: ['noorani-qaida', 'quran-with-tajweed', 'arabic-language'],
  },
  {
    slug: 'arabic-language',
    firestoreCourseId: 'course-arabic-language',
    titleEn: 'Online Arabic Language Classes',
    titleBn: 'অনলাইন আরবি ভাষা শিক্ষা কোর্স',
    titleAr: 'دورة اللغة العربية للمبتدئين',
    levelEn: 'Beginner to Elementary',
    levelBn: 'প্রাথমিক থেকে মাধ্যমিক',
    durationEn: '6 Months (Module-based)',
    durationBn: '৬ মাস (মডিউলভিত্তিক)',
    ageGroupEn: 'Teens, Adults & Curious Learners (10+)',
    ageGroupBn: 'কিশোর, তরুণ ও প্রাপ্তবয়স্ক (১০+)',
    classFormatEn: '1-to-1 Live Online Class · 30–40 Minutes',
    classFormatBn: '১-টু-১ লাইভ অনলাইন ক্লাস · ৩০–৪০ মিনিট',
    introEn:
      'Build a meaningful connection with the language of the Holy Quran. Our Online Arabic Language course introduces reading fluency, core Quranic vocabulary, and foundational grammar step-by-step in simple Bengali or English.',
    introBn:
      'পবিত্র কুরআনের ভাষা সরাসরি বোঝার প্রথম ধাপ হিসেবে সহজ বাংলা বা ইংরেজিতে আরবি ভাষা শিখুন। এই কোর্সে আরবি পড়া, বহুল ব্যবহৃত কুরআনিক শব্দভাণ্ডার এবং মৌলিক ব্যাকরণ ধাপে ধাপে শেখানো হয়।',
    whoShouldEnrollEn: [
      'Students who can read Quranic script and want to understand what they recite.',
      'Adults seeking practical foundations in Quranic Arabic vocabulary and structure.',
      'Parents who want to learn Arabic fundamentals alongside their older children.',
    ],
    whoShouldEnrollBn: [
      'যারা কুরআন পড়তে পারেন কিন্তু আয়াতের মূল অর্থ বুঝতে চান।',
      'প্রাপ্তবয়স্ক শিক্ষার্থী যারা কুরআনিক আরবির শব্দভাণ্ডার ও গঠন শিখতে চান।',
      'কিশোর-কিশোরী ও অভিভাবকরা যারা সহজ ভাষায় আরবি পড়া-বোঝা শুরু করতে চান।',
    ],
    objectivesEn: [
      'Recognize high-frequency words occurring throughout the Holy Quran.',
      'Understand basic noun, verb, and sentence structures.',
      'Read short Arabic passages and everyday Islamic phrases with confidence.',
    ],
    objectivesBn: [
      'কুরআনে সর্বাধিক ব্যবহৃত আরবি শব্দগুলো চিনতে ও অর্থ বলতে পারা।',
      'ইসম, ফে‘ল ও সহজ আরবি বাক্যগঠনের প্রাথমিক ধারণা অর্জন।',
      'ছোট আরবি বাক্য ও দৈনন্দিন ইসলামী পরিভাষা বুঝতে পারা।',
    ],
    whatYouLearnEn: [
      'Essential Quranic Arabic vocabulary grouped by theme',
      'Pronouns, prepositions, and attached suffixes',
      'Basic sentence patterns (nominal & verbal phrases)',
      'Simple past and present tense verb recognition',
      'Guided reading of short Surahs for direct meaning recognition',
    ],
    whatYouLearnBn: [
      'বিষয়ভিত্তিক বহুল ব্যবহৃত কুরআনিক আরবি শব্দভাণ্ডার',
      'সর্বনাম (দমীর), অব্যয় (হরফ) ও যুক্ত প্রত্যয়',
      'সহজ আরবি বাক্যগঠন (জুমলা ইসমিয়া ও ফে‘লিয়া)',
      'অতীত ও বর্তমান কালের মৌলিক ক্রিয়া চেনা',
      'ছোট সূরাগুলোর সরাসরি শব্দার্থ ও ভাবানুবাদ অনুশীলন',
    ],
    outcomesEn: [
      'Greater focus and reflection during Salah and daily Quran recitation.',
      'Practical vocabulary foundation for deeper Arabic or Tafsir study.',
      'Confidence reading simple Arabic words without constant translation lookup.',
    ],
    outcomesBn: [
      'নামায ও কুরআন তিলাওয়াতের সময় অধিক মনোযোগ ও উপলব্ধি।',
      'পরবর্তী উচ্চতর আরবি ও তাফসীর অধ্যয়নের শক্ত ভিত্তি।',
      'সহজ আরবি শব্দ ও বাক্য আত্মবিশ্বাসের সাথে বুঝতে পারা।',
    ],
    approachEn:
      'Complex grammar terminology is kept minimal at the start. Each concept is taught through short Quranic examples so learners experience immediate reward and understanding.',
    approachBn:
      'শুরুতে জটিল ব্যাকরণ পরিভাষা এড়িয়ে সরাসরি কুরআনের সহজ উদাহরণের মাধ্যমে শেখানো হয়, যেন শিক্ষার্থী শুরু থেকেই অর্থ বোঝার আনন্দ পান।',
    faqs: [
      {
        qEn: 'Do I need to read Arabic script before joining?',
        qBn: 'এই কোর্সে যুক্ত হওয়ার আগে কি আরবি পড়তে জানা প্রয়োজন?',
        aEn: 'Basic reading ability helps you progress faster, or you can begin with our Noorani Qaida course first.',
        aBn: 'প্রাথমিক আরবি পড়তে পারলে দ্রুত এগোতে পারবেন। একেবারে নতুন হলে আগে নূরানী কায়দা কোর্স শুরু করা উত্তম।',
      },
    ],
    relatedSlugs: ['quran-with-tajweed', 'islamic-studies', 'noorani-qaida'],
  },
];

export function getCourseDetailBySlug(slug: string): CourseDetailContent | null {
  return COURSE_DETAILS.find((c) => c.slug === slug) || null;
}
