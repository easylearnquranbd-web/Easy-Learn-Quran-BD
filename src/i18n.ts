import type { Language } from './types';
import heroMosqueImg from './assets/images/hero_quran_mosque_1798101340883.jpg';
import heroStudyImg from './assets/images/hero_quran_study_slide_1798101340623.jpg';

export const TRANSLATIONS: Record<
  Language,
  {
    dir: 'ltr' | 'rtl';
    brandTitle: string;
    brandTitlePart1: string;
    brandTitlePart2: string;
    brandTagline: string;
    brandArabic: string;
    brandEnglish: string;
    established: string;
    loginShort: string;
    loginBtn: string;
    dashboardBtn: string;
    logoutBtn: string;
    admissionBtn: string;
    urgentLabel: string;
    nav: {
      home: string;
      about: string;
      courses: string;
      packages: string;
      trial: string;
      more: string;
      routine: string;
      howItWorks: string;
      methodology: string;
      teachers: string;
      progress: string;
      resources: string;
      gallery: string;
      testimonials: string;
      faq: string;
      joinUs: string;
      notices: string;
      admission: string;
      contact: string;
    };
    hero: {
      badge: string;
      slides: {
        badge: string;
        title1: string;
        title2: string;
        subtitle: string;
        chips: string[];
        primaryCta: string;
        secondaryCta: string;
        image: string;
      }[];
    };
    stats: { label: string; value: string }[];
    about: {
      kicker: string;
      title: string;
      body: string;
      points: { title: string; desc: string }[];
    };
    courses: {
      kicker: string;
      title: string;
      subtitle: string;
      all: string;
      enroll: string;
      details: string;
      duration: string;
      schedule: string;
      fee: string;
      instructor: string;
      seatsLeft: string;
    };
    routine: {
      kicker: string;
      title: string;
      subtitle: string;
      joinLive: string;
      liveNow: string;
      scheduled: string;
      completed: string;
      allDays: string;
      timezoneLabel: string;
    };
    notices: {
      kicker: string;
      title: string;
      subtitle: string;
      readMore: string;
    };
    admission: {
      kicker: string;
      title: string;
      subtitle: string;
      submitBtn: string;
      signInPrompt: string;
      successTitle: string;
      successBody: string;
    };
    contact: {
      kicker: string;
      title: string;
      subtitle: string;
      sendBtn: string;
      sentMsg: string;
    };
    portal: {
      title: string;
      studentTab: string;
      adminTab: string;
      progressTab: string;
      admissionsTab: string;
      liveTab: string;
      coursesTab: string;
      noticesTab: string;
      seedBtn: string;
      close: string;
    };
    footer: {
      copyright: string;
      note: string;
    };
  }
