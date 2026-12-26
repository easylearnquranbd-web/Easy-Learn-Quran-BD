import React, { useEffect, useState } from 'react';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import {
  ArrowRight,
  Award,
  BookOpen,
  CalendarCheck,
  CheckCircle2,
  Clock,
  ExternalLink,
  FileText,
  GraduationCap,
  HeartHandshake,
  Image as ImageIcon,
  Layers,
  MessageCircle,
  Play,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  UserCheck,
  Users,
  Video,
  X,
} from 'lucide-react';
import { db } from '../firebase';
import { getArticleHref } from '../seo/routes';
import { mergeWithFlagshipArticles } from '../data/articleMeta';
import { Reveal } from './Reveal';
import { getResponsiveGalleryImage } from '../utils/image';
import {
  EMAIL_REGEX,
  FIELD_LIMITS,
  type Article,
  type ArticleCategory,
  type Course,
  type FeePackage,
  type GalleryItem,
  type GalleryMediaType,
  type JoinRole,
  type Language,
  type PolicyDoc,
  type PolicySlug,
  type SiteSettings,
  type UserProfile,
} from '../types';

function renderParagraphs(text: string) {
  return text
    .split(/\n{2,}/)
    .map((block) => block.trim())
    .filter(Boolean)
    .map((block, idx) => (
      <p key={idx} className="text-[15px] text-slate-700 leading-[1.8] whitespace-pre-line">
        {block}
      </p>
    ));
}

