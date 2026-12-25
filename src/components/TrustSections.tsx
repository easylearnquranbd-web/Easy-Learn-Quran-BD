import React, { useState } from 'react';
import {
  ArrowRight,
  Award,
  CalendarCheck,
  ChevronDown,
  Globe,
  GraduationCap,
  Quote,
  ShieldCheck,
  Star,
  UserCheck,
  Video,
} from 'lucide-react';
import type { FaqItem, Language, SiteSettings, Teacher, Testimonial } from '../types';
import { STARTER_FAQS, STARTER_TEACHERS, STARTER_TESTIMONIALS } from '../data/starterContent';
import { Reveal } from './Reveal';

function deriveFounderInitials(name: string, isEn: boolean): string {
  const clean = name.trim();
  if (!clean) return isEn ? 'FD' : 'প';
  const words = clean.split(/\s+/).filter(Boolean);
  const seg =
    typeof Intl !== 'undefined' && 'Segmenter' in Intl
      ? new Intl.Segmenter(isEn ? 'en' : 'bn', { granularity: 'grapheme' })
      : null;
  const firstGrapheme = (word: string) => {
    if (seg) {
      const iter = seg.segment(word)[Symbol.iterator]().next();
      return iter.value ? iter.value.segment : word.slice(0, 1);
    }
    return Array.from(word)[0] || '';
  };
  if (isEn) {
    return words
      .slice(0, 2)
      .map(firstGrapheme)
      .join('')
      .toUpperCase();
  }
  return firstGrapheme(words[0]);
}

interface TrustSectionsProps {
  lang: Language;
  teachers?: Teacher[];
  testimonials?: Testimonial[];
  faqs?: FaqItem[];
  siteSettings?: SiteSettings;
  onNavigate: (sectionId: string) => void;
}

