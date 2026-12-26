import React, { useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  CalendarCheck,
  CheckCircle2,
  ChevronDown,
  Clock,
  Globe,
  MessageCircle,
  Radio,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { COURSE_DETAILS } from '../data/courseDetails';
import { mergeWithFlagshipArticles } from '../data/articleMeta';
import {
  ACADEMY_FOUNDED,
  ACADEMY_TRUST_STATEMENT,
  ACADEMY_WHATSAPP_RAW,
  getArticleHref,
} from '../seo/routes';
import type {
  Article,
  FaqItem,
  FeePackage,
  GalleryItem,
  Language,
  SiteSettings,
  Teacher,
  Testimonial,
} from '../types';
import { getResponsiveGalleryImage } from '../utils/image';
import { HeroSlider } from './HeroSlider';
import { Reveal } from './Reveal';

interface HomePageProps {
  lang: Language;
  siteSettings: SiteSettings;
  teachers: Teacher[];
  testimonials: Testimonial[];
  packages: FeePackage[];
  articles: Article[];
  gallery: GalleryItem[];
  faqs: FaqItem[];
  onNavigatePath: (path: string) => void;
  onOpenLightbox: (item: GalleryItem) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  lang,
  siteSettings,
  teachers,
  testimonials,
  packages,
  articles,
  gallery,
  faqs,
  onNavigatePath,
  onOpenLightbox,
}) => {
  const isEn = lang === 'en';
  const [openFaq, setOpenFaq] = useState<number>(0);
  const whatsappNumber = (siteSettings.whatsappNumber || ACADEMY_WHATSAPP_RAW).replace(/[^0-9]/g, '');

  const statsList = [
    {
      value: '2020',
      label: isEn ? 'Established Academy' : 'প্রতিষ্ঠিত একাডেমি',
      icon: Award,
    },
    {
      value: '300+',
      label: isEn ? 'Students Worldwide' : 'বিশ্বব্যাপী শিক্ষার্থী',
      icon: Globe,
    },
    {
      value: '1-to-1',
      label: isEn ? 'Live Personal Classes' : 'লাইভ ব্যক্তিগত ক্লাস',
      icon: Radio,
    },
    {
      value: '5',
      label: isEn ? 'Core Quran Programs' : 'মূল কুরআন কোর্সসমূহ',
      icon: BookOpen,
    },
  ];

  const whyChooseUs = [
    {
      title: isEn ? 'Dedicated 1-to-1 Attention' : '১-টু-১ ব্যক্তিগত মনোযোগ',
      desc: isEn
        ? 'Every class focuses solely on one student for accurate Makharij and faster confidence.'
        : 'প্রতিটি ক্লাসে একজন শিক্ষকের পূর্ণ মনোযোগ থাকে একটিমাত্র শিক্ষার্থীর প্রতি।',
    },
    {
      title: isEn ? 'Separate Male & Female Teachers' : 'ভাই ও বোনদের পৃথক শিক্ষক',
      desc: isEn
        ? 'Private, respectful learning environments with male ustadh and female muallimah panels.'
        : 'পর্দা ও স্বাচ্ছন্দ্য রক্ষায় ছেলে, মেয়ে ও শিশুদের জন্য পৃথক শিক্ষক প্যানেল।',
    },
    {
      title: isEn ? 'Worldwide Time Zone Flexibility' : 'যেকোনো দেশের সময়সূচি সুবিধা',
      desc: isEn
        ? 'Tailored schedules for families in UK, USA, Canada, Europe, Middle East & Bangladesh.'
        : 'UK, USA, Canada, Europe, মধ্যপ্রাচ্য ও বাংলাদেশের সময় অনুযায়ী ক্লাস রুটিন।',
    },
    {
      title: isEn ? 'Transparent Progress Dashboard' : 'স্বচ্ছ অগ্রগতি ড্যাশবোর্ড',
      desc: isEn
        ? 'Parents track attendance, completed lessons, Tajweed feedback, and teacher remarks online.'
        : 'অভিভাবকরা ড্যাশবোর্ড থেকে উপস্থিতি, পাঠ ও তাজবীদ অগ্রগতি সহজেই দেখতে পারেন।',
    },
  ];

  const steps = [
    {
      num: isEn ? '01' : '০১',
      title: isEn ? 'Book 3 Days Free Trial' : '৩ দিনের ফ্রি ট্রায়াল বুক করুন',
      desc: isEn ? 'Share student age, preferred course & time zone.' : 'শিক্ষার্থীর বয়স, কোর্স ও সুবিধাজনক সময় জানান।',
    },
    {
      num: isEn ? '02' : '০২',
      title: isEn ? 'Teacher Match' : 'শিক্ষক ও সময় নির্ধারণ',
      desc: isEn ? 'Admin assigns a suitable teacher after discussion.' : 'আলোচনা সাপেক্ষে উপযুক্ত ১-টু-১ শিক্ষক নির্ধারণ।',
    },
    {
      num: isEn ? '03' : '০৩',
      title: isEn ? 'Live 1-to-1 Classes' : 'নিয়মিত লাইভ ক্লাস',
      desc: isEn ? 'Learn Tajweed, Qaida, or Hifz smoothly from home.' : 'ঘরে বসে তাজবীদ, কায়দা বা হিফজ চর্চা।',
    },
    {
      num: isEn ? '04' : '০৪',
      title: isEn ? 'Track Progress' : 'অগ্রগতি পর্যবেক্ষণ',
      desc: isEn ? 'Review attendance and teacher remarks anytime.' : 'ড্যাশবোর্ডে নিয়মিত ফলাফল ও মন্তব্য দেখুন।',
    },
  ];

  const latestArticles = mergeWithFlagshipArticles(articles).slice(0, 4);

  const linkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    onNavigatePath(href);
  };

  return (
    <div className="w-full">
      {/* 1. Hero Section */}
      <HeroSlider
        lang={lang}
        siteSettings={siteSettings}
        onPrimaryAction={(idx) => onNavigatePath(idx === 0 ? '/free-trial/' : '/courses/')}
        onSecondaryAction={(idx) => onNavigatePath(idx === 0 ? '/about-us/' : '/how-classes-work/')}
      />

      {/* 2. Trust Indicators Strip */}
      <section className="w-full islamic-emerald-royal shadow-lg relative overflow-hidden">
        <div className="w-full h-[3px] islamic-gold-stripe" aria-hidden="true" />
        <div
          className="pointer-events-none absolute inset-0 islamic-lattice-dark opacity-85"
          aria-hidden="true"
        />
        <div className="relative max-w-[1280px] mx-auto px-4 sm:px-6 py-7 sm:py-9 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
          {statsList.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <Reveal key={stat.label} delay={idx * 70} variant="scale">
                <div className="h-full flex flex-col sm:flex-row items-center gap-3 rounded-2xl bg-[#012915]/75 border border-[#e5b83b]/35 px-4 py-4 text-center sm:text-left">
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#f9e69d] via-[#e5b83b] to-[#c4921a] text-[#012915] flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-[20px] sm:text-[24px] font-bold text-[#f7dc7a] tabular-nums leading-tight">
                      {stat.value}
                    </span>
                    <span className="block text-[12.5px] sm:text-[13.5px] font-semibold text-white/95 mt-0.5">
                      {stat.label}
                    </span>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
        <div className="w-full h-[3px] islamic-gold-stripe" aria-hidden="true" />
      </section>

      {/* 3. About Preview */}
      <section className="w-full py-12 sm:py-16 bg-white border-b border-emerald-900/10">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <p className="text-[13px] font-bold text-[#a80c24]">
              {isEn ? `Established ${ACADEMY_FOUNDED} · ${ACADEMY_TRUST_STATEMENT}` : 'স্থাপিত ২০২০ · বিশ্বব্যাপী ৩০০+ শিক্ষার্থীর আস্থা'}
            </p>
            <h2 className="text-[26px] sm:text-[34px] font-bold text-[#102319] leading-tight">
              {isEn
                ? 'International Online Quran Learning Academy from Bangladesh'
                : 'বাংলাদেশ থেকে পরিচালিত আন্তর্জাতিক অনলাইন কুরআন একাডেমি'}
            </h2>
            <p className="text-[15px] sm:text-[16px] text-slate-600 leading-[1.75]">
              {isEn
                ? 'Founded by S.M. Nazmul Hasan, Easy Learn Quran Bangladesh helps Bengali-speaking Muslim families in the UK, USA, Canada, Europe, the Middle East, and Bangladesh learn the Holy Quran with proper Tajweed from home.'
                : 'প্রতিষ্ঠাতা ও পরিচালক এস. এম. নাজমুল হাসানের নেতৃত্বে সহজ কুরআন শিক্ষা বাংলাদেশ দেশ ও প্রবাসের (UK, USA, Canada, Europe ও মধ্যপ্রাচ্য) পরিবারগুলোকে ঘরে বসেই সহিহ তাজবীদসহ পবিত্র কুরআন শেখায়।'}
            </p>
            <div className="pt-1 flex flex-wrap gap-3">
              <a
                href="/about-us/"
                onClick={(e) => linkClick(e, '/about-us/')}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#036635] hover:bg-[#024523] text-white font-bold text-[14px] transition-colors"
              >
                <span>{isEn ? 'Read Our Story' : 'আমাদের সম্পর্কে জানুন'}</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="/free-trial/"
                onClick={(e) => linkClick(e, '/free-trial/')}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full border border-[#036635]/30 hover:border-[#036635] text-[#036635] font-bold text-[14px] transition-colors"
              >
                <span>{isEn ? '3 Days Free Trial Class' : '৩ দিনের ফ্রি ট্রায়াল ক্লাস'}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-1 gap-3.5">
            {[
              isEn ? 'Serving kids, brothers, sisters & adult beginners' : 'শিশু, ভাই, বোন ও নতুন প্রাপ্তবয়স্কদের জন্য উপযোগী',
              isEn ? 'Dedicated 1-to-1 live video classes worldwide' : 'বিশ্বব্যাপী ১-টু-১ লাইভ ভিডিও ক্লাস সুবিধা',
              isEn ? 'Open discussion for monthly hadiya & schedule' : 'মাসিক হাদিয়া ও ক্লাসের সময় আলোচনা সাপেক্ষে',
            ].map((point) => (
              <div
                key={point}
                className="flex items-center gap-3 rounded-xl bg-[#f5faf6] border border-emerald-900/10 p-4 text-[14.5px] font-semibold text-[#163022]"
              >
                <CheckCircle2 className="w-5 h-5 text-[#036635] shrink-0" />
                <span>{point}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Our Courses (Links directly to all 5 dedicated course pages) */}
      <section className="w-full py-12 sm:py-16 islamic-surface-pearl border-b border-emerald-900/10">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-[13px] font-bold text-[#a80c24] mb-1">
                {isEn ? 'Structured Programs' : 'আমাদের কোর্সসমূহ'}
              </p>
              <h2 className="text-[26px] sm:text-[34px] font-bold text-[#102319] leading-tight">
                {isEn ? 'Choose Your Online Quran Course' : 'আপনার উপযুক্ত কুরআন কোর্স বেছে নিন'}
              </h2>
            </div>
            <a
              href="/courses/"
              onClick={(e) => linkClick(e, '/courses/')}
              className="inline-flex items-center gap-1.5 text-[14px] font-bold text-[#036635] hover:text-[#a80c24] whitespace-nowrap"
            >
              <span>{isEn ? 'View All Courses' : 'সব কোর্স দেখুন'}</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {COURSE_DETAILS.map((course, idx) => (
              <Reveal key={course.slug} delay={idx * 60}>
                <a
                  href={`/courses/${course.slug}/`}
                  onClick={(e) => linkClick(e, `/courses/${course.slug}/`)}
                  className="card-islamic-hover h-full bg-white rounded-2xl border border-[#064E3B]/12 border-t-[4px] border-t-[#D4AF37] p-6 flex flex-col justify-between group shadow-xs"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="text-[12.5px] font-bold text-[#064E3B]">
                        {isEn ? course.levelEn : course.levelBn}
                      </span>
                      <span
                        aria-hidden="true"
                        className="w-9 h-9 rounded-xl bg-[#EAF3EE] text-[#064E3B] flex items-center justify-center group-hover:bg-[#064E3B] group-hover:text-[#E9D8A6] transition-colors duration-200"
                      >
                        <BookOpen className="w-4 h-4" />
                      </span>
                    </div>
                    <h3 className="text-[20px] font-bold text-[#25352E] group-hover:text-[#064E3B] transition-colors">
                      {isEn ? course.titleEn : course.titleBn}
                    </h3>
                    <p className="text-[14px] text-[#25352E]/75 leading-relaxed mt-2 line-clamp-3">
                      {isEn ? course.introEn : course.introBn}
                    </p>
                  </div>
                  <div className="mt-5 pt-3 border-t border-[#064E3B]/10 flex items-center justify-between text-[13.5px]">
                    <span className="inline-flex items-center gap-1.5 text-[#25352E]/75 font-medium">
                      <Clock className="w-4 h-4 text-[#064E3B]" />
                      {isEn ? course.durationEn : course.durationBn}
                    </span>
                    <span className="inline-flex items-center gap-1 font-bold text-[#064E3B] group-hover:text-[#9e0d24] transition-colors">
                      <span>{isEn ? 'Details' : 'বিস্তারিত'}</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Why Choose Us */}
      <section className="w-full py-12 sm:py-16 bg-white border-b border-emerald-900/10">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-9">
            <p className="text-[13px] font-bold text-[#a80c24] mb-1">
              {isEn ? 'Why Families Choose Us' : 'কেন আমাদের বেছে নেবেন'}
            </p>
            <h2 className="text-[26px] sm:text-[32px] font-bold text-[#102319]">
              {isEn ? 'Careful, Structured & Family-Friendly Quran Learning' : 'যত্নশীল, সুশৃঙ্খল ও পরিবার-বান্ধব অনলাইন কুরআন শিক্ষা'}
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {whyChooseUs.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl bg-[#f8fbf8] border border-emerald-900/10 p-6 space-y-2.5"
              >
                <ShieldCheck className="w-6 h-6 text-[#036635]" />
                <h3 className="text-[17px] font-bold text-[#102319]">{item.title}</h3>
                <p className="text-[14px] text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Teaching Method + How Classes Work Preview */}
      <section className="w-full py-12 sm:py-16 islamic-surface-sage border-b border-emerald-900/10">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-[13px] font-bold text-[#a80c24] mb-1">
                {isEn ? 'How Classes Work' : 'যেভাবে ক্লাস হয়'}
              </p>
              <h2 className="text-[26px] sm:text-[32px] font-bold text-[#102319]">
                {isEn ? 'Start Learning in 4 Simple Steps' : '৪টি সহজ ধাপে শুরু করুন কুরআন শিক্ষা'}
              </h2>
            </div>
            <div className="flex flex-wrap gap-3 text-[13.5px] font-bold">
              <a
                href="/teaching-method/"
                onClick={(e) => linkClick(e, '/teaching-method/')}
                className="text-[#036635] hover:text-[#a80c24] inline-flex items-center gap-1"
              >
                {isEn ? 'Teaching Method' : 'শিক্ষাদান পদ্ধতি'}
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
              <a
                href="/how-classes-work/"
                onClick={(e) => linkClick(e, '/how-classes-work/')}
                className="text-[#036635] hover:text-[#a80c24] inline-flex items-center gap-1"
              >
                {isEn ? 'Full Schedule Guide' : 'বিস্তারিত নিয়ম'}
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {steps.map((s) => (
              <div key={s.num} className="bg-white rounded-2xl border border-emerald-900/12 border-t-[4px] border-t-[#ebb834] p-5 space-y-2 shadow-xs">
                <span className="text-[24px] font-bold text-[#dfa51f] tabular-nums">{s.num}</span>
                <h3 className="text-[17.5px] font-bold text-[#102319]">{s.title}</h3>
                <p className="text-[14px] text-slate-600 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Teachers Preview */}
      <section className="w-full py-12 sm:py-16 bg-white border-b border-emerald-900/10">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-[13px] font-bold text-[#a80c24] mb-1">
                {isEn ? 'Dedicated Faculty' : 'অভিজ্ঞ শিক্ষক প্যানেল'}
              </p>
              <h2 className="text-[26px] sm:text-[32px] font-bold text-[#102319]">
                {isEn ? 'Learn From Caring Teachers & Muallimah' : 'যত্নশীল উস্তায ও মুয়াল্লিমাদের তত্ত্বাবধানে শিক্ষা'}
              </h2>
            </div>
            <a
              href="/teachers/"
              onClick={(e) => linkClick(e, '/teachers/')}
              className="inline-flex items-center gap-1.5 text-[14px] font-bold text-[#036635] hover:text-[#a80c24]"
            >
              <span>{isEn ? 'Meet All Teachers' : 'সকল শিক্ষক দেখুন'}</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {teachers.slice(0, 4).map((teacher) => (
              <div
                key={teacher.id}
                className="rounded-2xl border border-emerald-900/12 border-t-[4px] border-t-[#036635] bg-[#fbfcf9] p-5 text-center space-y-2"
              >
                <div className="w-14 h-14 mx-auto rounded-full bg-gradient-to-br from-[#036635] to-[#02381c] text-[#f5cb4d] font-bold text-[19px] flex items-center justify-center border-2 border-[#ebb834]/70">
                  {isEn ? teacher.initialsEn : teacher.initialsBn}
                </div>
                <h3 className="text-[16.5px] font-bold text-[#102319]">
                  {isEn ? teacher.nameEn : teacher.nameBn}
                </h3>
                <p className="text-[13px] font-semibold text-[#036635]">
                  {isEn ? teacher.roleEn : teacher.roleBn}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Fees & Packages Preview */}
      <section className="w-full py-12 sm:py-16 islamic-surface-pearl border-b border-emerald-900/10">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-[13px] font-bold text-[#a80c24] mb-1">
                {isEn ? 'Course Fees & Packages' : 'কোর্স ফি ও প্যাকেজ'}
              </p>
              <h2 className="text-[26px] sm:text-[32px] font-bold text-[#102319]">
                {isEn ? 'Flexible Study Plans Discussed Openly' : 'আলোচনা সাপেক্ষে নমনীয় হাদিয়া ও প্যাকেজ'}
              </h2>
            </div>
            <a
              href="/course-fees/"
              onClick={(e) => linkClick(e, '/course-fees/')}
              className="inline-flex items-center gap-1.5 text-[14px] font-bold text-[#036635] hover:text-[#a80c24]"
            >
              <span>{isEn ? 'Compare All Packages' : 'সব প্যাকেজ দেখুন'}</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {packages.slice(0, 4).map((pkg) => (
              <div
                key={pkg.id}
                className={`rounded-2xl p-5 flex flex-col justify-between border ${
                  pkg.recommended
                    ? 'islamic-emerald-royal text-white border-[#ebb834]'
                    : 'bg-white text-[#102319] border-emerald-900/12'
                }`}
              >
                <div className="space-y-2">
                  <p className={`text-[12px] font-bold ${pkg.recommended ? 'text-[#f7d466]' : 'text-[#036635]'}`}>
                    {isEn ? pkg.classesPerWeekEn : pkg.classesPerWeekBn}
                  </p>
                  <h3 className="text-[18px] font-bold">
                    {isEn ? pkg.titleEn : pkg.titleBn}
                  </h3>
                  <p className={`text-[13.5px] ${pkg.recommended ? 'text-white/85' : 'text-slate-600'}`}>
                    {isEn ? pkg.subtitleEn : pkg.subtitleBn}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-current/15 text-[13px] font-bold">
                  {isEn ? pkg.hadiyaLabelEn : pkg.hadiyaLabelBn}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Student Progress & Testimonials Preview */}
      <section className="w-full py-12 sm:py-16 islamic-emerald-royal text-white">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-[13px] font-bold text-[#f7d466] mb-1">
                {isEn ? 'Parent & Student Voices' : 'অভিভাবক ও শিক্ষার্থীদের মতামত'}
              </p>
              <h2 className="text-[26px] sm:text-[32px] font-bold">
                {isEn ? 'Trusted Across Bangladesh & Worldwide' : 'দেশ ও প্রবাসের পরিবারের আস্থার অভিজ্ঞতা'}
              </h2>
            </div>
            <div className="flex flex-wrap gap-4 text-[13.5px] font-bold">
              <a
                href="/student-progress/"
                onClick={(e) => linkClick(e, '/student-progress/')}
                className="text-[#f7dc7a] hover:underline inline-flex items-center gap-1"
              >
                <Users className="w-4 h-4" />
                {isEn ? 'Progress Tracking' : 'অগ্রগতি ট্র্যাকিং'}
              </a>
              <a
                href="/testimonials/"
                onClick={(e) => linkClick(e, '/testimonials/')}
                className="text-[#f7dc7a] hover:underline inline-flex items-center gap-1"
              >
                {isEn ? 'All Testimonials' : 'সকল মতামত'}
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {testimonials.slice(0, 3).map((item) => (
              <blockquote
                key={item.id}
                className="rounded-2xl bg-[#03542b]/75 border border-[#ebb834]/30 p-6 flex flex-col justify-between space-y-4"
              >
                <p className="text-[14.5px] text-white/95 leading-[1.72]">
                  “{isEn ? item.quoteEn : item.quoteBn}”
                </p>
                <footer className="border-t border-white/15 pt-3">
                  <p className="font-bold text-[#f5cb4d] text-[14px]">
                    {isEn ? item.authorEn : item.authorBn}
                  </p>
                  <p className="text-[12.5px] text-white/80">
                    {isEn ? item.roleEn : item.roleBn}
                  </p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Gallery Preview */}
      {gallery.length > 0 && (
        <section className="w-full py-12 sm:py-16 bg-white border-b border-emerald-900/10">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
              <div>
                <p className="text-[13px] font-bold text-[#a80c24] mb-1">
                  {isEn ? 'Academy Gallery' : 'গ্যালারি'}
                </p>
                <h2 className="text-[24px] sm:text-[30px] font-bold text-[#102319]">
                  {isEn ? 'Inside Our Online Learning Environment' : 'আমাদের অনলাইন ক্লাসের ঝলক'}
                </h2>
              </div>
              <a
                href="/gallery/"
                onClick={(e) => linkClick(e, '/gallery/')}
                className="inline-flex items-center gap-1.5 text-[14px] font-bold text-[#036635] hover:text-[#a80c24]"
              >
                <span>{isEn ? 'View Full Gallery' : 'সব ছবি ও ভিডিও'}</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {gallery.slice(0, 3).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onOpenLightbox(item)}
                  className="group rounded-2xl overflow-hidden border border-emerald-900/12 bg-[#f8fbf8] text-left cursor-pointer"
                >
                  <div className="aspect-[16/10] overflow-hidden bg-emerald-950/5">
                    {(() => {
                      const imgData = getResponsiveGalleryImage(item.imageUrl);
                      return (
                        <img
                          src={imgData.src}
                          srcSet={imgData.srcSet}
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          width={1024}
                          height={640}
                          alt={isEn ? item.titleEn : item.titleBn}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      );
                    })()}
                  </div>
                  <div className="p-4">
                    <p className="text-[14.5px] font-bold text-[#102319] group-hover:text-[#036635]">
                      {isEn ? item.titleEn : item.titleBn}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 11. Latest Blog Articles */}
      <section className="w-full py-12 sm:py-16 islamic-surface-pearl border-b border-emerald-900/10">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-[13px] font-bold text-[#a80c24] mb-1">
                {isEn ? 'Blog & Islamic Resources' : 'ব্লগ ও ইসলামিক গাইড'}
              </p>
              <h2 className="text-[26px] sm:text-[32px] font-bold text-[#102319]">
                {isEn ? 'Latest Guides for Students & Parents' : 'শিক্ষার্থী ও অভিভাবকদের জন্য সাম্প্রতিক লেখা'}
              </h2>
            </div>
            <a
              href="/blog/"
              onClick={(e) => linkClick(e, '/blog/')}
              className="inline-flex items-center gap-1.5 text-[14px] font-bold text-[#036635] hover:text-[#a80c24]"
            >
              <span>{isEn ? 'Explore All Articles' : 'সব প্রবন্ধ পড়ুন'}</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {latestArticles.map((art) => {
              const href = getArticleHref(art.id);
              return (
                <a
                  key={art.id}
                  href={href}
                  onClick={(e) => linkClick(e, href)}
                  className="card-islamic-hover bg-white rounded-2xl border border-emerald-900/12 border-t-[4px] border-t-[#ebb834] p-5 flex flex-col justify-between group"
                >
                  <div>
                    <p className="text-[12px] font-semibold text-[#036635] mb-2">
                      {isEn ? art.readTimeEn : art.readTimeBn}
                    </p>
                    <h3 className="text-[16.5px] font-bold text-[#102319] group-hover:text-[#036635] leading-snug">
                      {isEn ? art.titleEn : art.titleBn}
                    </h3>
                    <p className="text-[13.5px] text-slate-600 mt-2 line-clamp-3 leading-relaxed">
                      {isEn ? art.excerptEn : art.excerptBn}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 text-[13px] font-bold text-[#036635] group-hover:text-[#a80c24]">
                    {isEn ? 'Read Article' : 'সম্পূর্ণ পড়ুন'}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* 12. FAQ Preview */}
      <section className="w-full py-12 sm:py-16 bg-white border-b border-emerald-900/10">
        <div className="max-w-[900px] mx-auto px-4 sm:px-6 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <p className="text-[13px] font-bold text-[#a80c24] mb-1">
                {isEn ? 'Common Questions' : 'সাধারণ জিজ্ঞাসা'}
              </p>
              <h2 className="text-[24px] sm:text-[30px] font-bold text-[#102319]">
                {isEn ? 'Quick Answers Before You Begin' : 'শুরু করার আগে কিছু সাধারণ প্রশ্ন'}
              </h2>
            </div>
            <a
              href="/faq/"
              onClick={(e) => linkClick(e, '/faq/')}
              className="text-[14px] font-bold text-[#036635] hover:text-[#a80c24] inline-flex items-center gap-1"
            >
              {isEn ? 'All FAQs' : 'সব প্রশ্ন দেখুন'}
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, idx) => {
              const open = openFaq === idx;
              return (
                <div
                  key={faq.id}
                  className={`rounded-xl border transition-all duration-200 overflow-hidden bg-white ${
                    open
                      ? 'border-[#064E3B]/35 shadow-sm'
                      : 'border-[#064E3B]/12 hover:border-[#064E3B]/30'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(open ? -1 : idx)}
                    className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 font-bold text-[15px] text-[#25352E] hover:bg-[#EAF3EE]/60 transition-colors cursor-pointer"
                    aria-expanded={open}
                  >
                    <span>{isEn ? faq.questionEn : faq.questionBn}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#064E3B] shrink-0 transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
                    />
                  </button>
                  <div className="accordion-content" data-open={open}>
                    <div className="accordion-inner">
                      <div className="px-5 pb-4 pt-2 text-[14.5px] text-[#25352E]/80 leading-[1.7] bg-[#F8FAF7] border-t border-[#064E3B]/8">
                        {isEn ? faq.answerEn : faq.answerBn}
                      </div>
                    </div>
                  </div>
                </div>
              );
            }).slice(0, 4)}
          </div>
        </div>
      </section>

      {/* 13. Strong Final CTA */}
      <section className="w-full py-14 sm:py-16 islamic-emerald-royal text-white text-center relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 islamic-lattice-dark opacity-70"
        />
        <div className="relative max-w-2xl mx-auto px-4 sm:px-6 space-y-5">
          <p className="text-[13px] font-bold text-[#f7d466]">
            {isEn ? 'Begin Your Quran Journey Today' : 'আজই শুরু করুন পবিত্র কুরআন শেখার যাত্রা'}
          </p>
          <h2 className="text-[28px] sm:text-[38px] font-bold leading-tight">
            {isEn ? 'Book a 3 Days Free Trial Class' : '৩ দিনের ফ্রি ট্রায়াল ক্লাস বুক করুন'}
          </h2>
          <p className="text-[15px] text-white/90 leading-relaxed">
            {isEn
              ? 'Meet a dedicated Quran teacher from Bangladesh for our 3 Days Free Trial Class at a time that works for your family—zero obligation before enrolling.'
              : 'ভর্তির আগে কোনো ফি ছাড়াই আপনার সুবিধাজনক সময়ে ৩ দিনের ফ্রি ট্রায়াল ক্লাস করে একজন শিক্ষকের পাঠদান পদ্ধতি যাচাই করে নিশ্চিত হোন।'}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <a
              href="/free-trial/"
              onClick={(e) => linkClick(e, '/free-trial/')}
              className="btn-gold-shimmer inline-flex items-center gap-2 px-7 py-3 rounded-full bg-gradient-to-r from-[#ebb834] to-[#f4c94b] text-[#102319] font-bold text-[15px] shadow-md"
            >
              <CalendarCheck className="w-4 h-4" />
              <span>{isEn ? 'Book 3 Days Free Trial' : '৩ দিনের ফ্রি ট্রায়াল বুক করুন'}</span>
            </a>
            <a
              href={`https://wa.me/${whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#1b8f4c] hover:bg-[#14743d] text-white font-bold text-[15px] transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>{isEn ? 'WhatsApp Helpline' : 'WhatsApp-এ যোগাযোগ'}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