function isSafeExternalHttps(url?: string): boolean {
  if (!url) return false;
  try {
    const parsed = new URL(url.trim());
    return parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

function getSafeMediaUrl(url?: string): string {
  const v = (url || '').trim();
  if (/^\/[^/]/.test(v)) return v;
  return isSafeExternalHttps(v) ? v : '/assets/og-banner.jpg';
}

interface FeePackagesSectionProps {
  lang: Language;
  packages: FeePackage[];
  onBookTrial: () => void;
  onGoAdmission: () => void;
}

export const FeePackagesSection: React.FC<FeePackagesSectionProps> = ({
  lang,
  packages,
  onBookTrial,
  onGoAdmission,
}) => {
  const isEn = lang === 'en';
  const isAr = lang === 'ar';

  return (
    <section
      id="packages"
      className="scroll-mt-14 w-full relative overflow-hidden islamic-surface-pearl py-12 sm:py-16 lg:py-20 border-b border-emerald-900/10"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 islamic-lattice-light opacity-60"
      />
      <div className="relative max-w-[1280px] mx-auto px-4 sm:px-6">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-10">
            <p className="text-[13.5px] font-bold text-[#a80c24] mb-1.5">
              {isEn ? 'Tuition & Plans' : isAr ? 'الباقات والرسوم' : 'কোর্স ফি ও প্যাকেজ'}
            </p>
            <h2 className="text-[28px] sm:text-[35px] font-bold text-[#102319] leading-tight [text-wrap:balance]">
              {isEn
                ? 'Flexible 1-to-1 packages with hadiya by discussion'
                : isAr
                ? 'باقات تعليم فردية مرنة برسوم بالتنسيق المسبق'
                : 'সকল বয়সের জন্য নমনীয় ১-টু-১ শিক্ষা প্যাকেজ'}
            </h2>
            <p className="text-[15px] text-slate-600 mt-2.5 leading-relaxed">
              {isEn
                ? 'Every student receives individual care. Choose the weekly rhythm that fits your family — monthly hadiya is always finalized thoughtfully through mutual discussion.'
                : isAr
                ? 'يحصل كل طالب على عناية فردية كاملة، وتُحدَّد الرسوم الشهرية بالتنسيق المناسب لكل أسرة.'
                : 'প্রতিটি প্যাকেজেই রয়েছে ১-টু-১ ব্যক্তিগত পাঠদান ও ড্যাশবোর্ড ট্র্যাকিং। আপনার সুবিধামতো প্যাকেজ বেছে নিন — মাসিক হাদিয়া সর্বদা আলোচনা সাপেক্ষে নির্ধারণ করা হয়।'}
            </p>
            <div className="islamic-gold-bar w-32 mx-auto mt-4 rounded-full" aria-hidden="true" />
          </div>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {packages.map((pkg, idx) => {
            const features = isEn ? pkg.featuresEn : pkg.featuresBn;
            return (
              <Reveal key={pkg.id} delay={idx * 70}>
                <article
                  className={`card-islamic-hover h-full rounded-2xl p-6 flex flex-col justify-between transition-all ${
                    pkg.recommended
                      ? 'bg-gradient-to-b from-[#01381c] via-[#024d27] to-[#013118] text-white border-2 border-[#ebb834] shadow-[0_18px_40px_-14px_rgba(2,69,35,0.4)]'
                      : 'bg-white text-[#102319] border border-emerald-900/12 border-t-[4px] border-t-[#036635] shadow-xs'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-[12px] font-bold mb-2">
                      <span className={pkg.recommended ? 'text-[#f5cb4f]' : 'text-[#036635]'}>
                        {isEn ? pkg.classesPerWeekEn : pkg.classesPerWeekBn}
                      </span>
                      {pkg.recommended && (
                        <span className="text-[#f7d87c]">
                          {isEn ? 'Popular Plan' : isAr ? 'الأكثر اختياراً' : 'জনপ্রিয় প্যাকেজ'}
                        </span>
                      )}
                    </div>

                    <h3
                      className={`text-[20px] font-bold leading-snug ${
                        pkg.recommended ? 'text-white' : 'text-[#102319]'
                      }`}
                    >
                      {isEn ? pkg.titleEn : pkg.titleBn}
                    </h3>
                    <p
                      className={`text-[13.5px] mt-1.5 leading-relaxed ${
                        pkg.recommended ? 'text-white/80' : 'text-slate-600'
                      }`}
                    >
                      {isEn ? pkg.subtitleEn : pkg.subtitleBn}
                    </p>

                    <div
                      className={`my-5 py-3.5 px-4 rounded-xl border ${
                        pkg.recommended
                          ? 'bg-white/10 border-[#ebb834]/35'
                          : 'bg-[#f4f8f4] border-emerald-900/10'
                      }`}
                    >
                      <p
                        className={`text-[11.5px] font-semibold ${
                          pkg.recommended ? 'text-[#f5df98]' : 'text-slate-500'
                        }`}
                      >
                        {isEn ? 'Monthly Hadiya' : isAr ? 'الرسوم الشهرية' : 'মাসিক হাদিয়া'}
                      </p>
                      <p
                        className={`text-[20px] font-bold mt-0.5 ${
                          pkg.recommended ? 'text-[#f7d05c]' : 'text-[#024523]'
                        }`}
                      >
                        {isEn ? pkg.hadiyaLabelEn : pkg.hadiyaLabelBn}
                      </p>
                      <p
                        className={`text-[12px] mt-1 flex items-center gap-1.5 ${
                          pkg.recommended ? 'text-white/80' : 'text-slate-600'
                        }`}
                      >
                        <Clock className="w-3.5 h-3.5 shrink-0" />
                        {isEn ? pkg.durationEn : pkg.durationBn}
                      </p>
                    </div>

                    <ul className="space-y-2.5 text-[13.5px]">
                      {features.map((feat, fIdx) => (
                        <li key={fIdx} className="flex items-start gap-2 leading-snug">
                          <CheckCircle2
                            className={`w-4 h-4 mt-0.5 shrink-0 ${
                              pkg.recommended ? 'text-[#f5cb4f]' : 'text-[#036635]'
                            }`}
                          />
                          <span className={pkg.recommended ? 'text-white/90' : 'text-slate-700'}>
                            {feat}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 space-y-2">
                    <button
                      type="button"
                      onClick={onBookTrial}
                      className={`w-full py-2.5 px-4 rounded-full font-bold text-[13.5px] transition-colors cursor-pointer ${
                        pkg.recommended
                          ? 'bg-[#ebb834] hover:bg-[#d8a623] text-[#102319]'
                          : 'bg-[#036635] hover:bg-[#024523] text-white'
                      }`}
                    >
                      {isEn ? 'Book Free Trial' : isAr ? 'احجز حصة تجريبية' : 'ফ্রি ট্রায়াল বুক করুন'}
                    </button>
                    <button
                      type="button"
                      onClick={onGoAdmission}
                      className={`w-full py-2 px-4 rounded-full font-semibold text-[13px] border transition-colors cursor-pointer ${
                        pkg.recommended
                          ? 'border-white/25 text-white hover:bg-white/10'
                          : 'border-emerald-900/18 text-[#102319] hover:border-[#036635]'
                      }`}
                    >
                      {isEn ? 'Discuss & Enroll' : isAr ? 'تواصل والتسجيل' : 'ভর্তি আবেদন করুন'}
                    </button>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};

interface MethodologySectionProps {
  lang: Language;
  onNavigate: (id: string) => void;
}

export const MethodologySection: React.FC<MethodologySectionProps> = ({
  lang,
  onNavigate,
}) => {
  const isEn = lang === 'en';
  const isAr = lang === 'ar';

  const pillars = [
    {
      icon: UserCheck,
      title: isEn ? '1-to-1 Individual Focus' : isAr ? 'تعليم فردي مخصص' : '১-টু-১ ব্যক্তিগত পাঠদান',
      desc: isEn
        ? 'Every class pairs one student with one dedicated instructor so shy learners build confidence quickly.'
        : 'প্রতিটি ক্লাসে একজন শিক্ষক শুধু একজন শিক্ষার্থীকে সময় দেন—যাতে শিশু ও বড় সবাই স্বাচ্ছন্দ্যে ভুল শুধরে নিতে পারেন।',
    },
    {
      icon: BookOpen,
      title: isEn ? 'Makharij & Applied Tajweed' : isAr ? 'المخارج والتجويد العملي' : 'মাখরাজ ও ব্যবহারিক তাজবীদ',
      desc: isEn
        ? 'Live oral drilling of articulation points, Madd, Ghunnah, and stopping rules directly from the Mushaf.'
        : 'কেবল মুখস্থ নিয়ম নয়, সরাসরি কুরআন থেকে প্রতিটি হরফের মাখরাজ, সিফাত, গুন্নাহ ও মাদ্দের হাতে-কলমে মশক।',
    },
    {
      icon: ShieldCheck,
      title: isEn ? 'Separate Male & Female Faculty' : isAr ? 'فصل تام بين المعلمين والمعلمات' : 'পৃথক ও পর্দানশীন শিক্ষক প্যানেল',
      desc: isEn
        ? 'Certified female Muallimah teachers lead all sisters’ classes with complete privacy and respect.'
        : 'ভাইদের জন্য অভিজ্ঞ হাফেজ-আলেম এবং বোনদের জন্য সম্পূর্ণ পর্দার সাথে অভিজ্ঞ মুয়াল্লিমা শিক্ষিকা।',
    },
    {
      icon: Layers,
      title: isEn ? 'Sabaq · Sabqi · Manzil Cycle' : isAr ? 'نظام المراجعة الثلاثي' : 'সবক, সাত সবক ও আমুখতা',
      desc: isEn
        ? 'Classical three-tier memorization and revision keeps every learned lesson fresh and accurate.'
        : 'নতুন পাঠের পাশাপাশি সাপ্তাহিক ও পুরোনো রিভিশনের সুশৃঙ্খল ছকে দীর্ঘদিন পড়া মনে রাখার পরীক্ষিত পদ্ধতি।',
    },
    {
      icon: HeartHandshake,
      title: isEn ? 'Adab, Salah & Daily Duas' : isAr ? 'الآداب والصلاة والأدعية' : 'নামায, দোয়া ও ইসলামী আদব',
      desc: isEn
        ? 'We nurture character alongside recitation — Wudu, Salah steps, Kalimahs, and everyday manners.'
        : 'তিলাওয়াতের পাশাপাশি ওযু-নামাযের মাসায়েল, মাসনূন দোয়া ও সুন্দর নৈতিক আদব শেখানো হয়।',
    },
    {
      icon: TrendingUp,
      title: isEn ? 'Continuous Assessment' : isAr ? 'تقييم مستمر' : 'নিয়মিত মূল্যায়ন ও রিপোর্ট',
      desc: isEn
        ? 'Quarterly oral reviews and live dashboard updates keep both parents and learners informed.'
        : 'ত্রৈমাসিক মৌখিক পরীক্ষা এবং অনলাইন ড্যাশবোর্ডে তাজবীদ স্কোর, উপস্থিতি ও উস্তাযের পরামর্শ সংরক্ষণ।',
    },
  ];

  return (
    <section
      id="methodology"
      className="scroll-mt-14 w-full relative overflow-hidden islamic-surface-sage py-12 sm:py-16 lg:py-20 border-b border-emerald-900/10"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="text-[13.5px] font-bold text-[#a80c24] mb-1.5">
                {isEn ? 'Our Teaching Methodology' : isAr ? 'منهجية التعليم' : 'আমাদের শিক্ষাদান পদ্ধতি'}
              </p>
              <h2 className="text-[28px] sm:text-[35px] font-bold text-[#102319] leading-tight [text-wrap:balance]">
                {isEn
                  ? 'Traditional Quranic precision paired with modern clarity'
                  : isAr
                  ? 'أصالة التعليم القرآني بأسلوب عصري منظم'
                  : 'ঐতিহ্যবাহী কুরআন শিক্ষার সাথে আধুনিক ও সহজ পাঠদান কাঠামো'}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('trial')}
              className="inline-flex items-center gap-1.5 text-[14px] font-bold text-[#036635] hover:text-[#a80c24] transition-colors cursor-pointer self-start lg:self-auto"
            >
              <span>{isEn ? 'Experience it in a free trial' : 'ফ্রি ট্রায়াল ক্লাসে অভিজ্ঞতা নিন'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {pillars.map((item, idx) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.title} delay={idx * 60}>
                <div className="card-islamic-hover h-full rounded-2xl bg-[#f7faf7] hover:bg-white border border-emerald-900/10 p-6 transition-colors">
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#036635] to-[#023b1e] text-[#f5cb4f] flex items-center justify-center mb-4 shadow-xs">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-[18px] font-bold text-[#102319] leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-[14px] text-slate-600 leading-[1.68] mt-2">
                    {item.desc}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};

interface ProgressPreviewSectionProps {
  lang: Language;
  user: UserProfile | null;
  onOpenPortal: () => void;
  onGoAdmission: () => void;
}

export const ProgressPreviewSection: React.FC<ProgressPreviewSectionProps> = ({
  lang,
  user,
  onOpenPortal,
  onGoAdmission,
}) => {
  const isEn = lang === 'en';
  const isAr = lang === 'ar';

  const sampleBars = [
    { label: isEn ? 'Lesson Completion' : 'পাঠ সম্পন্ন (নাজেরা ও তাজবীদ)', pct: 78, color: 'bg-[#036635]' },
    { label: isEn ? 'Tajweed Accuracy Score' : 'তাজবীদ মূল্যায়ন স্কোর', pct: 92, color: 'bg-[#ebb834]' },
    { label: isEn ? 'Memorization / Revision' : 'মুখস্থ ও রিভিশন অগ্রগতি', pct: 84, color: 'bg-[#a80c24]' },
  ];

  return (
    <section
      id="student-progress"
      className="scroll-mt-14 w-full relative overflow-hidden islamic-emerald-royal text-white"
    >
      <div className="w-full h-[3px] islamic-gold-stripe" aria-hidden="true" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 islamic-lattice-dark opacity-70"
      />
      <div
        aria-hidden="true"
        className="islamic-ambient-glow -left-24 bottom-8 w-80 h-80"
      />
      <div className="relative max-w-[1280px] mx-auto px-4 sm:px-6 py-12 sm:py-16 lg:py-20">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          <Reveal variant="left" className="lg:col-span-6 space-y-5">
            <p className="text-[13.5px] font-bold text-[#f5cb4f]">
              {isEn ? 'Student Progress Tracking' : isAr ? 'متابعة تقدم الطلاب' : 'শিক্ষার্থীদের অগ্রগতি'}
            </p>
            <h2 className="text-[28px] sm:text-[36px] font-bold leading-tight [text-wrap:balance]">
              {isEn
                ? 'Transparent tracking for every student and parent'
                : isAr
                ? 'متابعة شفافة ودقيقة لكل طالب وولي أمر'
                : 'প্রতিটি শিক্ষার্থীর পড়াশোনার অগ্রগতি এখন হাতের মুঠোয়'}
            </h2>
            <p className="text-[15.5px] text-white/85 leading-[1.7] max-w-[58ch]">
              {isEn
                ? 'Upon admission approval, each learner receives a unique sequential Student ID (ELQBD-XXXX). Parents can review attendance, current Surah, Tajweed scores, daily practice, and teacher feedback anytime.'
                : 'ভর্তি অনুমোদনের পর প্রতিটি শিক্ষার্থীকে একটি নিজস্ব সিরিয়াল আইডি (ELQBD-XXXX) দেওয়া হয়। অভিভাবক ও শিক্ষার্থী যেকোনো সময় ড্যাশবোর্ডে লগইন করে উপস্থিতি, বর্তমান সূরা, তাজবীদ স্কোর ও উস্তাযের মন্তব্য দেখতে পারেন।'}
            </p>

            <div className="grid sm:grid-cols-2 gap-3 pt-2 text-[14px] text-[#f7e7b4]">
              <span className="inline-flex items-center gap-2">
                <Award className="w-4 h-4 text-[#ebb834] shrink-0" />
                {isEn ? 'Sequential ELQBD- Student ID' : 'সিরিয়াল ELQBD- শিক্ষার্থী আইডি'}
              </span>
              <span className="inline-flex items-center gap-2">
                <CalendarCheck className="w-4 h-4 text-[#ebb834] shrink-0" />
                {isEn ? 'Daily Practice & Attendance Log' : 'দৈনিক অনুশীলন ও উপস্থিতি লগ'}
              </span>
              <span className="inline-flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#ebb834] shrink-0" />
                {isEn ? 'Teacher Notes & Remarks' : 'উস্তাযের ব্যক্তিগত মূল্যায়ন'}
              </span>
              <span className="inline-flex items-center gap-2">
                <GraduationCap className="w-4 h-4 text-[#ebb834] shrink-0" />
                {isEn ? 'Course Completion Certificate' : 'কোর্স সমাপ্তি সনদ'}
              </span>
            </div>

            <div className="flex flex-wrap gap-3 pt-3">
              <button
                type="button"
                onClick={onOpenPortal}
                className="btn-gold-shimmer inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#ebb834] hover:bg-[#d8a623] text-[#102319] font-bold text-[14.5px] cursor-pointer"
              >
                <TrendingUp className="w-4 h-4" />
                {user
                  ? isEn ? 'Open My Dashboard' : 'আমার ড্যাশবোর্ড খুলুন'
                  : isEn ? 'Student Portal Login' : 'স্টুডেন্ট ড্যাশবোর্ডে প্রবেশ'}
              </button>
              <button
                type="button"
                onClick={onGoAdmission}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/30 hover:bg-white/10 text-white font-semibold text-[14.5px] cursor-pointer"
              >
                {isEn ? 'Start Admission' : 'নতুন ভর্তি আবেদন'}
              </button>
            </div>
          </Reveal>

          <Reveal delay={100} variant="right" className="lg:col-span-6">
            <div className="bg-white text-[#102319] rounded-2xl p-6 sm:p-7 border border-[#ebb834]/60 shadow-2xl space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-100">
                <div>
                  <p className="text-[12px] font-bold text-[#a80c24]">
                    {isEn ? 'Sample Dashboard Preview' : 'ড্যাশবোর্ড নমুনা প্রিভিউ'}
                  </p>
                  <h3 className="text-[19px] font-bold text-[#024523] mt-0.5">
                    {isEn ? 'Student ID: ELQBD-1001' : 'শিক্ষার্থী আইডি: ELQBD-1001'}
                  </h3>
                </div>
                <span className="text-[12.5px] font-bold text-[#036635] tabular-nums">
                  {isEn ? 'Attendance: 22/24' : 'উপস্থিতি: ২২/২৪'}
                </span>
              </div>

              <div className="space-y-4">
                {sampleBars.map((bar) => (
                  <div key={bar.label}>
                    <div className="flex items-center justify-between text-[13.5px] font-semibold mb-1.5">
                      <span className="text-slate-700">{bar.label}</span>
                      <span className="tabular-nums text-[#024523] font-bold">{bar.pct}%</span>
                    </div>
                    <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
                      <div className={`h-full rounded-full ${bar.color}`} style={{ width: `${bar.pct}%` }} />
                    </div>
                  </div>
                ))}
              </div>

              <div className="rounded-xl bg-[#f4f8f4] border border-emerald-900/10 p-4 text-[13.5px] text-slate-700 leading-relaxed">
                <span className="font-bold text-[#024523]">
                  {isEn ? 'Teacher Note: ' : 'উস্তাযের মন্তব্য: '}
                </span>
                {isEn
                  ? 'MashaAllah, articulation of throat letters has improved noticeably this week. Keep revising Surah Al-Mulk daily.'
                  : 'মাশাআল্লাহ, এই সপ্তাহে গলার হরফগুলোর উচ্চারণে দারুণ উন্নতি হয়েছে। প্রতিদিন ১০ মিনিট সূরা মুলক রিভিশন চালিয়ে যান।'}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
      <div className="w-full h-[3px] islamic-gold-stripe" aria-hidden="true" />
    </section>
  );
};

interface FreeTrialSectionProps {
  lang: Language;
  courses: Course[];
  siteSettings?: SiteSettings;
}

export const FreeTrialSection: React.FC<FreeTrialSectionProps> = ({
  lang,
  courses,
  siteSettings,
}) => {
  const isEn = lang === 'en';
  const whatsappNumber = (siteSettings?.whatsappNumber || '8801518494454').replace(/[^0-9]/g, '');

  const [name, setName] = useState('');
  const [guardianName, setGuardianName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [country, setCountry] = useState('Bangladesh');
  const [timezone, setTimezone] = useState('Asia/Dhaka (GMT+6)');
  const [preferredDays, setPreferredDays] = useState('Sat – Wed');
  const [age, setAge] = useState('10');
  const [genderBatch, setGenderBatch] = useState<'male' | 'female' | 'kids'>('kids');
  const [courseId, setCourseId] = useState(courses[0]?.id || 'course-noorani-qaida');
  const [preferredTime, setPreferredTime] = useState('আলোচনা সাপেক্ষে নির্ধারণ করব');
  const [notes, setNotes] = useState('');
  const [bookingRef, setBookingRef] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (courses.length > 0 && !courses.some((c) => c.id === courseId)) {
      setCourseId(courses[0].id);
    }
  }, [courses, courseId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const trimmedName = name.trim();
    const trimmedEmail = email.trim().toLowerCase();
    const trimmedPhone = phone.trim();
    const trimmedCountry = country.trim() || 'Bangladesh';
    const parsedAge = Number(age);

    if (!trimmedName || trimmedName.length > FIELD_LIMITS.displayName) {
      setError(isEn ? 'Please enter a valid name.' : 'অনুগ্রহ করে সঠিক নাম লিখুন।');
      return;
    }
    if (!EMAIL_REGEX.test(trimmedEmail)) {
      setError(isEn ? 'Please enter a valid email address.' : 'সঠিক ইমেইল ঠিকানা দিন।');
      return;
    }
    if (trimmedPhone.length < 5) {
      setError(isEn ? 'Please enter a valid WhatsApp / phone number.' : 'সঠিক মোবাইল / হোয়াটসঅ্যাপ নম্বর দিন।');
      return;
    }
    if (Number.isNaN(parsedAge) || parsedAge < 3 || parsedAge > 100) {
      setError(isEn ? 'Age must be between 3 and 100.' : 'বয়স ৩ থেকে ১০০ এর মধ্যে হতে হবে।');
      return;
    }

    const chosenCourse = courses.find((c) => c.id === courseId) || courses[0];
    const generatedRef = `ELQ-TR-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
    const combinedNotes = [
      `Ref: ${generatedRef}`,
      guardianName.trim() ? `Guardian: ${guardianName.trim()}` : '',
      timezone.trim() ? `Timezone: ${timezone.trim()}` : '',
      preferredDays.trim() ? `Days: ${preferredDays.trim()}` : '',
      notes.trim(),
    ]
      .filter(Boolean)
      .join(' | ')
      .slice(0, FIELD_LIMITS.notes);

    setSubmitting(true);
    try {
      await addDoc(collection(db, 'trialBookings'), {
        name: trimmedName.slice(0, FIELD_LIMITS.displayName),
        email: trimmedEmail.slice(0, FIELD_LIMITS.email),
        phone: trimmedPhone.slice(0, FIELD_LIMITS.phone),
        country: trimmedCountry.slice(0, FIELD_LIMITS.country),
        age: parsedAge,
        genderBatch,
        courseId: chosenCourse?.id || 'course-noorani-qaida',
        courseTitle: (chosenCourse?.titleBn || 'কুরআন শিক্ষা').slice(0, FIELD_LIMITS.title),
        preferredTime: (preferredTime.trim() || 'আলোচনা সাপেক্ষে').slice(0, 80),
        notes: combinedNotes,
        status: 'pending',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      setBookingRef(generatedRef);
      setSubmitted(true);
      setName('');
      setGuardianName('');
      setEmail('');
      setPhone('');
      setNotes('');
    } catch (err) {
      console.error('Free trial booking error:', err);
      setError(
        isEn
          ? 'Could not submit your trial request right now. Please try WhatsApp instead.'
          : 'বুকিং জমা দেওয়া যায়নি। অনুগ্রহ করে পুনরায় চেষ্টা করুন অথবা হোয়াটসঅ্যাপে যোগাযোগ করুন।'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="trial"
      className="scroll-mt-14 w-full relative overflow-hidden islamic-surface-sage py-12 sm:py-16 lg:py-20 border-b border-emerald-900/10"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 islamic-lattice-light opacity-75"
      />
      <div className="relative max-w-[1280px] mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          <Reveal variant="left" className="lg:col-span-5 space-y-5">
            <p className="text-[13.5px] font-bold text-[#a80c24]">
              {isEn ? '3 Days Free Trial Class' : '৩ দিনের ফ্রি ট্রায়াল ক্লাস'}
            </p>
            <h2 className="text-[28px] sm:text-[34px] font-bold text-[#102319] leading-tight [text-wrap:balance]">
              {isEn
                ? 'Book a 3 Days Free Trial Class before enrolling'
                : 'ভর্তির আগে ৩ দিনের ফ্রি ট্রায়াল ক্লাস করে দেখুন'}
            </h2>
            <p className="text-[15px] text-slate-600 leading-[1.7]">
              {isEn
                ? 'No login or payment required. Meet your instructor, test audio/video quality, get a recitation level assessment, and choose a convenient schedule.'
                : 'কোনো লগইন বা ফি ছাড়াই সরাসরি ৩ দিনের ফ্রি ট্রায়াল ক্লাসের জন্য সময় বুক করুন। শিক্ষক, পাঠদান পদ্ধতি ও সময়সূচি সম্পর্কে নিশ্চিত হয়েই ভর্তি হওয়ার সিদ্ধান্ত নিন।'}
            </p>

            <div className="space-y-3 pt-2 text-[14.5px] text-[#1c3527]">
              <p className="flex items-start gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-[#036635] shrink-0 mt-0.5" />
                <span>
                  {isEn
                    ? '30-minute private live session per class'
                    : 'প্রতিটি সেশন ৩০ মিনিটের ব্যক্তিগত ১-টু-১ লাইভ ক্লাস'}
                </span>
              </p>
              <p className="flex items-start gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-[#036635] shrink-0 mt-0.5" />
                <span>{isEn ? 'Separate male & female instructors' : 'ভাই ও বোনদের জন্য পৃথক শিক্ষক ও মুয়াল্লিমা'}</span>
              </p>
              <p className="flex items-start gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-[#036635] shrink-0 mt-0.5" />
                <span>{isEn ? 'Available across UK, EU, Middle East, US & BD' : 'বাংলাদেশসহ বিশ্বের যেকোনো দেশের সময় অনুযায়ী সুবিধা'}</span>
              </p>
            </div>

            <a
              href={`https://wa.me/${whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#1b8f4c] hover:bg-[#14743d] text-white font-bold text-[13.5px] transition-colors mt-2"
            >
              <MessageCircle className="w-4 h-4" />
              {isEn ? 'Book Quickly via WhatsApp' : 'WhatsApp-এ দ্রুত বুকিং দিন'}
            </a>
          </Reveal>

          <Reveal delay={90} variant="right" className="lg:col-span-7">
            <div className="bg-white rounded-2xl border border-emerald-900/12 border-t-[4px] border-t-[#ebb834] p-5 sm:p-8 shadow-md">
              {submitted ? (
                <div className="py-10 text-center space-y-4">
                  <div className="w-14 h-14 rounded-full bg-[#036635]/10 text-[#036635] flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-[22px] font-bold text-[#102319]">
                    {isEn ? 'Trial Request Received!' : 'আলহামদুলিল্লাহ! ফ্রি ট্রায়াল অনুরোধ গৃহীত হয়েছে'}
                  </h3>
                  {bookingRef && (
                    <p className="inline-block px-4 py-1.5 rounded-full bg-[#eef7f1] border border-[#036635]/20 text-[#024523] font-bold text-[13.5px] tabular-nums">
                      {isEn ? `Booking Reference: ${bookingRef}` : `বুকিং রেফারেন্স: ${bookingRef}`}
                    </p>
                  )}
                  <p className="text-[14.5px] text-slate-600 max-w-md mx-auto">
                    {isEn
                      ? 'Note: Submitting this request does not auto-confirm a slot. Our admin team will contact you via WhatsApp or email to confirm your teacher and schedule.'
                      : 'বিশেষ দ্রষ্টব্য: আবেদন জমা দিলেই ক্লাসের সময় স্বয়ংক্রিয়ভাবে নিশ্চিত হয় না। আমাদের এডমিন টিম শীঘ্রই হোয়াটসঅ্যাপ বা ইমেইলে যোগাযোগ করে শিক্ষক ও সময় নিশ্চিত করবেন, ইনশাআল্লাহ।'}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="px-6 py-2.5 rounded-full border border-emerald-900/20 text-[#102319] font-semibold text-[14px] hover:border-[#036635] cursor-pointer"
                  >
                    {isEn ? 'Book Another Trial' : 'আরেকটি বুকিং করুন'}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="legacy-trial-name" className="block text-[13px] font-semibold text-slate-700 mb-1">
                        {isEn ? 'Student Name *' : 'শিক্ষার্থীর নাম *'}
                      </label>
                      <input
                        id="legacy-trial-name"
                        type="text"
                        required
                        maxLength={FIELD_LIMITS.displayName}
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl bg-[#f8faf8] border border-slate-200 focus:border-[#036635] focus:outline-none text-[14.5px]"
                      />
                    </div>
                    <div>
                      <label htmlFor="legacy-trial-guardian" className="block text-[13px] font-semibold text-slate-700 mb-1">
                        {isEn ? 'Parent / Guardian Name' : 'অভিভাবকের নাম (প্রযোজ্য হলে)'}
                      </label>
                      <input
                        id="legacy-trial-guardian"
                        type="text"
                        maxLength={FIELD_LIMITS.displayName}
                        value={guardianName}
                        onChange={(e) => setGuardianName(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl bg-[#f8faf8] border border-slate-200 focus:border-[#036635] focus:outline-none text-[14.5px]"
                      />
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="legacy-trial-phone" className="block text-[13px] font-semibold text-slate-700 mb-1">
                        {isEn ? 'WhatsApp / Mobile *' : 'হোয়াটসঅ্যাপ / মোবাইল নম্বর *'}
                      </label>
                      <input
                        id="legacy-trial-phone"
                        type="tel"
                        required
                        maxLength={FIELD_LIMITS.phone}
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+880 1XXXXXXXXX"
                        className="w-full px-4 py-2.5 rounded-xl bg-[#f8faf8] border border-slate-200 focus:border-[#036635] focus:outline-none text-[14.5px] tabular-nums"
                      />
                    </div>
                    <div>
                      <label htmlFor="legacy-trial-timezone" className="block text-[13px] font-semibold text-slate-700 mb-1">
                        {isEn ? 'Time Zone' : 'টাইম জোন'}
                      </label>
                      <select
                        id="legacy-trial-timezone"
                        value={timezone}
                        onChange={(e) => setTimezone(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#f8faf8] border border-slate-200 focus:border-[#036635] focus:outline-none text-[14px]"
                      >
                        <option value="Asia/Dhaka (GMT+6)">Bangladesh (GMT+6)</option>
                        <option value="Europe/London (GMT/BST)">UK — London (GMT/BST)</option>
                        <option value="Europe/Berlin (CET/CEST)">Europe — CET/CEST</option>
                        <option value="America/New_York (EST/EDT)">USA / Canada East (EST/EDT)</option>
                        <option value="America/Chicago (CST/CDT)">USA Central (CST/CDT)</option>
                        <option value="America/Los_Angeles (PST/PDT)">USA West (PST/PDT)</option>
                        <option value="Asia/Riyadh (GMT+3)">Middle East / KSA (GMT+3)</option>
                        <option value="Australia/Sydney (AEST)">Australia (AEST)</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
                    <div className="sm:col-span-2 md:col-span-1">
                      <label htmlFor="legacy-trial-email" className="block text-[13px] font-semibold text-slate-700 mb-1">
                        {isEn ? 'Email Address *' : 'ইমেইল ঠিকানা *'}
                      </label>
                      <input
                        id="legacy-trial-email"
                        type="email"
                        required
                        maxLength={FIELD_LIMITS.email}
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl bg-[#f8faf8] border border-slate-200 focus:border-[#036635] focus:outline-none text-[14.5px]"
                      />
                    </div>
                    <div>
                      <label htmlFor="legacy-trial-age" className="block text-[13px] font-semibold text-slate-700 mb-1">
                        {isEn ? 'Age *' : 'বয়স *'}
                      </label>
                      <input
                        id="legacy-trial-age"
                        type="number"
                        required
                        min={3}
                        max={100}
                        value={age}
                        onChange={(e) => setAge(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl bg-[#f8faf8] border border-slate-200 focus:border-[#036635] focus:outline-none text-[14.5px] tabular-nums"
                      />
                    </div>
                    <div>
                      <label htmlFor="legacy-trial-country" className="block text-[13px] font-semibold text-slate-700 mb-1">
                        {isEn ? 'Country *' : 'দেশ *'}
                      </label>
                      <input
                        id="legacy-trial-country"
                        type="text"
                        required
                        maxLength={FIELD_LIMITS.country}
                        value={country}
                        onChange={(e) => setCountry(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl bg-[#f8faf8] border border-slate-200 focus:border-[#036635] focus:outline-none text-[14.5px]"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
                    <div>
                      <label htmlFor="legacy-trial-batch" className="block text-[13px] font-semibold text-slate-700 mb-1">
                        {isEn ? 'Batch *' : 'বিভাগ *'}
                      </label>
                      <select
                        id="legacy-trial-batch"
                        value={genderBatch}
                        onChange={(e) => setGenderBatch(e.target.value as 'male' | 'female' | 'kids')}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#f8faf8] border border-slate-200 focus:border-[#036635] focus:outline-none text-[14px]"
                      >
                        <option value="kids">{isEn ? 'Kids & Teens' : 'শিশু-কিশোর'}</option>
                        <option value="male">{isEn ? 'Brothers' : 'ভাইদের ব্যাচ'}</option>
                        <option value="female">{isEn ? 'Sisters' : 'বোনদের ব্যাচ'}</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="legacy-trial-course" className="block text-[13px] font-semibold text-slate-700 mb-1">
                        {isEn ? 'Course *' : 'কোর্স *'}
                      </label>
                      <select
                        id="legacy-trial-course"
                        value={courseId}
                        onChange={(e) => setCourseId(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#f8faf8] border border-slate-200 focus:border-[#036635] focus:outline-none text-[14px]"
                      >
                        {courses.map((c) => (
                          <option key={c.id} value={c.id}>
                            {isEn ? c.titleEn : c.titleBn}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="sm:col-span-2 md:col-span-1">
                      <label htmlFor="legacy-trial-time" className="block text-[13px] font-semibold text-slate-700 mb-1">
                        {isEn ? 'Preferred Time *' : 'পছন্দের সময় *'}
                      </label>
                      <input
                        id="legacy-trial-time"
                        type="text"
                        required
                        maxLength={80}
                        value={preferredTime}
                        onChange={(e) => setPreferredTime(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#f8faf8] border border-slate-200 focus:border-[#036635] focus:outline-none text-[14px]"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="legacy-trial-days" className="block text-[13px] font-semibold text-slate-700 mb-1">
                      {isEn ? 'Preferred Class Days' : 'পছন্দের ক্লাসের দিনসমূহ'}
                    </label>
                    <input
                      id="legacy-trial-days"
                      type="text"
                      maxLength={80}
                      value={preferredDays}
                      onChange={(e) => setPreferredDays(e.target.value)}
                      placeholder={isEn ? 'e.g. Mon, Wed, Fri or Sat – Wed' : 'যেমন: শনি–বুধ বা সোম, বুধ, শুক্র'}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#f8faf8] border border-slate-200 focus:border-[#036635] focus:outline-none text-[14px]"
                    />
                  </div>
                  <div>
                    <label htmlFor="legacy-trial-notes" className="block text-[13px] font-semibold text-slate-700 mb-1">
                      {isEn ? 'Short Note (Optional)' : 'সংক্ষিপ্ত মন্তব্য (ঐচ্ছিক)'}
                    </label>
                    <textarea
                      id="legacy-trial-notes"
                      rows={2}
                      maxLength={FIELD_LIMITS.notes}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder={
                        isEn
                          ? 'Mention current reading level or timezone preference...'
                          : 'বর্তমান পড়াশোনার অবস্থা বা সুবিধাজনক সময় লিখতে পারেন...'
                      }
                      className="w-full px-4 py-2.5 rounded-xl bg-[#f8faf8] border border-slate-200 focus:border-[#036635] focus:outline-none text-[14.5px]"
                    />
                  </div>

                  {error && (
                    <p className="text-[13.5px] font-semibold text-[#a80c24] bg-[#fdf2f3] border border-[#a80c24]/20 rounded-xl px-3.5 py-2">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-[#036635] hover:bg-[#024523] text-white font-bold text-[14.5px] shadow-sm transition-colors cursor-pointer disabled:opacity-60"
                  >
                    <CalendarCheck className="w-4 h-4" />
                    {submitting
                      ? isEn ? 'Submitting...' : 'জমা হচ্ছে...'
                      : isEn ? 'Book 3 Days Free Trial Class' : '৩ দিনের ফ্রি ট্রায়াল ক্লাস বুক করুন'}
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

interface ResourcesSectionProps {
  lang: Language;
  articles: Article[];
  onReadArticle: (article: Article) => void;
  onNavigatePath?: (path: string) => void;
}

export const ResourcesSection: React.FC<ResourcesSectionProps> = ({
  lang,
  articles,
  onReadArticle,
  onNavigatePath,
}) => {
  const isEn = lang === 'en';
  const [filter, setFilter] = useState<'all' | ArticleCategory>('all');
  const [search, setSearch] = useState('');

  const labels: Record<'all' | ArticleCategory, string> = {
    all: isEn ? 'All Resources' : 'সকল লেখা',
    article: isEn ? 'Articles' : 'প্রবন্ধ ও গাইড',
    tajweed: isEn ? 'Tajweed' : 'তাজবীদ গাইড',
    dua: isEn ? 'Duas' : 'দোয়া ও আমল',
    masail: isEn ? 'Hifz & Masail' : 'হিফজ ও মাসায়েল',
  };

  const merged = mergeWithFlagshipArticles(articles);
  const query = search.trim().toLowerCase();
  const visible = merged.filter((a) => {
    const matchesCat = filter === 'all' || a.category === filter;
    if (!matchesCat) return false;
    if (!query) return true;
    return (
      a.titleEn.toLowerCase().includes(query) ||
      a.titleBn.toLowerCase().includes(query) ||
      a.excerptEn.toLowerCase().includes(query) ||
      a.excerptBn.toLowerCase().includes(query)
    );
  });

  return (
    <section
      id="resources"
      className="scroll-mt-14 w-full bg-white py-12 sm:py-16 lg:py-20 border-b border-emerald-900/10"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-7">
            <div className="max-w-2xl">
              <p className="text-[13.5px] font-bold text-[#a80c24] mb-1.5">
                {isEn ? 'Blog & Islamic Resources' : 'ব্লগ ও ইসলামিক শিক্ষাসামগ্রী'}
              </p>
              <h2 className="text-[28px] sm:text-[34px] font-bold text-[#102319] leading-tight [text-wrap:balance]">
                {isEn
                  ? 'Practical Tajweed guides, parenting tips & daily duas'
                  : 'তাজবীদ গাইড, অভিভাবক পরামর্শ ও দৈনন্দিন দোয়া সম্ভার'}
              </h2>
            </div>

            <div className="flex flex-wrap gap-1.5 p-1 bg-[#f4f8f4] border border-emerald-900/10 rounded-xl self-start">
              {(['all', 'tajweed', 'article', 'dua', 'masail'] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`px-3 py-1.5 rounded-lg text-[13px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    filter === cat
                      ? 'bg-[#036635] text-white'
                      : 'text-slate-700 hover:bg-white'
                  }`}
                >
                  {labels[cat]}
                </button>
              ))}
            </div>
          </div>
          <div className="mb-8 max-w-md">
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={isEn ? 'Search articles, Tajweed guides, duas...' : 'প্রবন্ধ, তাজবীদ গাইড বা দোয়া খুঁজুন...'}
              className="w-full px-4 py-2.5 rounded-xl bg-[#f8faf8] border border-emerald-900/15 focus:border-[#036635] focus:outline-none text-[14px]"
            />
          </div>
        </Reveal>

        {visible.length === 0 ? (
          <div className="bg-[#f8fbf8] border border-emerald-900/12 rounded-2xl p-10 text-center space-y-3">
            <BookOpen className="w-9 h-9 text-[#036635]/60 mx-auto" />
            <p className="text-[15px] font-semibold text-[#102319]">
              {isEn ? 'No articles match your search.' : 'এই বিভাগে বা অনুসন্ধানে কোনো প্রবন্ধ পাওয়া যায়নি।'}
            </p>
            <button
              type="button"
              onClick={() => {
                setFilter('all');
                setSearch('');
              }}
              className="px-5 py-2 rounded-full bg-[#036635] hover:bg-[#024523] text-white text-[13px] font-bold cursor-pointer"
            >
              {isEn ? 'Show All Guides' : 'সব প্রবন্ধ দেখুন'}
            </button>
          </div>
        ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {visible.map((art, idx) => {
            const href = getArticleHref(art.id);
            const hasDedicatedPage = href !== '/blog/';
            return (
              <Reveal key={art.id} delay={idx * 65}>
                <article className="card-islamic-hover h-full bg-[#fafcf9] hover:bg-white rounded-2xl border border-emerald-900/12 border-t-[4px] border-t-[#ebb834] p-5 flex flex-col justify-between transition-colors">
                  <div>
                    <div className="flex flex-wrap items-center gap-x-2 text-[12px] font-semibold text-[#036635] mb-2.5">
                      <span>{labels[art.category]}</span>
                      <span aria-hidden="true" className="text-slate-300">·</span>
                      <span className="text-slate-500">{isEn ? art.readTimeEn : art.readTimeBn}</span>
                    </div>
                    {art.arabicVerse && (
                      <p
                        className="font-arabic text-[17px] text-[#024523] bg-[#eef6f0] rounded-xl px-3 py-2 text-center mb-3"
                        dir="rtl"
                      >
                        {art.arabicVerse}
                      </p>
                    )}
                    <h3 className="text-[17.5px] font-bold text-[#102319] leading-snug">
                      {isEn ? art.titleEn : art.titleBn}
                    </h3>
                    <p className="text-[13.5px] text-slate-600 leading-[1.65] mt-2 line-clamp-3">
                      {isEn ? art.excerptEn : art.excerptBn}
                    </p>
                  </div>

                  {hasDedicatedPage && onNavigatePath ? (
                    <a
                      href={href}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigatePath(href);
                      }}
                      className="mt-5 pt-3 border-t border-emerald-900/10 w-full inline-flex items-center justify-between text-[13.5px] font-bold text-[#036635] hover:text-[#a80c24] transition-colors"
                    >
                      <span>{isEn ? 'Read Full Article' : 'সম্পূর্ণ পড়ুন'}</span>
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onReadArticle(art)}
                      className="mt-5 pt-3 border-t border-emerald-900/10 w-full inline-flex items-center justify-between text-[13.5px] font-bold text-[#036635] hover:text-[#a80c24] transition-colors cursor-pointer"
                    >
                      <span>{isEn ? 'Read Full Guide' : 'সম্পূর্ণ পড়ুন'}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  )}
                </article>
              </Reveal>
            );
          })}
        </div>
        )}
      </div>
    </section>
  );
};

interface GallerySectionProps {
  lang: Language;
  gallery: GalleryItem[];
  onOpenLightbox: (item: GalleryItem) => void;
}

export const GallerySection: React.FC<GallerySectionProps> = ({
  lang,
  gallery,
  onOpenLightbox,
}) => {
  const isEn = lang === 'en';
  const [mediaFilter, setMediaFilter] = useState<'all' | GalleryMediaType>('all');
  const visible =
    mediaFilter === 'all' ? gallery : gallery.filter((g) => g.mediaType === mediaFilter);

  return (
    <section
      id="gallery"
      className="scroll-mt-14 w-full relative overflow-hidden islamic-surface-pearl py-12 sm:py-16 lg:py-20 border-b border-emerald-900/10"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-9">
            <div>
              <p className="text-[13.5px] font-bold text-[#a80c24] mb-1.5">
                {isEn ? 'Photo & Video Gallery' : 'ছবি ও ভিডিও গ্যালারি'}
              </p>
              <h2 className="text-[28px] sm:text-[34px] font-bold text-[#102319] leading-tight">
                {isEn
                  ? 'Glimpses of our academy & learning portal'
                  : 'আমাদের একাডেমি ও অনলাইন ক্লাসের ঝলক'}
              </h2>
            </div>

            <div className="inline-flex gap-1.5 p-1 bg-white border border-emerald-900/12 rounded-xl self-start">
              {(
                [
                  { id: 'all', label: isEn ? 'All' : 'সকল' },
                  { id: 'photo', label: isEn ? 'Photos' : 'ছবি' },
                  { id: 'video', label: isEn ? 'Videos' : 'ভিডিও' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setMediaFilter(tab.id)}
                  className={`px-3.5 py-1.5 rounded-lg text-[13px] font-semibold transition-colors cursor-pointer ${
                    mediaFilter === tab.id
                      ? 'bg-[#036635] text-white'
                      : 'text-slate-700 hover:bg-[#eef5f0]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        {visible.length === 0 ? (
          <div className="bg-white border border-emerald-900/12 rounded-2xl p-10 text-center space-y-3">
            <ImageIcon className="w-9 h-9 text-[#036635]/60 mx-auto" />
            <p className="text-[15px] font-semibold text-[#102319]">
              {isEn ? 'No items found for this filter yet.' : 'এই বিভাগে এখনো কোনো ছবি বা ভিডিও যুক্ত হয়নি।'}
            </p>
            <button
              type="button"
              onClick={() => setMediaFilter('all')}
              className="px-5 py-2 rounded-full bg-[#036635] hover:bg-[#024523] text-white text-[13px] font-bold cursor-pointer"
            >
              {isEn ? 'Show All Media' : 'সব ছবি ও ভিডিও দেখুন'}
            </button>
          </div>
        ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {visible.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 65}>
              <button
                type="button"
                onClick={() => onOpenLightbox(item)}
                className="card-islamic-hover group h-full w-full text-left bg-white rounded-2xl overflow-hidden border border-emerald-900/12 shadow-xs flex flex-col cursor-pointer"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#023b1e]">
                  {(() => {
                    const imgData = getResponsiveGalleryImage(getSafeMediaUrl(item.imageUrl));
                    return (
                      <img
                        src={imgData.src}
                        srcSet={imgData.srcSet}
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        width={1024}
                        height={640}
                        alt={isEn ? item.titleEn : item.titleBn}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        onError={(e) => {
                          const img = e.currentTarget;
                          if (!img.dataset.fallback) {
                            img.dataset.fallback = '1';
                            img.srcset = '';
                            img.src = '/assets/og-banner.jpg';
                          }
                        }}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    );
                  })()}
                  {item.mediaType === 'video' && (
                    <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                      <span className="w-12 h-12 rounded-full bg-[#ebb834] text-[#102319] flex items-center justify-center shadow-lg transition-transform duration-300 group-hover:scale-110">
                        <Play className="w-5 h-5 fill-current ml-0.5" />
                      </span>
                    </div>
                  )}
                </div>
                <div className="p-4 flex-1 flex flex-col">
                  <p className="text-[11.5px] font-bold text-[#036635] flex items-center gap-1.5 mb-1">
                    {item.mediaType === 'video' ? (
                      <Video className="w-3.5 h-3.5" />
                    ) : (
                      <ImageIcon className="w-3.5 h-3.5" />
                    )}
                    <span>{isEn ? item.categoryEn : item.categoryBn}</span>
                  </p>
                  <h3 className="text-[15.5px] font-bold text-[#102319] leading-snug group-hover:text-[#036635] transition-colors">
                    {isEn ? item.titleEn : item.titleBn}
                  </h3>
                  <p className="text-[13px] text-slate-600 mt-1.5 line-clamp-2 leading-relaxed">
                    {isEn ? item.captionEn : item.captionBn}
                  </p>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
        )}
      </div>
    </section>
  );
};

interface JoinUsSectionProps {
  lang: Language;
}

export const JoinUsSection: React.FC<JoinUsSectionProps> = ({ lang }) => {
  const isEn = lang === 'en';
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [country, setCountry] = useState('Bangladesh');
  const [roleType, setRoleType] = useState<JoinRole>('male-teacher');
  const [qualification, setQualification] = useState('');
  const [experience, setExperience] = useState('');
  const [preferredHours, setPreferredHours] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!fullName.trim() || !EMAIL_REGEX.test(email.trim()) || phone.trim().length < 5) {
      setError(
        isEn
          ? 'Please enter valid name, email, and phone number.'
          : 'অনুগ্রহ করে সঠিক নাম, ইমেইল এবং ফোন নম্বর দিন।'
      );
      return;
    }
    if (!qualification.trim() || !experience.trim() || !preferredHours.trim()) {
      setError(
        isEn
          ? 'Please fill in qualification, experience, and preferred hours.'
          : 'শিক্ষাগত যোগ্যতা, অভিজ্ঞতা ও সুবিধাজনক সময় পূরণ করুন।'
      );
      return;
    }

    setSubmitting(true);
    try {
      await addDoc(collection(db, 'joinApplications'), {
        fullName: fullName.trim().slice(0, FIELD_LIMITS.displayName),
        email: email.trim().toLowerCase().slice(0, FIELD_LIMITS.email),
        phone: phone.trim().slice(0, FIELD_LIMITS.phone),
        country: (country.trim() || 'Bangladesh').slice(0, FIELD_LIMITS.country),
        roleType,
        qualification: qualification.trim().slice(0, 200),
        experience: experience.trim().slice(0, 160),
        preferredHours: preferredHours.trim().slice(0, 120),
        message: message.trim().slice(0, 800),
        status: 'pending',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      setSubmitted(true);
      setFullName('');
      setEmail('');
      setPhone('');
      setQualification('');
      setExperience('');
      setPreferredHours('');
      setMessage('');
    } catch (err) {
      console.error('Join application error:', err);
      setError(
        isEn
          ? 'Could not submit your application right now. Please try again.'
          : 'আবেদন জমা দেওয়া যায়নি। অনুগ্রহ করে পুনরায় চেষ্টা করুন।'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="join-us"
      className="scroll-mt-14 w-full bg-white py-12 sm:py-16 lg:py-20 border-t border-emerald-900/10"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          <Reveal variant="left" className="lg:col-span-5 space-y-5">
            <p className="text-[13.5px] font-bold text-[#a80c24]">
              {isEn ? 'Careers & Partnerships' : 'আমাদের সঙ্গে যুক্ত হোন'}
            </p>
            <h2 className="text-[28px] sm:text-[34px] font-bold text-[#102319] leading-tight [text-wrap:balance]">
              {isEn
                ? 'Join our global team of Hafiz, Muallimah & volunteers'
                : 'অভিজ্ঞ উস্তায, মুয়াল্লিমা ও দ্বীনি সহযোগী হিসেবে যুক্ত হোন'}
            </h2>
            <p className="text-[15px] text-slate-600 leading-[1.7]">
              {isEn
                ? 'Passionate about teaching the Holy Quran with accuracy and care? Apply online to join as a male/female teacher, volunteer coordinator, or community partner.'
                : 'আপনি যদি সহিহ তাজবীদ ও যত্নের সাথে কুরআন শিক্ষা দিতে আগ্রহী হন, অথবা দাওয়াহ ও একাডেমিক সহযোগী হিসেবে কাজ করতে চান—তবে সরাসরি নিচের ফর্মে আবেদন করুন।'}
            </p>
            <div className="space-y-3 pt-2 text-[14px] text-[#1c3527]">
              <p className="flex items-center gap-2.5">
                <Users className="w-4 h-4 text-[#036635] shrink-0" />
                {isEn ? 'Dedicated online teaching from home' : 'ঘরে বসেই সুবিধাজনক সময়ে অনলাইন পাঠদান'}
              </p>
              <p className="flex items-center gap-2.5">
                <ShieldCheck className="w-4 h-4 text-[#036635] shrink-0" />
                {isEn ? 'Separate respectful environment for sisters' : 'বোনদের জন্য সম্মানজনক ও পর্দানশীন কর্মপরিবেশ'}
              </p>
            </div>
          </Reveal>

          <Reveal variant="right" delay={90} className="lg:col-span-7">
            <div className="bg-[#f8fbf8] rounded-2xl border border-emerald-900/12 border-t-[4px] border-t-[#036635] p-5 sm:p-8 shadow-xs">
              {submitted ? (
                <div className="py-10 text-center space-y-3">
                  <CheckCircle2 className="w-12 h-12 text-[#036635] mx-auto" />
                  <h3 className="text-[21px] font-bold text-[#102319]">
                    {isEn ? 'Application Submitted!' : 'জাযাকাল্লাহু খাইরান! আপনার আবেদন জমা হয়েছে'}
                  </h3>
                  <p className="text-[14.5px] text-slate-600 max-w-md mx-auto">
                    {isEn
                      ? 'Our academic panel will review your profile and reach out soon, InshaAllah.'
                      : 'আমাদের পরিচালনা পরিষদ আপনার তথ্য যাচাই করে শীঘ্রই যোগাযোগ করবে, ইনশাআল্লাহ।'}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="px-5 py-2 rounded-full border border-emerald-900/20 text-[13.5px] font-semibold cursor-pointer"
                  >
                    {isEn ? 'Submit Another' : 'নতুন আবেদন করুন'}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="join-full-name" className="block text-[13px] font-semibold text-slate-700 mb-1">
                        {isEn ? 'Full Name *' : 'পূর্ণ নাম *'}
                      </label>
                      <input
                        id="join-full-name"
                        type="text"
                        required
                        maxLength={FIELD_LIMITS.displayName}
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl bg-white border border-slate-200 focus:border-[#036635] focus:outline-none text-[14.5px]"
                      />
                    </div>
                    <div>
                      <label htmlFor="join-role" className="block text-[13px] font-semibold text-slate-700 mb-1">
                        {isEn ? 'Role Applying For *' : 'আবেদনের ক্ষেত্র *'}
                      </label>
                      <select
                        id="join-role"
                        value={roleType}
                        onChange={(e) => setRoleType(e.target.value as JoinRole)}
                        className="w-full px-4 py-2.5 rounded-xl bg-white border border-slate-200 focus:border-[#036635] focus:outline-none text-[14.5px]"
                      >
                        <option value="male-teacher">{isEn ? 'Hafiz / Alim Instructor' : 'উস্তায (হাফেজ / কারী / আলেম)'}</option>
                        <option value="female-teacher">{isEn ? 'Female Muallimah' : 'মুয়াল্লিমা শিক্ষিকা'}</option>
                        <option value="volunteer">{isEn ? 'Volunteer Coordinator' : 'স্বেচ্ছাসেবক / সমন্বয়ক'}</option>
                        <option value="affiliate">{isEn ? 'Partner / Affiliate' : 'প্রচার সহযোগী / পার্টনার'}</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
                    <div className="sm:col-span-2 md:col-span-1">
                      <label htmlFor="join-email" className="sr-only">
                        {isEn ? 'Email Address' : 'ইমেইল ঠিকানা'}
                      </label>
                      <input
                        id="join-email"
                        type="email"
                        required
                        maxLength={FIELD_LIMITS.email}
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder={isEn ? 'Email Address *' : 'ইমেইল ঠিকানা *'}
                        className="w-full px-4 py-2.5 rounded-xl bg-white border border-slate-200 focus:border-[#036635] focus:outline-none text-[14.5px]"
                      />
                    </div>
                    <div>
                      <label htmlFor="join-phone" className="sr-only">
                        {isEn ? 'WhatsApp / Phone' : 'হোয়াটসঅ্যাপ / ফোন'}
                      </label>
                      <input
                        id="join-phone"
                        type="tel"
                        required
                        maxLength={FIELD_LIMITS.phone}
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder={isEn ? 'WhatsApp / Phone *' : 'হোয়াটসঅ্যাপ / ফোন *'}
                        className="w-full px-4 py-2.5 rounded-xl bg-white border border-slate-200 focus:border-[#036635] focus:outline-none text-[14.5px] tabular-nums"
                      />
                    </div>
                    <div>
                      <label htmlFor="join-country" className="sr-only">
                        {isEn ? 'Country' : 'দেশ'}
                      </label>
                      <input
                        id="join-country"
                        type="text"
                        required
                        maxLength={FIELD_LIMITS.country}
                        value={country}
                        onChange={(e) => setCountry(e.target.value)}
                        placeholder={isEn ? 'Country *' : 'দেশ *'}
                        className="w-full px-4 py-2.5 rounded-xl bg-white border border-slate-200 focus:border-[#036635] focus:outline-none text-[14.5px]"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
                    <div>
                      <label htmlFor="join-qualification" className="sr-only">
                        {isEn ? 'Qualification (Hifz/Qari/Alim)' : 'যোগ্যতা (হাফেজ/দাওরা/কারী)'}
                      </label>
                      <input
                        id="join-qualification"
                        type="text"
                        required
                        maxLength={200}
                        value={qualification}
                        onChange={(e) => setQualification(e.target.value)}
                        placeholder={isEn ? 'Qualification (Hifz/Qari/Alim) *' : 'যোগ্যতা (হাফেজ/দাওরা/কারী) *'}
                        className="w-full px-4 py-2.5 rounded-xl bg-white border border-slate-200 focus:border-[#036635] focus:outline-none text-[14px]"
                      />
                    </div>
                    <div>
                      <label htmlFor="join-experience" className="sr-only">
                        {isEn ? 'Experience' : 'অভিজ্ঞতা'}
                      </label>
                      <input
                        id="join-experience"
                        type="text"
                        required
                        maxLength={160}
                        value={experience}
                        onChange={(e) => setExperience(e.target.value)}
                        placeholder={isEn ? 'Experience (e.g. 3+ yrs) *' : 'অভিজ্ঞতা (যেমন: ৩ বছর) *'}
                        className="w-full px-4 py-2.5 rounded-xl bg-white border border-slate-200 focus:border-[#036635] focus:outline-none text-[14px]"
                      />
                    </div>
                    <div className="sm:col-span-2 md:col-span-1">
                      <label htmlFor="join-hours" className="sr-only">
                        {isEn ? 'Available Hours' : 'সুবিধাজনক সময়'}
                      </label>
                      <input
                        id="join-hours"
                        type="text"
                        required
                        maxLength={120}
                        value={preferredHours}
                        onChange={(e) => setPreferredHours(e.target.value)}
                        placeholder={isEn ? 'Available Hours *' : 'সুবিধাজনক সময় *'}
                        className="w-full px-4 py-2.5 rounded-xl bg-white border border-slate-200 focus:border-[#036635] focus:outline-none text-[14px]"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="join-message" className="sr-only">
                      {isEn ? 'Teaching background or message' : 'অভিজ্ঞতা বা বার্তা'}
                    </label>
                    <textarea
                      id="join-message"
                      rows={3}
                      maxLength={800}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={
                        isEn
                          ? 'Briefly describe your teaching background or how you would like to contribute...'
                          : 'আপনার অভিজ্ঞতা বা যেভাবে যুক্ত হতে চান সংক্ষেপে লিখুন...'
                      }
                      className="w-full px-4 py-2.5 rounded-xl bg-white border border-slate-200 focus:border-[#036635] focus:outline-none text-[14.5px]"
                    />
                  </div>

                  {error && (
                    <p className="text-[13.5px] font-semibold text-[#a80c24]">{error}</p>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#a50c24] hover:bg-[#88091c] text-white font-bold text-[14.5px] transition-colors cursor-pointer disabled:opacity-60"
                  >
                    <HeartHandshake className="w-4 h-4" />
                    {submitting
                      ? isEn ? 'Submitting...' : 'জমা হচ্ছে...'
                      : isEn ? 'Submit Application' : 'আবেদন জমা দিন'}
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

/* ---------- Interactive Reader & Lightbox Modals ---------- */

export const ArticleReaderModal: React.FC<{
  article: Article;
  lang: Language;
  onClose: () => void;
}> = ({ article, lang, onClose }) => {
  const isEn = lang === 'en';
  return (
    <div
      className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="animate-modal-in bg-white rounded-2xl max-w-2xl w-full max-h-[92dvh] flex flex-col overflow-hidden border border-emerald-900/15 border-t-[4px] border-t-[#ebb834] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-slate-100 flex items-start justify-between gap-4 shrink-0">
          <div>
            <p className="text-[12px] font-bold text-[#a80c24]">
              {article.dateLabel} · {isEn ? article.readTimeEn : article.readTimeBn}
            </p>
            <h3 className="text-[20px] sm:text-[23px] font-bold text-[#102319] mt-1 leading-snug">
              {isEn ? article.titleEn : article.titleBn}
            </h3>
            <p className="text-[12.5px] text-slate-500 mt-1">
              {isEn ? article.authorEn : article.authorBn}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-slate-100 text-slate-600 cursor-pointer shrink-0"
            aria-label="Close article"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
          {article.arabicVerse && (
            <p
              className="font-arabic text-[24px] text-[#024523] bg-[#eef6f0] border border-[#036635]/15 rounded-xl px-4 py-4 text-center leading-relaxed"
              dir="rtl"
            >
              {article.arabicVerse}
            </p>
          )}
          {renderParagraphs(isEn ? article.bodyEn : article.bodyBn)}
        </div>

        <div className="px-6 py-3.5 border-t border-slate-100 flex justify-end shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="px-6 py-2 rounded-full bg-[#036635] hover:bg-[#024523] text-white font-bold text-[14px] cursor-pointer"
          >
            {isEn ? 'Close' : 'বন্ধ করুন'}
          </button>
        </div>
      </div>
    </div>
  );
};

export const GalleryLightboxModal: React.FC<{
  item: GalleryItem;
  lang: Language;
  onClose: () => void;
}> = ({ item, lang, onClose }) => {
  const isEn = lang === 'en';
  const hasSafeVideo = item.mediaType === 'video' && isSafeExternalHttps(item.videoUrl);
  return (
    <div
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="animate-modal-in bg-white rounded-2xl max-w-3xl w-full max-h-[92dvh] overflow-y-auto border border-emerald-900/20 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative bg-[#012211] max-h-[65vh] overflow-hidden flex items-center justify-center">
          {(() => {
            const imgData = getResponsiveGalleryImage(getSafeMediaUrl(item.imageUrl));
            return (
              <img
                src={imgData.src}
                srcSet={imgData.srcSet}
                sizes="(max-width: 768px) 100vw, 768px"
                width={1024}
                height={640}
                alt={isEn ? item.titleEn : item.titleBn}
                decoding="async"
                referrerPolicy="no-referrer"
                onError={(e) => {
                  const img = e.currentTarget;
                  if (!img.dataset.fallback) {
                    img.dataset.fallback = '1';
                    img.srcset = '';
                    img.src = '/assets/og-banner.jpg';
                  }
                }}
                className="w-full max-h-[65vh] object-contain"
              />
            );
          })()}
          <button
            type="button"
            onClick={onClose}
            className="absolute top-3 right-3 w-9 h-9 rounded-full bg-black/60 hover:bg-black/80 text-white flex items-center justify-center cursor-pointer"
            aria-label="Close preview"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-[12px] font-bold text-[#036635]">
              {isEn ? item.categoryEn : item.categoryBn}
            </p>
            <h3 className="text-[18px] font-bold text-[#102319] mt-0.5">
              {isEn ? item.titleEn : item.titleBn}
            </h3>
            <p className="text-[14px] text-slate-600 mt-1">
              {isEn ? item.captionEn : item.captionBn}
            </p>
          </div>
          {hasSafeVideo && (
            <a
              href={item.videoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#a50c24] hover:bg-[#88091c] text-white font-bold text-[13.5px] whitespace-nowrap shrink-0"
            >
              <ExternalLink className="w-4 h-4" />
              {isEn ? 'Watch Video' : 'ভিডিও দেখুন'}
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export const PolicyReaderModal: React.FC<{
  policies: PolicyDoc[];
  activeSlug: PolicySlug;
  onSelectSlug: (slug: PolicySlug) => void;
  lang: Language;
  onClose: () => void;
}> = ({ policies, activeSlug, onSelectSlug, lang, onClose }) => {
  const isEn = lang === 'en';
  const current = policies.find((p) => p.slug === activeSlug) || policies[0];
  if (!current) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="animate-modal-in bg-white rounded-2xl max-w-3xl w-full max-h-[92dvh] flex flex-col overflow-hidden border border-emerald-900/15 border-t-[4px] border-t-[#036635] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 sm:px-6 py-4 bg-[#f5f9f6] border-b border-emerald-900/10 flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <FileText className="w-5 h-5 text-[#036635] shrink-0" />
            <div className="min-w-0">
              <h3 className="text-[19px] sm:text-[21px] font-bold text-[#102319] truncate">
                {isEn ? current.titleEn : current.titleBn}
              </h3>
              <p className="text-[12px] text-slate-500">{current.updatedLabel}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-emerald-900/10 text-slate-700 cursor-pointer shrink-0"
            aria-label="Close policy"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Switcher tabs between all 5 official policies */}
        <div className="px-4 sm:px-6 py-2.5 border-b border-slate-100 flex items-center gap-1.5 overflow-x-auto no-scrollbar shrink-0 bg-white">
          {policies.map((p) => (
            <button
              key={p.slug}
              type="button"
              onClick={() => onSelectSlug(p.slug)}
              className={`px-3 py-1.5 rounded-lg text-[12.5px] font-semibold whitespace-nowrap cursor-pointer transition-colors ${
                p.slug === current.slug
                  ? 'bg-[#036635] text-white'
                  : 'text-slate-600 hover:bg-[#f2f7f3]'
              }`}
            >
              {isEn ? p.titleEn : p.titleBn}
            </button>
          ))}
        </div>

        <div className="flex-1 overflow-y-auto px-5 sm:px-7 py-5 space-y-4">
          {(isEn ? current.summaryEn : current.summaryBn) && (
            <p className="text-[14.5px] font-semibold text-[#024523] bg-[#eef6f0] rounded-xl p-4 border border-[#036635]/15">
              {isEn ? current.summaryEn : current.summaryBn}
            </p>
          )}
          {renderParagraphs(isEn ? current.bodyEn : current.bodyBn)}
        </div>

        <div className="px-6 py-3.5 border-t border-slate-100 flex justify-end shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="px-6 py-2 rounded-full bg-[#036635] hover:bg-[#024523] text-white font-bold text-[14px] cursor-pointer"
          >
            {isEn ? 'Close' : 'বন্ধ করুন'}
          </button>
        </div>
      </div>
    </div>
  );
};
