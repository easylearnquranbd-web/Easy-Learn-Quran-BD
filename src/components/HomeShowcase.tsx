import React from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bell,
  BookOpen,
  CalendarDays,
  Clock,
  GraduationCap,
} from 'lucide-react';
import type { Course, Language } from '../types';
import { Reveal } from './Reveal';

interface HomeShowcaseProps {
  lang: Language;
  courses: Course[];
  onOpenClasses: () => void;
  onOpenResults: () => void;
  onNavigate: (sectionId: string) => void;
  onSelectCourse: (courseId: string) => void;
}

export const HomeShowcase: React.FC<HomeShowcaseProps> = ({
  lang,
  courses,
  onOpenClasses,
  onOpenResults,
  onNavigate,
  onSelectCourse,
}) => {
  const isEn = lang === 'en';
  const isAr = lang === 'ar';

  const cornerCards = [
    {
      id: 'classes',
      title: isEn ? 'Classes & Videos' : isAr ? 'الدروس والفيديو' : 'ক্লাস ও ভিডিও',
      desc: isEn
        ? 'Lessons & recordings of enrolled courses'
        : isAr
        ? 'دروس ومقاطع الدورات المسجلة'
        : 'ভর্তি হওয়া কোর্সের পাঠ ও ভিডিও',
      icon: BookOpen,
      onClick: onOpenClasses,
    },
    {
      id: 'admission',
      title: isEn ? 'Admission Form' : isAr ? 'طلب التسجيل' : 'ভর্তি আবেদন',
      desc: isEn
        ? 'Apply online for any course batch'
        : isAr
        ? 'التسجيل الإلكتروني في الدورات'
        : 'অনলাইনে কোর্সে ভর্তির আবেদন',
      icon: GraduationCap,
      onClick: () => onNavigate('admission'),
    },
    {
      id: 'routine',
      title: isEn ? 'Notices & Routine' : isAr ? 'الإعلانات والجدول' : 'নোটিশ ও রুটিন',
      desc: isEn
        ? 'Announcements & class timetable'
        : isAr
        ? 'الإعلانات ومواعيد الحصص'
        : 'ঘোষণা ও ক্লাসের সময়সূচি',
      icon: CalendarDays,
      onClick: () => onNavigate('routine'),
    },
    {
      id: 'results',
      title: isEn ? 'Results & Progress' : isAr ? 'النتائج والتقدم' : 'ফলাফল',
      desc: isEn
        ? 'Exam results & daily progress'
        : isAr
        ? 'نتائج الاختبارات وتقدم الطالب'
        : 'পরীক্ষার ফলাফল ও অগ্রগতি',
      icon: Bell,
      onClick: onOpenResults,
    },
  ];

  // Exact 4 featured spotlight cards matching the screenshot
  const spotlightCourses = [
    {
      id: courses[0]?.id || 'course-noorani-qaida',
      level: isEn ? 'Beginner' : isAr ? 'مبتدئ' : 'প্রাথমিক',
      title: isEn ? 'Noorani Qaida' : isAr ? 'القاعدة النورانية' : 'নূরানী কায়দা',
      desc: isEn
        ? 'Beginner course starting from Arabic alphabet recognition to fluent pronunciation.'
        : isAr
        ? 'دورة تأسيسية تبدأ من التعرف على الحروف العربية والنطق الصحيح.'
        : 'আরবি হরফ চেনা থেকে শুরু করে শুদ্ধ উচ্চারণে পড়তে শেখার প্রাথমিক কোর্স।',
      duration: isEn ? 'Duration: 3 months' : isAr ? 'المدة: ٣ أشهر' : 'সময়কাল: ৩ মাস',
    },
    {
      id: courses[1]?.id || 'course-nazera-tajweed',
      level: isEn ? 'Intermediate' : isAr ? 'متوسط' : 'মাধ্যমিক',
      title: isEn ? 'Nazera Quran' : isAr ? 'تلاوة القرآن' : 'নাজেরা কুরআন',
      desc: isEn
        ? 'Guided course to read the entire Holy Quran fluently with confidence.'
        : isAr
        ? 'دورة لقراءة القرآن الكريم كاملاً بسلاسة وإتقان.'
        : 'দেখে দেখে সাবলীলভাবে সম্পূর্ণ কুরআন তিলাওয়াত শেখার কোর্স।',
      duration: isEn ? 'Duration: 6 months' : isAr ? 'المدة: ٦ أشهر' : 'সময়কাল: ৬ মাস',
    },
    {
      id: courses[1]?.id || 'course-nazera-tajweed',
      level: isEn ? 'Intermediate' : isAr ? 'متوسط' : 'মাধ্যমিক',
      title: isEn ? 'Tajweed Course' : isAr ? 'دورة التجويد' : 'তাজবীদ কোর্স',
      desc: isEn
        ? 'Learn accurate recitation according to Makharij and practical Tajweed rules.'
        : isAr
        ? 'تعلم التلاوة الصحيحة وفق المخارج وأحكام التجويد العملية.'
        : 'মাখরাজ ও তাজবীদের নিয়ম অনুযায়ী শুদ্ধ তিলাওয়াতের কোর্স।',
      duration: isEn ? 'Duration: 4 months' : isAr ? 'المدة: ٤ أشهر' : 'সময়কাল: ৪ মাস',
    },
    {
      id: courses[2]?.id || 'course-hifz-quran',
      level: isEn ? 'Advanced' : isAr ? 'متقدم' : 'উচ্চতর',
      title: isEn ? 'Hifz-ul-Quran' : isAr ? 'تحفيظ القرآن' : 'হিফজুল কুরআন',
      desc: isEn
        ? 'Memorize the Holy Quran under dedicated guidance of experienced Hafiz teachers.'
        : isAr
        ? 'برنامج حفظ القرآن الكريم بإشراف حفاظ ومعلمين متخصصين.'
        : 'অভিজ্ঞ হাফেজ শিক্ষকের তত্ত্বাবধানে কুরআন মুখস্থ করার কোর্স।',
      duration: isEn ? 'Duration: Ongoing' : isAr ? 'المدة: مستمر' : 'সময়কাল: চলমান',
    },
  ];

  const handleCardClick = (courseId: string) => {
    onSelectCourse(courseId);
    onNavigate('courses');
  };

  return (
    <section className="w-full relative overflow-hidden bg-gradient-to-b from-[#fbfaf2] via-[#f4f8f3] to-[#fbfaf2] py-10 sm:py-16 border-b border-emerald-900/12">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 islamic-lattice-light opacity-90"
      />
      <div className="relative max-w-[1280px] mx-auto px-3.5 sm:px-6 space-y-12 sm:space-y-14">
        {/* শিক্ষার্থী কর্নার (Student Corner) */}
        <Reveal>
          <div className="bg-white/95 backdrop-blur-[2px] rounded-2xl overflow-hidden border-x border-b border-emerald-900/12 shadow-[0_14px_36px_-16px_rgba(2,69,35,0.18)]">
            <div className="w-full h-[4px] bg-gradient-to-r from-[#024523] via-[#ebb834] to-[#024523]" aria-hidden="true" />
            <div className="px-4 sm:px-8 lg:px-10 py-7 sm:py-11">
              <div className="text-center max-w-2xl mx-auto mb-7 sm:mb-10">
                <h2 className="text-[24px] sm:text-[32px] lg:text-[34px] font-bold text-[#102319] leading-tight">
                  {isEn ? 'Student Corner' : isAr ? 'ركن الطالب' : 'শিক্ষার্থী কর্নার'}
                </h2>
                <div className="islamic-gold-bar w-28 sm:w-32 mx-auto mt-3 rounded-full" aria-hidden="true" />
                <p className="text-[14px] sm:text-[15.5px] text-slate-600 mt-3">
                  {isEn
                    ? 'Sign in to access your classes, admission status, notices, routine, and results in one place.'
                    : isAr
                    ? 'سجل الدخول لمتابعة دروسك وحالة التسجيل والإعلانات والجدول والنتائج في مكان واحد.'
                    : 'লগইন করে আপনার ক্লাস, ভর্তি আবেদন, নোটিশ, রুটিন ও ফলাফল এক জায়গায় দেখুন।'}
                </p>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
                {cornerCards.map((card, idx) => {
                  const Icon = card.icon;
                  return (
                    <Reveal key={card.id} delay={idx * 70}>
                      <button
                        type="button"
                        onClick={card.onClick}
                        className="card-islamic-hover w-full h-full group bg-gradient-to-b from-[#e8f5ec] to-[#dcefe2] hover:from-[#dcf0e2] hover:to-[#cce6d4] rounded-xl px-3 py-5 sm:px-5 sm:py-8 text-center cursor-pointer flex flex-col items-center justify-center border border-[#b9dcbf]/80"
                      >
                        <span className="w-11 h-11 sm:w-14 sm:h-14 rounded-full bg-gradient-to-br from-[#036b37] to-[#024523] text-[#f7da74] flex items-center justify-center mb-3 sm:mb-4 shadow-md ring-2 ring-[#ebb834]/35 transition-transform duration-300 group-hover:scale-110">
                          <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
                        </span>
                        <span className="text-[15.5px] sm:text-[18px] font-bold text-[#102319] group-hover:text-[#025b2e] transition-colors leading-snug">
                          {card.title}
                        </span>
                        <span className="text-[12px] sm:text-[13.5px] text-[#2c4a3a] mt-1 sm:mt-1.5 leading-snug">
                          {card.desc}
                        </span>
                      </button>
                    </Reveal>
                  );
                })}
              </div>
            </div>
          </div>
        </Reveal>

        {/* আমাদের কোর্সমূহ (Our Courses 4-card golden top accent row) */}
        <div>
          <Reveal>
            <div className="flex items-center justify-between gap-4 mb-6 pb-3 border-b-2 border-[#e6b325]/50">
              <div className="flex items-center gap-2.5">
                <span className="inline-block w-1.5 h-7 rounded-full bg-gradient-to-b from-[#036635] to-[#ebb834]" />
                <h2 className="text-[26px] sm:text-[30px] font-bold text-[#102319] leading-tight">
                  {isEn ? 'Our Courses' : isAr ? 'دوراتنا' : 'আমাদের কোর্সমূহ'}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('courses')}
                className="group inline-flex items-center gap-1.5 text-[14.5px] font-bold text-[#025b2e] hover:text-[#a30c18] transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>{isEn ? 'All Courses' : isAr ? 'جميع الدورات' : 'সব কোর্স'}</span>
                {isAr ? (
                  <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
                ) : (
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                )}
              </button>
            </div>
          </Reveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {spotlightCourses.map((item, idx) => (
              <Reveal key={`${item.title}-${idx}`} delay={idx * 75}>
                <button
                  type="button"
                  onClick={() => handleCardClick(item.id)}
                  className="card-islamic-hover w-full h-full text-left bg-white/95 rounded-2xl border-t-[4px] border-t-[#e6b325] border-x border-b border-emerald-900/10 shadow-[0_8px_24px_-12px_rgba(16,35,25,0.12)] p-6 flex flex-col justify-between cursor-pointer group"
                >
                  <div>
                    <span className="inline-flex items-center px-3 py-0.5 rounded-full bg-gradient-to-r from-[#e3f3e8] to-[#eef8f0] border border-[#036635]/15 text-[#046032] text-[12px] font-bold">
                      {item.level}
                    </span>
                    <h3 className="text-[21px] font-bold text-[#102319] group-hover:text-[#036635] transition-colors mt-3.5 leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-[14px] text-slate-600 leading-[1.6] mt-2">
                      {item.desc}
                    </p>
                  </div>

                  <div className="mt-6 pt-3 border-t border-emerald-900/8 flex items-center gap-1.5 text-[13.5px] font-semibold text-[#1e382b]">
                    <Clock className="w-4 h-4 text-[#036635] shrink-0" />
                    <span>{item.duration}</span>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