export const TrustSections: React.FC<TrustSectionsProps> = ({
  lang,
  teachers: teachersProp,
  testimonials: testimonialsProp,
  faqs: faqsProp,
  siteSettings,
  onNavigate,
}) => {
  const isEn = lang === 'en';
  const isAr = lang === 'ar';
  const [openFaq, setOpenFaq] = useState<number>(0);

  const steps = [
    {
      num: '০১',
      numEn: '01',
      title: isEn ? 'Online Admission' : isAr ? 'التسجيل الإلكتروني' : 'অনলাইন ভর্তি আবেদন',
      desc: isEn
        ? 'Fill out the quick form choosing your preferred course, batch type, and timezone.'
        : isAr
        ? 'املأ استمارة التسجيل واختر الدورة والموعد المناسب.'
        : 'কোর্স, ব্যাচ ও সুবিধাজনক সময় নির্বাচন করে সহজেই অনলাইন ফর্ম পূরণ করুন।',
      icon: GraduationCap,
    },
    {
      num: '০২',
      numEn: '02',
      title: isEn ? 'Level Assessment & 1-to-1 Match' : isAr ? 'تحديد المستوى وتعيين المعلم' : 'স্তর নির্ধারণ ও ১-টু-১ শিক্ষক',
      desc: isEn
        ? 'Our academy evaluates recitation level and assigns a dedicated teacher at your preferred time.'
        : isAr
        ? 'يتم تقييم مستوى الطالب وتعيين معلم مخصص في الوقت المناسب.'
        : 'সংক্ষিপ্ত মূল্যায়নের মাধ্যমে আলোচনা সাপেক্ষে সময় ও উপযুক্ত ১-টু-১ শিক্ষক নির্ধারণ করা হয়।',
      icon: UserCheck,
    },
    {
      num: '০৩',
      numEn: '03',
      title: isEn ? 'Regular Live Classes' : isAr ? 'الدروس المباشرة' : 'নিয়মিত লাইভ ক্লাস',
      desc: isEn
        ? 'Attend interactive live lessons with Makharij practice, daily Sabaq, and revision.'
        : isAr
        ? 'حضور الحصص المباشرة مع تصحيح المخارج والمراجعة اليومية.'
        : 'উস্তায ও মুয়াল্লিমার সরাসরি তত্ত্বাবধানে তাজবীদ, মশক ও সবক অনুশীলন।',
      icon: Video,
    },
    {
      num: '০৪',
      numEn: '04',
      title: isEn ? 'Progress & Certificate' : isAr ? 'المتابعة والشهادة' : 'প্রোগ্রেস রিপোর্ট ও সনদ',
      desc: isEn
        ? 'Track Tajweed scores and attendance online and receive an academy certificate.'
        : isAr
        ? 'متابعة التقدم والدرجات والحصول على شهادة إتمام.'
        : 'ড্যাশবোর্ডে নিয়মিত মূল্যায়ন ও কোর্স শেষে একাডেমি সনদ প্রদান।',
      icon: Award,
    },
  ];

  const founderNameBn = (siteSettings?.founderNameBn || '').trim();
  const founderNameEn = (siteSettings?.founderNameEn || '').trim();
  const founderName = isEn ? founderNameEn || founderNameBn : founderNameBn || founderNameEn;
  const founderTitle = isEn
    ? (siteSettings?.founderTitleEn || '').trim() || 'Founder & Director'
    : isAr
    ? 'المؤسس والمدير'
    : (siteSettings?.founderTitleBn || '').trim() || 'প্রতিষ্ঠাতা ও পরিচালক';
  const founderInitials = isEn
    ? (siteSettings?.founderInitialsEn || '').trim() || deriveFounderInitials(founderName, true)
    : (siteSettings?.founderInitialsBn || '').trim() || deriveFounderInitials(founderName, false);

  const teachersSource = teachersProp && teachersProp.length > 0 ? teachersProp : STARTER_TEACHERS;
  const teachers = teachersSource.map((item) => ({
    initials: isEn ? item.initialsEn : item.initialsBn,
    name: isEn ? item.nameEn : item.nameBn,
    role: isEn ? item.roleEn : item.roleBn,
    meta: isEn ? item.metaEn || item.metaBn || '' : item.metaBn || '',
    specialty: isEn ? item.specialtyEn || item.specialtyBn || '' : item.specialtyBn || '',
  }));

  const testimonialsSource =
    testimonialsProp && testimonialsProp.length > 0 ? testimonialsProp : STARTER_TESTIMONIALS;
  const testimonials = testimonialsSource.map((item, idx) => {
    const author = isEn ? item.authorEn : item.authorBn;
    return {
      id: item.id || `testimonial-${idx}`,
      quote: isEn ? item.quoteEn : item.quoteBn,
      author,
      initials: deriveFounderInitials(author, isEn),
      role: isEn ? item.roleEn : item.roleBn,
    };
  });

  const faqsSource = faqsProp && faqsProp.length > 0 ? faqsProp : STARTER_FAQS;
  const faqs = faqsSource.map((item) => ({
    q: isEn ? item.questionEn : item.questionBn,
    a: isEn ? item.answerEn : item.answerBn,
  }));

  return (
    <>
      {/* How It Works — 4-Step Learning Process */}
      <section id="how-it-works" className="scroll-mt-14 w-full relative overflow-hidden islamic-surface-sage py-12 sm:py-16 lg:py-20 border-b border-emerald-900/10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 islamic-lattice-light opacity-90"
        />
        <div className="relative max-w-[1280px] mx-auto px-4 sm:px-6">
          <Reveal>
            <div className="text-center max-w-2xl mx-auto mb-9 sm:mb-12">
              <p className="text-[13px] sm:text-[13.5px] font-bold text-[#a30c18] mb-1.5">
                {isEn ? 'How It Works' : isAr ? 'كيف نبدأ' : 'শিক্ষা কার্যক্রম পদ্ধতি'}
              </p>
              <h2 className="text-[24px] sm:text-[32px] lg:text-[34px] font-bold text-[#102319] leading-tight">
                {isEn
                  ? 'Four simple steps to start learning Quran'
                  : isAr
                  ? 'أربع خطوات بسيطة لبدء تعلم القرآن'
                  : 'ঘরে বসে কুরআন শেখা শুরু করুন ৪টি সহজ ধাপে'}
              </h2>
              <div className="islamic-gold-bar w-32 mx-auto mt-3.5 rounded-full" aria-hidden="true" />
            </div>
          </Reveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {steps.map((step, idx) => {
              const Icon = step.icon;
              return (
                <Reveal key={step.numEn} delay={idx * 75} variant="scale">
                  <div className="card-islamic-hover group h-full bg-white/95 rounded-2xl border-t-[4px] border-t-[#ebb834] border-x border-b border-emerald-900/10 p-6 flex flex-col justify-between relative shadow-xs">
                    <div>
                      <div className="flex items-center justify-between mb-5">
                        <span className="w-11 h-11 rounded-full bg-gradient-to-br from-[#e2f2e7] to-[#cfe8d7] text-[#025b2e] border border-[#036635]/15 flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                          <Icon className="w-5 h-5" />
                        </span>
                        <span className="text-[26px] font-bold text-[#dfa51f] tabular-nums leading-none">
                          {isEn ? step.numEn : step.num}
                        </span>
                      </div>
                      <h3 className="text-[18.5px] font-bold text-[#102319] group-hover:text-[#025b2e] transition-colors leading-snug">
                        {step.title}
                      </h3>
                      <p className="text-[14px] text-slate-600 leading-relaxed mt-2">
                        {step.desc}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Experienced Teachers Panel */}
      <section id="teachers" className="scroll-mt-14 w-full bg-gradient-to-b from-white via-[#fafcf9] to-white py-12 sm:py-16 lg:py-20">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 sm:mb-10">
              <div>
                <p className="text-[13px] sm:text-[13.5px] font-bold text-[#a30c18] mb-1.5">
                  {isEn ? 'Faculty Panel' : isAr ? 'الهيئة التدريسية' : 'অভিজ্ঞ শিক্ষক ও শিক্ষিকা প্যানেল'}
                </p>
                <h2 className="text-[24px] sm:text-[32px] lg:text-[34px] font-bold text-[#102319] leading-tight">
                  {isEn
                    ? 'Learn from dedicated Hafiz, Qari & Muallimah teachers'
                    : isAr
                    ? 'تعلم على أيدي معلمين ومعلمات متخصصين'
                    : 'যোগ্য হাফেজ, কারী ও মুয়াল্লিমাদের তত্ত্বাবধানে শিক্ষা'}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('admission')}
                className="inline-flex items-center gap-1.5 text-[14px] font-bold text-[#025b2e] hover:text-[#a30c18] transition-colors cursor-pointer whitespace-nowrap self-start md:self-auto"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>{isEn ? 'Apply to Match Your Teacher' : 'ব্যাচ নির্ধারণের জন্য আবেদন করুন'}</span>
              </button>
            </div>
          </Reveal>

          {founderName && (
            <Reveal className="mb-7 sm:mb-9" variant="scale">
              <article className="relative overflow-hidden rounded-2xl islamic-emerald-royal text-white border border-[#e5b83b]/45 shadow-lg hover:border-[#f5cb4f]/75 transition-colors duration-300">
                <div className="w-full h-[3px] islamic-gold-stripe" aria-hidden="true" />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 islamic-lattice-dark opacity-70"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-16 -top-16 w-64 h-64 rounded-full bg-[#ebb834]/12 blur-3xl"
                />
                <div className="relative px-6 py-7 sm:px-9 sm:py-8 flex flex-col sm:flex-row items-center sm:items-center gap-5 sm:gap-7 text-center sm:text-left">
                  {/* Dignified Gold Double-Ring Monogram Emblem */}
                  <div className="relative shrink-0">
                    <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-gradient-to-br from-[#f8da6d] via-[#ebb834] to-[#c99218] p-[3px] shadow-md">
                      <div className="w-full h-full rounded-full bg-gradient-to-br from-[#024f27] to-[#012814] flex items-center justify-center border border-[#ebb834]/35">
                        <span className="text-[28px] sm:text-[32px] font-bold text-[#f7d466] tracking-wide leading-none select-none">
                          {founderInitials}
                        </span>
                      </div>
                    </div>
                    <span
                      aria-hidden="true"
                      className="absolute -bottom-1.5 -right-1.5 w-8 h-8 rounded-full bg-gradient-to-br from-[#f8da6d] to-[#d49d1e] text-[#012e17] border-2 border-[#013118] flex items-center justify-center shadow-sm"
                    >
                      <Award className="w-4 h-4" />
                    </span>
                  </div>

                  {/* Founder & Director Name and Title */}
                  <div className="min-w-0 flex-1 space-y-1.5">
                    <div className="space-y-1 max-w-2xl mx-auto sm:mx-0 pb-1">
                      <p className="text-[13.5px] sm:text-[14.5px] font-semibold text-[#f8df8c] leading-relaxed">
                        {isEn
                          ? '“Our sincere mission is to bring the authentic light of the Holy Quran to every home.”'
                          : isAr
                          ? '«غايتنا الصادقة إيصال نور القرآن الكريم الصحيح إلى كل بيت.»'
                          : '“পবিত্র কুরআনের সহিহ আলো ঘরে ঘরে পৌঁছে দেওয়াই আমাদের একাগ্র প্রচেষ্টা।”'}
                      </p>
                      <p className="text-[12.5px] sm:text-[13.5px] font-medium text-white/85 leading-relaxed">
                        {isEn
                          ? 'Guided by accurate Tajweed, caring mentorship, and timeless Islamic values worldwide.'
                          : isAr
                          ? 'بالتجويد المتقن والرعاية التربوية المخلصة لكل طالب في الداخل والخارج.'
                          : 'বিশুদ্ধ তাজবীদ, যত্নশীল পাঠদান ও দ্বীনি আদব গঠনে দেশ-বিদেশের প্রতিটি শিক্ষার্থীর পাশে।'}
                      </p>
                    </div>
                    <h3 className="text-[23px] sm:text-[28px] lg:text-[30px] font-bold text-white leading-tight tracking-tight text-balance">
                      {founderName}
                    </h3>
                    <div
                      aria-hidden="true"
                      className="islamic-gold-bar w-20 mx-auto sm:mx-0 my-2.5 rounded-full opacity-90"
                    />
                    <p className="text-[14.5px] sm:text-[15.5px] font-semibold text-[#f7d05c]">
                      {founderTitle}
                    </p>
                  </div>
                </div>
              </article>
            </Reveal>
          )}

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {teachers.map((teacher, idx) => (
              <Reveal key={teacher.name} delay={idx * 75}>
                <article className="card-islamic-hover group h-full bg-gradient-to-b from-[#f8fbf8] to-white rounded-2xl border-t-[4px] border-t-[#025b2e] border-x border-b border-emerald-900/12 p-6 text-center flex flex-col items-center shadow-xs">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#036635] to-[#02381c] text-[#f5cb4d] font-bold text-[22px] flex items-center justify-center border-2 border-[#ebb834]/75 ring-4 ring-[#ebb834]/15 mb-4 shadow-sm transition-transform duration-300 group-hover:scale-105">
                    {teacher.initials}
                  </div>
                  <h3 className="text-[17.5px] font-bold text-[#102319] group-hover:text-[#025b2e] transition-colors leading-snug">
                    {teacher.name}
                  </h3>
                  <p className="text-[13.5px] font-semibold text-[#036635] mt-1">
                    {teacher.role}
                  </p>
                  <p className="text-[12.5px] text-slate-500 mt-2 leading-relaxed">
                    {teacher.meta}
                  </p>
                  <div className="mt-4 pt-3 border-t border-emerald-900/10 w-full text-[13px] font-medium text-[#20382b]">
                    {teacher.specialty}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials (অভিভাবক ও শিক্ষার্থীদের মতামত) */}
      <section id="testimonials" className="scroll-mt-14 w-full relative overflow-hidden islamic-emerald-royal text-white">
        <div className="w-full h-[3px] islamic-gold-stripe" aria-hidden="true" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 islamic-lattice-dark opacity-75"
        />
        <div
          aria-hidden="true"
          className="islamic-ambient-glow pointer-events-none absolute -right-24 -top-20 w-72 h-72 rounded-full"
        />
        <div
          aria-hidden="true"
          className="islamic-ambient-glow pointer-events-none absolute -left-24 -bottom-24 w-64 h-64 rounded-full opacity-70"
        />
        <div className="relative max-w-[1280px] mx-auto px-4 sm:px-6 py-11 sm:py-14 lg:py-16">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 sm:gap-4 mb-7 sm:mb-9">
              <div>
                <p className="text-[13px] sm:text-[13.5px] font-bold text-[#f2be35] mb-1.5">
                  {isEn ? 'Student & Parent Voices' : isAr ? 'آراء الطلاب وأولياء الأمور' : 'শিক্ষার্থী ও অভিভাবকদের মতামত'}
                </p>
                <h2 className="text-[24px] sm:text-[30px] lg:text-[34px] font-bold leading-tight">
                  {isEn
                    ? 'Trusted by families in Bangladesh and abroad'
                    : isAr
                    ? 'ثقة العائلات داخل البلاد وخارجها'
                    : 'দেশ ও প্রবাসের অসংখ্য পরিবারের আস্থার ঠিকানা'}
                </h2>
              </div>
              <div className="inline-flex items-center gap-2 text-[13px] sm:text-[14px] text-[#f5df98] font-medium shrink-0">
                <Globe className="w-4 h-4 text-[#ebb834] shrink-0" />
                <span>
                  {isEn
                    ? 'Europe · UK · Middle East · Bangladesh'
                    : isAr
                    ? 'أوروبا · بريطانيا · الشرق الأوسط · بنغلاديش'
                    : 'ইউরোপ · যুক্তরাজ্য · মধ্যপ্রাচ্য · বাংলাদেশ'}
                </span>
              </div>
            </div>
          </Reveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {testimonials.map((t, idx) => {
              const spanOddOnTablet =
                testimonials.length % 2 === 1 && idx === testimonials.length - 1
                  ? 'sm:col-span-2 lg:col-span-1'
                  : '';
              return (
                <Reveal key={t.id} delay={idx * 80} className={spanOddOnTablet}>
                  <blockquote className="card-islamic-hover h-full bg-[#03542b]/75 backdrop-blur-[2px] border border-[#ebb834]/25 border-t-[3px] border-t-[#ebb834] rounded-2xl p-5 sm:p-6 flex flex-col justify-between shadow-md">
                    <div>
                      <div className="flex items-center justify-between gap-3 mb-3.5">
                        <Quote className="w-6 h-6 text-[#f5c842] opacity-90 shrink-0" aria-hidden="true" />
                        <div
                          className="inline-flex items-center gap-0.5 text-[#f5c842]"
                          aria-label={isEn ? '5 out of 5 stars' : '৫ এর মধ্যে ৫ স্টার'}
                        >
                          {[0, 1, 2, 3, 4].map((starIdx) => (
                            <Star key={starIdx} className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                          ))}
                        </div>
                      </div>
                      <p className="text-[14.5px] sm:text-[15px] text-white/95 leading-[1.72]">
                        “{t.quote}”
                      </p>
                    </div>
                    <footer className="mt-5 pt-4 border-t border-white/15 flex items-center gap-3">
                      <span
                        aria-hidden="true"
                        className="w-10 h-10 rounded-full bg-gradient-to-br from-[#024824] to-[#012814] border border-[#ebb834]/60 text-[#f5cb4d] font-bold text-[15px] flex items-center justify-center shrink-0 shadow-xs"
                      >
                        {t.initials}
                      </span>
                      <div className="min-w-0">
                        <p className="font-bold text-[#f2be35] text-[14.5px] leading-snug truncate">
                          {t.author}
                        </p>
                        <p className="text-[12.5px] text-white/80 mt-0.5 leading-snug">
                          {t.role}
                        </p>
                      </div>
                    </footer>
                  </blockquote>
                </Reveal>
              );
            })}
          </div>

          <Reveal delay={160}>
            <div className="mt-7 sm:mt-8 pt-5 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-[13.5px] sm:text-[14px] text-white/85 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#f5c842] shrink-0" aria-hidden="true" />
                <span>
                  {isEn
                    ? 'Private 1-to-1 live classes for children, brothers & sisters with regular parent updates.'
                    : isAr
                    ? 'دروس فردية مباشرة للأطفال والإخوة والأخوات مع متابعة مستمرة لأولياء الأمور.'
                    : 'শিশু, ভাই ও বোনদের জন্য সম্পূর্ণ পৃথক ১-টু-১ লাইভ ক্লাস ও নিয়মিত অভিভাবক মূল্যায়ন।'}
                </span>
              </p>
              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={() => onNavigate('free-trial')}
                  className="btn-gold-shimmer inline-flex items-center justify-center gap-1.5 px-4 sm:px-5 py-2 rounded-full bg-gradient-to-r from-[#ebb834] to-[#f4c94b] text-[#102319] font-bold text-[13px] sm:text-[13.5px] cursor-pointer whitespace-nowrap"
                >
                  <CalendarCheck className="w-4 h-4 shrink-0" />
                  <span>
                    {isEn ? 'Free Trial Class' : isAr ? 'حصة تجريبية مجانية' : 'ফ্রি ট্রায়াল ক্লাস'}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('admission')}
                  className="inline-flex items-center justify-center gap-1.5 px-4 sm:px-5 py-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/30 text-white font-semibold text-[13px] sm:text-[13.5px] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>
                    {isEn ? 'Apply Now' : isAr ? 'سجل الآن' : 'ভর্তি আবেদন'}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                </button>
              </div>
            </div>
          </Reveal>
        </div>
        <div className="w-full h-[3px] islamic-gold-stripe" aria-hidden="true" />
      </section>

      {/* FAQ Section (সাধারণ জিজ্ঞাসা) */}
      <section id="faq" className="scroll-mt-14 w-full relative overflow-hidden islamic-surface-pearl py-12 sm:py-16 lg:py-20 border-t border-emerald-900/10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 islamic-lattice-light opacity-85"
        />
        <div className="relative max-w-[900px] mx-auto px-4 sm:px-6">
          <Reveal>
            <div className="text-center mb-8 sm:mb-10">
              <p className="text-[13px] sm:text-[13.5px] font-bold text-[#a30c18] mb-1.5">
                {isEn ? 'Frequently Asked Questions' : isAr ? 'الأسئلة الشائعة' : 'সাধারণ জিজ্ঞাসা'}
              </p>
              <h2 className="text-[24px] sm:text-[30px] lg:text-[32px] font-bold text-[#102319] leading-tight">
                {isEn
                  ? 'Common questions about classes and admission'
                  : isAr
                  ? 'إجابات عن أهم الأسئلة حول الدراسة والتسجيل'
                  : 'ভর্তি ও ক্লাস সম্পর্কে প্রায়ই জিজ্ঞাসিত প্রশ্ন'}
              </h2>
              <div className="islamic-gold-bar w-32 mx-auto mt-3.5 rounded-full" aria-hidden="true" />
            </div>
          </Reveal>

          <div className="space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className={`bg-white/95 rounded-xl border transition-all duration-200 overflow-hidden ${
                    isOpen
                      ? 'border-emerald-900/20 border-l-[4px] border-l-[#036635] shadow-md'
                      : 'border-emerald-900/12 hover:border-[#036635]/40 shadow-xs'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full px-5 sm:px-6 py-4 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-[#f2f8f3] transition-colors"
                    aria-expanded={isOpen}
                  >
                    <span className="text-[15.5px] font-bold text-[#102319]">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#036635] shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-180 text-[#a80c24]' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="animate-accordion px-5 sm:px-6 pb-5 pt-2 text-[14.5px] text-slate-600 leading-[1.7] border-t border-emerald-900/8 bg-[#fafcf9]">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};
