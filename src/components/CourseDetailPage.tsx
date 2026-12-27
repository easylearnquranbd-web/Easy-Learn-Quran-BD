import React, { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CalendarCheck,
  CheckCircle2,
  ChevronDown,
  Clock,
  GraduationCap,
  MessageCircle,
  Users,
} from 'lucide-react';
import { COURSE_DETAILS, getCourseDetailBySlug, type CourseDetailContent } from '../data/courseDetails';
import { ACADEMY_WHATSAPP_RAW } from '../seo/routes';
import type { Language, SiteSettings } from '../types';
import { PageBanner } from './PageBanner';
import { Reveal } from './Reveal';

interface CourseDetailPageProps {
  slug: string;
  lang: Language;
  siteSettings?: SiteSettings;
  onNavigatePath: (path: string) => void;
  onSelectCourseForAdmission: (courseId: string) => void;
}

export const CourseDetailPage: React.FC<CourseDetailPageProps> = ({
  slug,
  lang,
  siteSettings,
  onNavigatePath,
  onSelectCourseForAdmission,
}) => {
  const isEn = lang === 'en';
  const [openFaq, setOpenFaq] = useState<number>(0);
  const course = getCourseDetailBySlug(slug);
  const whatsappNumber = (siteSettings?.whatsappNumber || ACADEMY_WHATSAPP_RAW).replace(/[^0-9]/g, '');

  if (!course) {
    return null;
  }

  const title = isEn ? course.titleEn : course.titleBn;
  const relatedCourses = course.relatedSlugs
    .map((s) => COURSE_DETAILS.find((c) => c.slug === s))
    .filter((c): c is CourseDetailContent => Boolean(c));

  const handleEnroll = () => {
    onSelectCourseForAdmission(course.firestoreCourseId);
    onNavigatePath('/admission/');
  };

  return (
    <div className="w-full">
      <PageBanner
        lang={lang}
        kicker={isEn ? course.levelEn : course.levelBn}
        title={title}
        arabicTitle={course.titleAr}
        subtitle={isEn ? course.introEn : course.introBn}
        breadcrumbs={[
          { label: isEn ? 'Courses' : 'কোর্সসমূহ', href: '/courses/' },
          { label: title },
        ]}
        onNavigatePath={onNavigatePath}
        showCtas
        whatsappNumber={whatsappNumber}
      />

      {/* Key Overview Meta Strip */}
      <section className="w-full bg-[#EAF3EE]/60 border-b border-emerald-900/10 py-6">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white rounded-xl border border-emerald-900/10 p-4 flex items-center gap-3.5 shadow-xs">
            <span className="w-10 h-10 rounded-full bg-[#EAF3EE] text-[#064E3B] flex items-center justify-center shrink-0">
              <Clock className="w-5 h-5" />
            </span>
            <div>
              <p className="text-[12px] font-semibold text-slate-500">
                {isEn ? 'Estimated Duration' : 'সম্ভাব্য সময়কাল'}
              </p>
              <p className="text-[14.5px] font-bold text-[#25352E]">
                {isEn ? course.durationEn : course.durationBn}
              </p>
            </div>
          </div>
          <div className="bg-white rounded-xl border border-emerald-900/10 p-4 flex items-center gap-3.5 shadow-xs">
            <span className="w-10 h-10 rounded-full bg-[#EAF3EE] text-[#064E3B] flex items-center justify-center shrink-0">
              <Users className="w-5 h-5" />
            </span>
            <div>
              <p className="text-[12px] font-semibold text-slate-500">
                {isEn ? 'Age Group' : 'উপযুক্ত বয়সসীমা'}
              </p>
              <p className="text-[14.5px] font-bold text-[#25352E]">
                {isEn ? course.ageGroupEn : course.ageGroupBn}
              </p>
            </div>
          </div>
          <div className="bg-white rounded-xl border border-emerald-900/10 p-4 flex items-center gap-3.5 shadow-xs">
            <span className="w-10 h-10 rounded-full bg-[#EAF3EE] text-[#064E3B] flex items-center justify-center shrink-0">
              <BookOpen className="w-5 h-5" />
            </span>
            <div>
              <p className="text-[12px] font-semibold text-slate-500">
                {isEn ? 'Class Format' : 'ক্লাসের ধরন'}
              </p>
              <p className="text-[14.5px] font-bold text-[#25352E]">
                {isEn ? course.classFormatEn : course.classFormatBn}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="w-full py-12 sm:py-16 bg-white">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-8 space-y-10">
            {course.imageUrl && (
              <Reveal>
                <figure className="overflow-hidden rounded-2xl border border-emerald-900/12 bg-[#F8FAF7] shadow-xs">
                  <img
                    src={course.imageUrl}
                    srcSet={course.imageSrcSet}
                    sizes="(max-width: 1024px) 100vw, 800px"
                    alt={isEn ? course.imageAltEn || title : course.imageAltBn || title}
                    width={960}
                    height={540}
                    loading="eager"
                    decoding="async"
                    className="w-full h-56 sm:h-72 object-cover"
                  />
                </figure>
              </Reveal>
            )}
            <Reveal>
              <div className="space-y-4">
                <h2 className="text-[24px] sm:text-[28px] font-bold text-[#25352E]">
                  {isEn ? 'Who Should Enroll' : 'এই কোর্সটি কাদের জন্য'}
                </h2>
                <ul className="space-y-2.5 text-[15px] text-slate-700 leading-relaxed">
                  {(isEn ? course.whoShouldEnrollEn : course.whoShouldEnrollBn).map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-5 h-5 text-[#064E3B] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal>
              <div className="bg-[#F8FAF7] border border-emerald-900/12 border-t-[3px] border-t-[#064E3B] rounded-2xl p-6 sm:p-7 space-y-4">
                <h2 className="text-[22px] sm:text-[26px] font-bold text-[#25352E]">
                  {isEn ? 'Learning Objectives' : 'কোর্সের মূল লক্ষ্য'}
                </h2>
                <ul className="space-y-2.5 text-[15px] text-slate-700 leading-relaxed">
                  {(isEn ? course.objectivesEn : course.objectivesBn).map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-5 h-5 text-[#064E3B] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal>
              <div className="space-y-4">
                <h2 className="text-[24px] sm:text-[28px] font-bold text-[#25352E]">
                  {isEn ? 'What You Will Learn' : 'যা কিছু শেখানো হবে'}
                </h2>
                <div className="grid sm:grid-cols-2 gap-3.5">
                  {(isEn ? course.whatYouLearnEn : course.whatYouLearnBn).map((topic, idx) => (
                    <div
                      key={topic}
                      className="rounded-xl border border-emerald-900/12 bg-white p-4 flex items-start gap-3 shadow-xs"
                    >
                      <span className="w-7 h-7 rounded-full bg-[#EAF3EE] text-[#064E3B] font-bold text-[12.5px] flex items-center justify-center shrink-0 tabular-nums">
                        {idx + 1}
                      </span>
                      <p className="text-[14.5px] text-[#25352E] leading-snug">{topic}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal>
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="rounded-2xl border border-emerald-900/12 bg-[#F8FAF7] p-6 space-y-3">
                  <h2 className="text-[20px] font-bold text-[#25352E]">
                    {isEn ? 'Expected Outcomes' : 'সম্ভাব্য ফলাফল'}
                  </h2>
                  <ul className="space-y-2 text-[14.5px] text-slate-700">
                    {(isEn ? course.outcomesEn : course.outcomesBn).map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#064E3B] shrink-0 mt-1" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl border border-emerald-900/12 bg-[#F8FAF7] p-6 space-y-3">
                  <h2 className="text-[20px] font-bold text-[#25352E]">
                    {isEn ? 'Our Teaching Approach' : 'আমাদের পাঠদান পদ্ধতি'}
                  </h2>
                  <p className="text-[14.5px] text-slate-700 leading-[1.7]">
                    {isEn ? course.approachEn : course.approachBn}
                  </p>
                </div>
              </div>
            </Reveal>

            {/* Related FAQs */}
            {course.faqs.length > 0 && (
              <Reveal>
                <div className="space-y-4">
                  <h2 className="text-[22px] sm:text-[26px] font-bold text-[#25352E]">
                    {isEn ? 'Frequently Asked Questions' : 'কোর্স সংক্রান্ত সাধারণ প্রশ্ন'}
                  </h2>
                  <div className="space-y-3">
                    {course.faqs.map((faq, idx) => {
                      const isOpen = openFaq === idx;
                      return (
                        <div
                          key={faq.qEn}
                          className={`rounded-xl border overflow-hidden bg-white transition-all duration-200 ${
                            isOpen ? 'border-[#064E3B]/35 shadow-sm' : 'border-emerald-900/12 hover:border-[#064E3B]/25'
                          }`}
                        >
                          <button
                            type="button"
                            onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                            className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 font-bold text-[15px] text-[#25352E] hover:bg-[#EAF3EE]/60 cursor-pointer transition-colors"
                            aria-expanded={isOpen}
                          >
                            <span>{isEn ? faq.qEn : faq.qBn}</span>
                            <ChevronDown
                              className={`w-4 h-4 text-[#064E3B] shrink-0 transition-transform duration-300 ${
                                isOpen ? 'rotate-180 text-[#a80c24]' : ''
                              }`}
                            />
                          </button>
                          <div className="accordion-content" data-open={isOpen ? 'true' : 'false'}>
                            <div className="accordion-inner">
                              <div className="px-5 pb-4 pt-2 text-[14.5px] text-slate-600 leading-[1.7] border-t border-emerald-900/8 bg-[#F8FAF7]">
                                {isEn ? faq.aEn : faq.aBn}
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </Reveal>
            )}
          </div>

          {/* Sticky Right Enrollment Card */}
          <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-20">
            <div className="rounded-2xl islamic-emerald-royal text-white p-6 sm:p-7 border border-[#D4AF37]/40 shadow-lg space-y-5">
              <div className="space-y-1.5">
                <p className="text-[12.5px] font-bold text-[#E9D8A6]">
                  {isEn ? 'Start With Confidence' : 'সহজেই শুরু করুন'}
                </p>
                <h3 className="text-[22px] font-bold leading-snug">
                  {isEn ? 'Try a Free 1-to-1 Class First' : 'ভর্তির আগে ফ্রি ১-টু-১ ক্লাস করে দেখুন'}
                </h3>
                <p className="text-[13.5px] text-white/85 leading-relaxed">
                  {isEn
                    ? 'Flexible scheduling for UK, USA, Canada, Europe, Middle East & Bangladesh. Monthly hadiya is confirmed openly by discussion.'
                    : 'বাংলাদেশসহ UK, USA, Canada, Europe ও মধ্যপ্রাচ্যের সময় অনুযায়ী ফ্লেক্সিবল রুটিন। মাসিক হাদিয়া আলোচনা সাপেক্ষে।'}
                </p>
              </div>

              <div className="space-y-2.5">
                <a
                  href="/free-trial/"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigatePath('/free-trial/');
                  }}
                  className="btn-gold-shimmer w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#E9D8A6] text-[#0B3D2E] font-bold text-[14.5px]"
                >
                  <CalendarCheck className="w-4 h-4" />
                  <span>{isEn ? 'Book 3 Days Free Trial Class' : '৩ দিনের ফ্রি ট্রায়াল ক্লাস বুক করুন'}</span>
                </a>
                <button
                  type="button"
                  onClick={handleEnroll}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-white/10 hover:bg-white/20 border border-white/30 text-white font-bold text-[14px] cursor-pointer transition-colors"
                >
                  <GraduationCap className="w-4 h-4" />
                  <span>{isEn ? 'Proceed to Admission' : 'ভর্তি আবেদনে যান'}</span>
                </button>
                <a
                  href={`https://wa.me/${whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#1b8f4c] hover:bg-[#14743d] text-white font-semibold text-[13.5px] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{isEn ? 'Ask on WhatsApp' : 'WhatsApp-এ জিজ্ঞাসা করুন'}</span>
                </a>
              </div>
            </div>

            <div className="rounded-2xl border border-emerald-900/12 bg-[#F8FAF7] p-5 space-y-3">
              <h3 className="text-[15px] font-bold text-[#25352E]">
                {isEn ? 'Explore Related Courses' : 'সম্পর্কিত অন্যান্য কোর্স'}
              </h3>
              <ul className="space-y-2">
                {relatedCourses.map((rel) => (
                  <li key={rel.slug}>
                    <a
                      href={`/courses/${rel.slug}/`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigatePath(`/courses/${rel.slug}/`);
                      }}
                      className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-white border border-emerald-900/10 hover:border-[#064E3B] text-[13.5px] font-semibold text-[#25352E] hover:text-[#064E3B] transition-colors"
                    >
                      <span>{isEn ? rel.titleEn : rel.titleBn}</span>
                      <ArrowRight className="w-4 h-4 shrink-0" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
};