> = {
  bn: {
    dir: 'ltr',
    brandTitle: 'সহজ কুরআন শিক্ষা বাংলাদেশ',
    brandTitlePart1: 'সহজ কুরআন শিক্ষা ',
    brandTitlePart2: 'বাংলাদেশ',
    brandTagline:
      'বিশ্বব্যাপী বাংলা ভাষাভাষী ছেলে ও মেয়েদের সহিহ শুদ্ধভাবে পবিত্র কুরআন ও মাসায়েল শিক্ষার অনন্য অনলাইন প্রতিষ্ঠান।',
    brandArabic: 'من السهل تعليم القرآن الكريم بنغلاديش',
    brandEnglish: 'EASY LEARN QURAN BANGLADESH',
    established: 'স্থাপিত: ২০২০ ইং',
    loginShort: 'লগইন',
    loginBtn: 'লগইন করুন',
    dashboardBtn: 'ড্যাশবোর্ড',
    logoutBtn: 'লগআউট',
    admissionBtn: 'অনলাইন ভর্তি',
    urgentLabel: 'জরুরি ঘোষণা',
    nav: {
      home: 'হোম',
      about: 'আমাদের সম্পর্কে',
      courses: 'কোর্সসমূহ',
      packages: 'ফি ও প্যাকেজ',
      trial: 'ফ্রি ট্রায়াল',
      more: 'আরও',
      routine: 'ক্লাস রুটিন',
      howItWorks: 'যেভাবে ক্লাস হয়',
      methodology: 'শিক্ষাদান পদ্ধতি',
      teachers: 'শিক্ষকবৃন্দ',
      progress: 'শিক্ষার্থীদের অগ্রগতি',
      resources: 'ব্লগ ও শিক্ষাসামগ্রী',
      gallery: 'ছবি ও ভিডিও গ্যালারি',
      testimonials: 'মতামতসমূহ',
      faq: 'সচরাচর জিজ্ঞাসা',
      joinUs: 'আমাদের সঙ্গে যুক্ত হোন',
      notices: 'নোটিশ বোর্ড',
      admission: 'ভর্তি',
      contact: 'যোগাযোগ',
    },
    hero: {
      badge: 'সীমিত আসনে নতুন ব্যাচে ভর্তি চলছে',
      slides: [
        {
          badge: 'সীমিত আসনে নতুন ব্যাচে ভর্তি চলছে',
          title1: 'সহজ কুরআন শিক্ষা ',
          title2: 'বাংলাদেশ',
          subtitle:
            'ঘরে বসেই শুদ্ধভাবে কুরআন শিখুন। দেশ-বিদেশের শিক্ষার্থীদের জন্য অনলাইনে কুরআন শিক্ষার একটি নির্ভরযোগ্য ঠিকানা।',
          chips: ['অনলাইন ক্লাস', 'দেশ-বিদেশের শিক্ষার্থী', 'সুবিধাজনক সময়'],
          primaryCta: 'অনলাইন ভর্তি আবেদন',
          secondaryCta: 'বিস্তারিত জানুন',
          image: heroMosqueImg,
        },
        {
          badge: 'লাইভ ক্লাস ও প্রোগ্রেস ট্র্যাকিং সুবিধা',
          title1: 'তাজবীদসহ সহিহ ',
          title2: 'কুরআন শিক্ষা',
          subtitle:
            'অভিজ্ঞ হাফেজ ও আলেম শিক্ষকদের তত্ত্বাবধানে ছেলে-মেয়ে ও প্রবাসীদের জন্য ১-টু-১ ব্যক্তিগত লাইভ ক্লাস এবং দৈনিক মূল্যায়ন।',
          chips: ['১-টু-১ ক্লাস', 'দৈনিক প্রোগ্রেস রিপোর্ট', 'অভিজ্ঞ উস্তায'],
          primaryCta: 'কোর্সসমূহ দেখুন',
          secondaryCta: 'লাইভ রুটিন',
          image: heroStudyImg,
        },
      ],
    },
    stats: [
      { value: '২০২০ ইং', label: 'প্রতিষ্ঠিত' },
      { value: '২৫+ দেশ', label: 'প্রবাসী শিক্ষার্থী' },
      { value: '৫+ কোর্স', label: 'কায়দা থেকে হিফজ' },
      { value: '১-টু-১ লাইভ', label: 'ব্যক্তিগত পাঠদান' },
    ],
    about: {
      kicker: 'পরিচিতি ও লক্ষ্য',
      title: 'ঘরে বসে সহিহ শুদ্ধভাবে কুরআন ও মাসায়েল শিক্ষার বিশ্বস্ত অনলাইন প্রতিষ্ঠান',
      body: 'সহজ কুরআন শিক্ষা বাংলাদেশ ২০২০ সাল থেকে দেশ-বিদেশের বাংলা ভাষাভাষী শিশু, কিশোর, তরুণ এবং বয়স্ক ভাই-বোনদের জন্য মানসম্মত অনলাইন কুরআন শিক্ষা পরিচালনা করে আসছে। প্রতিটি শিক্ষার্থীর উচ্চারণ, মাখরাজ, তাজবীদ এবং দৈনিক সবক ব্যক্তিগত ড্যাশবোর্ডে নিয়মিত ট্র্যাক করা হয়।',
      points: [
        {
          title: 'অভিজ্ঞ ও পৃথক শিক্ষক প্যানেল',
          desc: 'ছেলে ও মেয়েদের জন্য সম্পূর্ণ পৃথক ব্যাচ এবং যোগ্য হাফেজ-আলেম ও মুয়াল্লিমা শিক্ষিকা।',
        },
        {
          title: 'লাইভ ইন্টারেক্টিভ ক্লাস',
          desc: 'যেকোনো দেশ থেকে সুবিধাজনক সময়ে সরাসরি স্ক্রিন ও সবক বোর্ডসহ লাইভ ক্লাসে অংশগ্রহণ।',
        },
        {
          title: 'নিয়মিত প্রোগ্রেস ট্র্যাকিং',
          desc: 'কোন সূরা, কতটুকু তাজবীদ ও উপস্থিতি সম্পন্ন হয়েছে তা অভিভাবক ও শিক্ষার্থী যেকোনো সময় দেখতে পারবেন।',
        },
        {
          title: 'জরুরি মাসায়েল ও আদব শিক্ষা',
          desc: 'নামায, ওযু, দৈনন্দিন মাসনূন দোয়া ও ইসলামী আদব-কায়দার বাস্তব অনুশীলন।',
        },
      ],
    },
    courses: {
      kicker: 'আমাদের একাডেমিক কোর্সসমূহ',
      title: 'সকল বয়সের জন্য সাজানো কুরআন শিক্ষা কোর্স',
      subtitle: 'শুরু থেকে শুরু করে সহিহ তিলাওয়াত ও হিফজ পর্যন্ত ধাপে ধাপে পরিচালিত।',
      all: 'সকল কোর্স',
      enroll: 'ভর্তি আবেদন করুন',
      details: 'বিস্তারিত দেখুন',
      duration: 'মেয়াদ',
      schedule: 'সময়সূচি',
      fee: 'মাসিক হাদিয়া',
      instructor: 'উস্তায',
      seatsLeft: 'খালি আসন',
    },
    routine: {
      kicker: 'সাপ্তাহিক ক্লাস রুটিন ও লাইভ রুম',
      title: 'চলমান ও পরবর্তী লাইভ ক্লাসসমূহ',
      subtitle: 'আপনার দেশ অনুযায়ী সময় পরিবর্তন করে রুটিন দেখুন এবং সরাসরি লাইভ ক্লাসে যুক্ত হোন।',
      joinLive: 'ক্লাসে যোগ দিন',
      liveNow: 'এখন লাইভ চলছে',
      scheduled: 'নির্ধারিত',
      completed: 'সম্পন্ন',
      allDays: 'সকল দিন',
      timezoneLabel: 'সময় অঞ্চল',
    },
    notices: {
      kicker: 'নোটিশ বোর্ড ও ঘোষণা',
      title: 'সর্বশেষ জরুরি বিজ্ঞপ্তি ও আপডেট',
      subtitle: 'নতুন ব্যাচ ভর্তি, পরীক্ষা, ছুটির ঘোষণা এবং ক্লাস রুটিন সংক্রান্ত সকল তথ্য।',
      readMore: 'পূর্ণ বিজ্ঞপ্তি',
    },
    admission: {
      kicker: 'অনলাইন ভর্তি ফর্ম',
      title: 'নতুন ব্যাচে ভর্তির জন্য আবেদন করুন',
      subtitle: 'ফর্মটি পূরণ করে জমা দিলে আমাদের একাডেমি টিম শীঘ্রই আপনার সাথে যোগাযোগ করবে এবং আপনার ড্যাশবোর্ডে স্ট্যাটাস দেখতে পারবেন।',
      submitBtn: 'আবেদন জমা দিন',
      signInPrompt: 'আবেদন জমা দেওয়ার সময় আপনার ইমেইল ও পাসওয়ার্ড দিয়ে সরাসরি শিক্ষার্থী অ্যাকাউন্ট তৈরি হবে।',
      successTitle: 'আলহামদুলিল্লাহ! আপনার ভর্তি আবেদন গৃহীত হয়েছে।',
      successBody: 'আপনার ড্যাশবোর্ডের "ভর্তি আবেদনসমূহ" ট্যাবে যেকোনো সময় আবেদনের অগ্রগতি দেখতে পারবেন।',
    },
    contact: {
      kicker: 'যোগাযোগ ও পরামর্শ',
      title: 'যেকোনো প্রশ্ন বা পরামর্শের জন্য আমাদের লিখুন',
      subtitle: 'দেশ ও প্রবাস থেকে ভর্তি, রুটিন বা কোর্স সংক্রান্ত যেকোনো তথ্যের জন্য সরাসরি যোগাযোগ করুন।',
      sendBtn: 'বার্তা পাঠান',
      sentMsg: 'আপনার বার্তাটি সফলভাবে সংরক্ষিত হয়েছে। আমরা শীঘ্রই উত্তর দেব, ইনশাআল্লাহ।',
    },
    portal: {
      title: 'শিক্ষার্থী ও অ্যাডমিন পোর্টাল',
      studentTab: 'আমার প্রোগ্রেস',
      adminTab: 'ম্যানেজমেন্ট প্যানেল',
      progressTab: 'প্রোগ্রেস ট্র্যাকিং',
      admissionsTab: 'ভর্তি আবেদনসমূহ',
      liveTab: 'লাইভ ক্লাস',
      coursesTab: 'কোর্স ম্যানেজমেন্ট',
      noticesTab: 'নোটিশ বোর্ড',
      seedBtn: 'প্রাথমিক ডাটা যুক্ত করুন',
      close: 'বন্ধ করুন',
    },
    footer: {
      copyright: '© ২০২৬ সহজ কুরআন শিক্ষা বাংলাদেশ। সর্বস্বত্ব সংরক্ষিত।',
      note: 'বিশ্বব্যাপী বাংলা ভাষাভাষী শিক্ষার্থীদের সহিহ কুরআন ও দ্বীনি শিক্ষার অনলাইন একাডেমি।',
    },
  },
  en: {
    dir: 'ltr',
    brandTitle: 'Easy Learn Quran Bangladesh',
    brandTitlePart1: 'Easy Learn Quran ',
    brandTitlePart2: 'Bangladesh',
    brandTagline:
      'An international online academy for Bengali-speaking brothers and sisters worldwide to learn the Holy Quran and Masail accurately.',
    brandArabic: 'من السهل تعليم القرآن الكريم بنغلاديش',
    brandEnglish: 'EASY LEARN QURAN BANGLADESH',
    established: 'Est: 2020',
    loginShort: 'Login',
    loginBtn: 'Sign In',
    dashboardBtn: 'Dashboard',
    logoutBtn: 'Sign Out',
    admissionBtn: 'Online Admission',
    urgentLabel: 'Urgent Notice',
    nav: {
      home: 'Home',
      about: 'About Us',
      courses: 'Courses',
      packages: 'Fees & Plans',
      trial: 'Free Trial',
      more: 'More',
      routine: 'Class Routine',
      howItWorks: 'How It Works',
      methodology: 'Methodology',
      teachers: 'Teachers',
      progress: 'Student Progress',
      resources: 'Blog & Resources',
      gallery: 'Gallery',
      testimonials: 'Testimonials',
      faq: 'FAQ',
      joinUs: 'Join Us',
      notices: 'Notices',
      admission: 'Admission',
      contact: 'Contact',
    },
    hero: {
      badge: 'Limited seats open for the new batch',
      slides: [
        {
          badge: 'Limited seats open for the new batch',
          title1: 'Easy Learn Quran ',
          title2: 'Bangladesh',
          subtitle:
            'Learn the Holy Quran accurately from home. A trusted online academy for students across Bangladesh and worldwide.',
          chips: ['Live Online Classes', 'Global Students', 'Flexible Timing'],
          primaryCta: 'Apply Online Now',
          secondaryCta: 'Learn More',
          image: heroMosqueImg,
        },
        {
          badge: 'Live Classroom & Progress Tracking',
          title1: 'Quran & Tajweed ',
          title2: 'With Guidance',
          subtitle:
            'Dedicated 1-to-1 live classes for brothers, sisters, and children under experienced Hafiz and Alim instructors with daily evaluation.',
          chips: ['1-to-1 Live', 'Daily Progress Reports', 'Certified Teachers'],
          primaryCta: 'Explore Courses',
          secondaryCta: 'View Routine',
          image: heroStudyImg,
        },
      ],
    },
    stats: [
      { value: 'Est. 2020', label: 'Founded' },
      { value: '25+ Countries', label: 'Global Students' },
      { value: '5+ Courses', label: 'Qaida to Hifz' },
      { value: '1-to-1 Live', label: 'Private Classes' },
    ],
    about: {
      kicker: 'About Our Academy',
      title: 'A trusted online institution for authentic Quran and Masail education at home',
      body: 'Since 2020, Easy Learn Quran Bangladesh has guided Bengali-speaking children, youth, and adults worldwide through structured Quran recitation, Makharij, Tajweed, and Hifz programs with real-time progress tracking.',
      points: [
        {
          title: 'Separate Qualified Instructors',
          desc: 'Dedicated male and female batches taught by experienced Hafiz, Qari, and Muallimah teachers.',
        },
        {
          title: 'Interactive Live Classes',
          desc: 'Join live classes from any timezone with a shared Surah/lesson board and attendance tracking.',
        },
        {
          title: 'Structured Progress Tracking',
          desc: 'Students and parents monitor completed lessons, Tajweed scores, Hifz progress, and teacher remarks.',
        },
        {
          title: 'Essential Masail & Duas',
          desc: 'Practical guidance on Wudu, Salah, daily Masnoon duas, and Islamic character.',
        },
      ],
    },
    courses: {
      kicker: 'Academic Programs',
      title: 'Structured Quran courses for every age group',
      subtitle: 'Step-by-step curriculum from Noorani Qaida fundamentals to Nazera, Tajweed, and Hifz.',
      all: 'All Courses',
      enroll: 'Apply for Course',
      details: 'View Details',
      duration: 'Duration',
      schedule: 'Schedule',
      fee: 'Monthly Fee',
      instructor: 'Instructor',
      seatsLeft: 'Seats Left',
    },
    routine: {
      kicker: 'Weekly Class Routine & Live Room',
      title: 'Active and upcoming live classes',
      subtitle: 'Switch timezone to match your region and join directly inside the interactive classroom.',
      joinLive: 'Join Live Class',
      liveNow: 'Live Now',
      scheduled: 'Scheduled',
      completed: 'Completed',
      allDays: 'All Days',
      timezoneLabel: 'Timezone',
    },
    notices: {
      kicker: 'Notice Board',
      title: 'Latest announcements and academic updates',
      subtitle: 'Admissions, examination schedules, holidays, and routine changes.',
      readMore: 'Read Full Notice',
    },
    admission: {
      kicker: 'Online Admission',
      title: 'Apply for the upcoming batch',
      subtitle: 'Submit your enrollment details and track approval status directly from your student dashboard.',
      submitBtn: 'Submit Application',
      signInPrompt: 'Your student account will be created automatically using your email and password when you submit.',
      successTitle: 'Alhamdulillah! Your application has been submitted.',
      successBody: 'Track updates anytime from the Admissions tab inside your dashboard.',
    },
    contact: {
      kicker: 'Contact & Support',
      title: 'Write to us for inquiries or guidance',
      subtitle: 'Reach out from Bangladesh or abroad regarding courses, timings, or enrollment.',
      sendBtn: 'Send Message',
      sentMsg: 'Your message has been saved. Our team will respond soon, InshaAllah.',
    },
    portal: {
      title: 'Student & Admin Portal',
      studentTab: 'My Progress',
      adminTab: 'Management Panel',
      progressTab: 'Progress Tracking',
      admissionsTab: 'Admissions',
      liveTab: 'Live Classes',
      coursesTab: 'Courses',
      noticesTab: 'Notices',
      seedBtn: 'Load Starter Data',
      close: 'Close',
    },
    footer: {
      copyright: '© 2026 Easy Learn Quran Bangladesh. All rights reserved.',
      note: 'International online Quran education academy for Bengali-speaking students worldwide.',
    },
  },
  ar: {
    dir: 'rtl',
    brandTitle: 'من السهل تعليم القرآن الكريم بنغلاديش',
    brandTitlePart1: 'من السهل تعليم القرآن الكريم ',
    brandTitlePart2: 'بنغلاديش',
    brandTagline:
      'أكاديمية دولية عبر الإنترنت لتعليم القرآن الكريم والتجويد والمسائل الشرعية بأسلوب ميسّر لجميع الأعمار حول العالم.',
    brandArabic: 'من السهل تعليم القرآن الكريم بنغلاديش',
    brandEnglish: 'EASY LEARN QURAN BANGLADESH',
    established: 'تأسست: ٢٠٢٠ م',
    loginShort: 'دخول',
    loginBtn: 'تسجيل الدخول',
    dashboardBtn: 'لوحة التحكم',
    logoutBtn: 'خروج',
    admissionBtn: 'التسجيل الإلكتروني',
    urgentLabel: 'إعلان عاجل',
    nav: {
      home: 'الرئيسية',
      about: 'من نحن',
      courses: 'الدورات',
      packages: 'الخطط والرسوم',
      trial: 'حصة تجريبية',
      more: 'المزيد',
      routine: 'الجدول',
      howItWorks: 'كيف نعمل',
      methodology: 'منهجية التعليم',
      teachers: 'المعلمون',
      progress: 'تقدم الطلاب',
      resources: 'المدونة والمصادر',
      gallery: 'معرض الصور',
      testimonials: 'آراء أولياء الأمور',
      faq: 'الأسئلة الشائعة',
      joinUs: 'انضم إلينا',
      notices: 'الإعلانات',
      admission: 'التسجيل',
      contact: 'اتصل بنا',
    },
    hero: {
      badge: 'التسجيل مفتوح في الدفعة الجديدة بمقاعد محدودة',
      slides: [
        {
          badge: 'التسجيل مفتوح في الدفعة الجديدة بمقاعد محدودة',
          title1: 'تعليم القرآن بسهولة ',
          title2: 'بنغلاديش',
          subtitle:
            'تعلّم القرآن الكريم تلاوةً وتجويداً من منزلك بإشراف معلمين متخصصين للطلاب داخل البلاد وخارجها.',
          chips: ['دروس مباشرة', 'طلاب من كل العالم', 'أوقات مرنة'],
          primaryCta: 'تقديم طلب التسجيل',
          secondaryCta: 'تعرف على المزيد',
          image: heroMosqueImg,
        },
        {
          badge: 'فصول مباشرة ومتابعة تقدم الطلاب',
          title1: 'القرآن والتجويد ',
          title2: 'بإتقان',
          subtitle:
            'حصص فردية مباشرة للبنين والبنات والأطفال مع تقارير متابعة يومية وتقييم مستمر.',
          chips: ['دروس فردية ١-١', 'تقارير يومية', 'معلمون مجازون'],
          primaryCta: 'تصفح الدورات',
          secondaryCta: 'الجدول المباشر',
          image: heroStudyImg,
        },
      ],
    },
    stats: [
      { value: '٢٠٢٠ م', label: 'التأسيس' },
      { value: '+٢٥ دولة', label: 'طلاب حول العالم' },
      { value: '+٥ دورات', label: 'من القاعدة إلى الحفظ' },
      { value: '١-١ مباشر', label: 'تعليم فردي' },
    ],
    about: {
      kicker: 'تعريف بالأكاديمية',
      title: 'مؤسسة تعليمية موثوقة لتعليم القرآن الكريم والمسائل عن بُعد',
      body: 'منذ عام ٢٠٢٠ تقدم الأكاديمية تعليماً منظماً لتلاوة القرآن والمخارج والتجويد والحفظ مع نظام متابعة دقيق لتقدم كل طالب.',
      points: [
        {
          title: 'معلمون ومعلمات متخصصون',
          desc: 'مجموعات منفصلة تماماً للبنين والبنات بإشراف حفاظ ومعلمين مؤهلين.',
        },
        {
          title: 'فصول تفاعلية مباشرة',
          desc: 'انضم من أي منطقة زمنية مع لوحة عرض الآيات وتسجيل الحضور الفوري.',
        },
        {
          title: 'متابعة مستمرة للتقدم',
          desc: 'متابعة السور المكتملة ودرجات التجويد وملاحظات المعلم بسهولة.',
        },
        {
          title: 'تعليم الأدعية والمسائل',
          desc: 'دروس عملية في الوضوء والصلاة والأدعية المأثورة والآداب الإسلامية.',
        },
      ],
    },
    courses: {
      kicker: 'الدورات الأكاديمية',
      title: 'برامج قرآنية متدرجة تناسب جميع الأعمار',
      subtitle: 'من القاعدة النورانية إلى الناظرة والتجويد وحفظ القرآن الكريم.',
      all: 'جميع الدورات',
      enroll: 'سجل الآن',
      details: 'التفاصيل',
      duration: 'المدة',
      schedule: 'الموعد',
      fee: 'الرسوم الشهرية',
      instructor: 'المعلم',
      seatsLeft: 'المقاعد المتاحة',
    },
    routine: {
      kicker: 'الجدول الأسبوعي والقاعة المباشرة',
      title: 'الحصص المباشرة الحالية والقادمة',
      subtitle: 'اختر منطقتك الزمنية وانضم إلى الفصل المباشر مباشرة.',
      joinLive: 'دخول الفصل',
      liveNow: 'مباشر الآن',
      scheduled: 'مجدول',
      completed: 'مكتمل',
      allDays: 'كل الأيام',
      timezoneLabel: 'المنطقة الزمنية',
    },
    notices: {
      kicker: 'لوحة الإعلانات',
      title: 'أحدث الإعلانات والتنبيهات',
      subtitle: 'أخبار القبول والامتحانات والإجازات وتحديثات الجدول.',
      readMore: 'عرض الإعلان',
    },
    admission: {
      kicker: 'التسجيل الإلكتروني',
      title: 'تقدم بطلب الانضمام إلى الدفعة الجديدة',
      subtitle: 'أرسل بياناتك وتابع حالة القبول مباشرة من لوحة التحكم الخاصة بك.',
      submitBtn: 'إرسال الطلب',
      signInPrompt: 'سيتم إنشاء حساب الطالب تلقائياً باستخدام بريدك الإلكتروني وكلمة المرور عند إرسال الطلب.',
      successTitle: 'الحمد لله! تم استلام طلب التسجيل بنجاح.',
      successBody: 'يمكنك متابعة حالة الطلب في أي وقت من لوحة التحكم.',
    },
    contact: {
      kicker: 'اتصل بنا',
      title: 'تواصل معنا لأي استفسار أو اقتراح',
      subtitle: 'نحن في خدمتكم للاستفسار عن الدورات والأوقات والتسجيل.',
      sendBtn: 'إرسال الرسالة',
      sentMsg: 'تم حفظ رسالتك بنجاح وسنتواصل معك قريباً إن شاء الله.',
    },
    portal: {
      title: 'بوابة الطالب والإدارة',
      studentTab: 'تقدمي',
      adminTab: 'لوحة الإدارة',
      progressTab: 'متابعة التقدم',
      admissionsTab: 'طلبات التسجيل',
      liveTab: 'الحصص المباشرة',
      coursesTab: 'الدورات',
      noticesTab: 'الإعلانات',
      seedBtn: 'تحميل البيانات الأولية',
      close: 'إغلاق',
    },
    footer: {
      copyright: '© ٢٠٢٦ من السهل تعليم القرآن الكريم بنغلاديش. جميع الحقوق محفوظة.',
      note: 'أكاديمية دولية عبر الإنترنت لتعليم القرآن الكريم والعلوم الشرعية.',
    },
  },
};
