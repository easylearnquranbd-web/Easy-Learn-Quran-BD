import React, { useState } from 'react';
import {
  addDoc,
  collection,
  serverTimestamp,
} from 'firebase/firestore';
import {
  ArrowRight,
  Bell,
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  Globe,
  GraduationCap,
  Mail,
  MapPin,
  Megaphone,
  MessageCircle,
  Phone,
  Radio,
  Send,
  ShieldCheck,
  Users,
  Video,
  X,
} from 'lucide-react';
import { db } from '../firebase';
import { TRANSLATIONS } from '../i18n';
import {
  ALL_DIASPORA_COUNTRIES,
  convertBstToZone,
  DIASPORA_REGIONS,
  getLiveTimeInZone,
  type DiasporaRegion,
} from '../data/starterContent';
import {
  EMAIL_REGEX,
  FIELD_LIMITS,
  type Course,
  type CourseCategory,
  type FaqItem,
  type Language,
  type LiveClass,
  type Notice,
  type SiteSettings,
  type Teacher,
  type Testimonial,
  type UserProfile,
} from '../types';
import { AcademyLogo } from './AcademyLogo';
import { TrustSections } from './TrustSections';
import { Reveal } from './Reveal';
import courseQuranDeskImg from '../assets/images/course_quran_desk_1798101342170.jpg';

interface AcademySectionsProps {
  lang: Language;
  courses: Course[];
  liveClasses: LiveClass[];
  notices: Notice[];
  teachers?: Teacher[];
  testimonials?: Testimonial[];
  faqs?: FaqItem[];
  siteSettings?: SiteSettings;
  user: UserProfile | null;
  selectedCourseForAdmission: string;
  onSelectCourseForAdmission: (courseId: string) => void;
  onOpenAuth: () => void;
  onJoinLiveClass: (liveClass: LiveClass) => void;
  onNoticeClick: (notice: Notice) => void;
  onOpenPortal: (tab?: 'student' | 'admin') => void;
  onNavigate: (id: string) => void;
}

export const AcademySections: React.FC<AcademySectionsProps> = ({
  lang,
  courses,
  liveClasses,
  notices,
  teachers,
  testimonials,
  faqs,
  siteSettings,
  user,
  selectedCourseForAdmission,
  onSelectCourseForAdmission,
  onOpenAuth,
  onJoinLiveClass,
  onNoticeClick,
  onOpenPortal,
  onNavigate,
}) => {
  const t = TRANSLATIONS[lang];
  const helplinePhone = siteSettings?.helplinePhone || '+8801518-494454';
  const helplineTel = helplinePhone.replace(/[^0-9+]/g, '');
  const whatsappNumber = (siteSettings?.whatsappNumber || '8801518494454').replace(/[^0-9]/g, '');
  const officialEmail = siteSettings?.officialEmail || 'easylearnquranbd@gmail.com';
  const rawFbUrl = (siteSettings?.facebookUrl || '').trim();
  const facebookUrl =
    rawFbUrl.startsWith('https://') && rawFbUrl !== 'https://www.facebook.com/'
      ? rawFbUrl
      : 'https://www.facebook.com/Easylearnquranbd';
  const rawIgUrl = (siteSettings?.instagramUrl || '').trim();
  const instagramUrl =
    rawIgUrl.startsWith('https://') && rawIgUrl !== 'https://www.instagram.com/'
      ? rawIgUrl
      : 'https://www.instagram.com/easylearnquranbd';
  const whatsappUrl = `https://wa.me/${whatsappNumber}`;
  const rawSupportHoursEn = (siteSettings?.supportHoursEn || '').trim();
  const rawSupportHoursBn = (siteSettings?.supportHoursBn || '').trim();
  const supportHours =
    lang === 'en'
      ? rawSupportHoursEn && rawSupportHoursEn !== 'Daily 8:00 AM – 11:00 PM (BST)'
        ? rawSupportHoursEn
        : 'Open 24/7 — Every Day of the Week'
      : rawSupportHoursBn && rawSupportHoursBn !== 'প্রতিদিন সকাল ৮:০০ – রাত ১১:০০ (BST)'
      ? rawSupportHoursBn
      : 'সপ্তাহে ৭ দিন, ২৪ ঘণ্টা সেবা খোলা';
  const operationsText =
    lang === 'en'
      ? siteSettings?.operationsEn || 'Operated 100% online worldwide from Dhaka, Bangladesh'
      : siteSettings?.operationsBn || 'ঢাকা, বাংলাদেশ থেকে বিশ্বব্যাপী সম্পূর্ণ অনলাইনে পরিচালিত';
  const aboutKicker =
    lang === 'en'
      ? siteSettings?.aboutKickerEn || t.about.kicker
      : siteSettings?.aboutKickerBn || t.about.kicker;
  const aboutTitle =
    lang === 'en'
      ? siteSettings?.aboutTitleEn || t.about.title
      : siteSettings?.aboutTitleBn || t.about.title;
  const aboutBody =
    lang === 'en'
      ? siteSettings?.aboutBodyEn || t.about.body
      : siteSettings?.aboutBodyBn || t.about.body;
  const footerNote =
    lang === 'en'
      ? siteSettings?.footerNoteEn || t.footer.note
      : siteSettings?.footerNoteBn || t.footer.note;
  const copyrightText =
    lang === 'en'
      ? siteSettings?.copyrightEn || t.footer.copyright
      : siteSettings?.copyrightBn || t.footer.copyright;

  // Course filter & modal
  const [courseFilter, setCourseFilter] = useState<'all' | CourseCategory>('all');
  const [detailCourse, setDetailCourse] = useState<Course | null>(null);
  const [noticeFilter, setNoticeFilter] = useState<'all' | 'urgent' | 'general' | 'exam'>('all');

  // Routine global diaspora region & country selector (Europe primary focus)
  const [regionId, setRegionId] = useState<DiasporaRegion['id']>('europe');
  const [countryId, setCountryId] = useState<string>('uk');
  const activeRegion =
    DIASPORA_REGIONS.find((r) => r.id === regionId) || DIASPORA_REGIONS[0];
  const activeCountry =
    ALL_DIASPORA_COUNTRIES.find((c) => c.id === countryId) || activeRegion.countries[0];
  const handleSelectRegion = (nextId: DiasporaRegion['id']) => {
    setRegionId(nextId);
    const nextRegion = DIASPORA_REGIONS.find((r) => r.id === nextId);
    if (nextRegion && nextRegion.countries.length > 0) {
      setCountryId(nextRegion.countries[0].id);
    }
  };

  // Admission form state
  const [studentName, setStudentName] = useState(user?.displayName || '');
  const [guardianName, setGuardianName] = useState('');
  const [age, setAge] = useState('10');
  const [genderBatch, setGenderBatch] = useState<'male' | 'female' | 'kids'>('kids');
  const [country, setCountry] = useState('Bangladesh');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState(user?.email || '');
  const [preferredTime, setPreferredTime] = useState('আলোচনা সাপেক্ষে নির্ধারণ করব');
  const [notes, setNotes] = useState('');
  const [admissionSubmitting, setAdmissionSubmitting] = useState(false);
  const [admissionSuccess, setAdmissionSuccess] = useState(false);
  const [admissionError, setAdmissionError] = useState('');

  // Contact form state
  const [contactName, setContactName] = useState(user?.displayName || '');
  const [contactEmail, setContactEmail] = useState(user?.email || '');
  const [contactPhone, setContactPhone] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [contactSending, setContactSending] = useState(false);
  const [contactSent, setContactSent] = useState(false);
  const [contactError, setContactError] = useState('');

  // Sync user email/name when user signs in
  React.useEffect(() => {
    if (user) {
      if (!studentName) setStudentName(user.displayName);
      if (!email) setEmail(user.email);
      if (!contactName) setContactName(user.displayName);
      if (!contactEmail) setContactEmail(user.email);
    }
  }, [user]);

  const filteredCourses =
    courseFilter === 'all'
      ? courses
      : courses.filter((c) => c.category === courseFilter);

  const handleEnrollClick = (course: Course) => {
    onSelectCourseForAdmission(course.id);
    setDetailCourse(null);
    onNavigate('admission');
  };

  const handleAdmissionSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAdmissionError('');
    setAdmissionSuccess(false);

    if (!user) {
      onOpenAuth();
      return;
    }

    const chosenCourse =
      courses.find((c) => c.id === selectedCourseForAdmission) || courses[0];
    if (!chosenCourse) {
      setAdmissionError(
        lang === 'en' ? 'Please select a course.' : 'অনুগ্রহ করে একটি কোর্স নির্বাচন করুন।'
      );
      return;
    }

    const parsedAge = Number(age);
    if (!studentName.trim() || studentName.trim().length > FIELD_LIMITS.displayName) {
      setAdmissionError(
        lang === 'en' ? 'Please enter a valid student name.' : 'শিক্ষার্থীর সঠিক নাম লিখুন।'
      );
      return;
    }
    if (Number.isNaN(parsedAge) || parsedAge < 3 || parsedAge > 100) {
      setAdmissionError(
        lang === 'en'
          ? 'Age must be between 3 and 100.'
          : 'বয়স ৩ থেকে ১০০ এর মধ্যে হতে হবে।'
      );
      return;
    }
    if (!phone.trim() || phone.trim().length < 5) {
      setAdmissionError(
        lang === 'en'
          ? 'Please enter a valid phone / WhatsApp number.'
          : 'সঠিক মোবাইল / হোয়াটসঅ্যাপ নম্বর দিন।'
      );
      return;
    }
    if (!EMAIL_REGEX.test(email.trim())) {
      setAdmissionError(
        lang === 'en' ? 'Please enter a valid email address.' : 'সঠিক ইমেইল ঠিকানা লিখুন।'
      );
      return;
    }

    setAdmissionSubmitting(true);
    try {
      await addDoc(collection(db, 'admissions'), {
        applicantUid: user.uid,
        studentName: studentName.trim().slice(0, FIELD_LIMITS.displayName),
        guardianName: guardianName.trim().slice(0, FIELD_LIMITS.displayName),
        age: parsedAge,
        genderBatch,
        country: (country.trim() || 'Bangladesh').slice(0, FIELD_LIMITS.country),
        phone: phone.trim().slice(0, FIELD_LIMITS.phone),
        email: email.trim().slice(0, FIELD_LIMITS.email),
        courseId: chosenCourse.id,
        courseTitle: chosenCourse.titleBn.slice(0, FIELD_LIMITS.title),
        preferredTime: preferredTime.trim().slice(0, 80),
        notes: notes.trim().slice(0, FIELD_LIMITS.notes),
        status: 'pending',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      setAdmissionSuccess(true);
      setGuardianName('');
      setPhone('');
      setNotes('');
    } catch (error) {
      console.error('Admission submission error:', error);
      setAdmissionError(
        lang === 'en'
          ? 'Could not submit your application right now. Please try again or contact us on WhatsApp.'
          : 'আবেদন জমা দেওয়া যায়নি। অনুগ্রহ করে পুনরায় চেষ্টা করুন অথবা হোয়াটসঅ্যাপে যোগাযোগ করুন।'
      );
    } finally {
      setAdmissionSubmitting(false);
    }
  };

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setContactError('');
    setContactSent(false);

    if (!user) {
      onOpenAuth();
      return;
    }
    if (!contactName.trim() || !EMAIL_REGEX.test(contactEmail.trim()) || !contactMessage.trim()) {
      setContactError(
        lang === 'en'
          ? 'Please enter your name, a valid email, and your message.'
          : 'অনুগ্রহ করে নাম, সঠিক ইমেইল এবং বার্তা লিখুন।'
      );
      return;
    }

    setContactSending(true);
    try {
      await addDoc(collection(db, 'inquiries'), {
        senderUid: user.uid,
        name: contactName.trim().slice(0, FIELD_LIMITS.displayName),
        email: contactEmail.trim().slice(0, FIELD_LIMITS.email),
        phone: contactPhone.trim().slice(0, FIELD_LIMITS.phone),
        message: contactMessage.trim().slice(0, FIELD_LIMITS.description),
        status: 'open',
        createdAt: serverTimestamp(),
      });
      setContactSent(true);
      setContactMessage('');
      setContactPhone('');
    } catch (error) {
      console.error('Contact inquiry error:', error);
      setContactError(
        lang === 'en'
          ? 'Could not send your message right now. Please try again or call our helpline.'
          : 'বার্তা পাঠানো যায়নি। অনুগ্রহ করে পুনরায় চেষ্টা করুন অথবা হেল্পলাইনে যোগাযোগ করুন।'
      );
    } finally {
      setContactSending(false);
    }
  };

  const categoryLabels: Record<'all' | CourseCategory, string> = {
    all: t.courses.all,
    noorani: lang === 'en' ? 'Noorani & Qaida' : lang === 'ar' ? 'القاعدة النورانية' : 'নূরানী ও কায়দা',
    nazera: lang === 'en' ? 'Nazera' : lang === 'ar' ? 'الناظرة' : 'নাজেরা',
    tajweed: lang === 'en' ? 'Tajweed' : lang === 'ar' ? 'التجويد' : 'তাজবীদ',
    hifz: lang === 'en' ? 'Hifz' : lang === 'ar' ? 'الحفظ' : 'হিফজুল কুরআন',
    masail: lang === 'en' ? 'Masail & Sisters' : lang === 'ar' ? 'المسائل والأخوات' : 'মাসায়েল ও বোনদের ব্যাচ',
  };

  return (
    <>
      {/* About Section (পরিচিতি) */}
      <section id="about" className="scroll-mt-14 w-full relative overflow-hidden bg-gradient-to-b from-white via-[#fafcf9] to-white py-12 sm:py-16 lg:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 islamic-lattice-light opacity-55"
        />
        <div className="relative max-w-[1280px] mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Image Column */}
            <Reveal className="lg:col-span-5 flex">
              <div className="group relative w-full rounded-2xl overflow-hidden border-2 border-[#ebb834]/45 bg-[#024523] min-h-[300px] shadow-[0_16px_36px_-14px_rgba(2,69,35,0.28)]">
                <img
                  src={courseQuranDeskImg}
                  alt="সহজ কুরআন শিক্ষা বাংলাদেশ পড়াশোনার পরিবেশ"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#012e17]/90 via-[#023b1e]/25 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 text-white">
                  <p className="font-arabic text-[22px] text-[#f5cb4f] drop-shadow-sm" dir="rtl">
                    خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ
                  </p>
                  <p className="text-[13.5px] text-white/90 mt-1">
                    {lang === 'en'
                      ? 'The best among you are those who learn the Quran and teach it.'
                      : lang === 'ar'
                      ? 'خيركم من تعلّم القرآن وعلّمه.'
                      : '“তোমাদের মধ্যে সর্বোত্তম সেই ব্যক্তি, যে নিজে কুরআন শেখে এবং অন্যকে শেখায়।” (সহীহ বুখারী)'}
                  </p>
                </div>
              </div>
            </Reveal>

            {/* Content Column */}
            <Reveal delay={100} className="lg:col-span-7 flex flex-col justify-center">
              <div className="flex items-center gap-2 mb-2">
                <span className="inline-block w-6 h-[3px] rounded-full bg-gradient-to-r from-[#a80c24] to-[#ebb834]" />
                <p className="text-[13.5px] font-bold text-[#a80c24] tracking-wide">
                  {aboutKicker}
                </p>
              </div>
              <h2 className="text-[28px] sm:text-[34px] font-bold text-[#122119] leading-tight [text-wrap:balance]">
                {aboutTitle}
              </h2>
              <p className="text-[16px] text-slate-600 leading-[1.7] mt-4 max-w-[65ch]">
                {aboutBody}
              </p>

              <div className="grid sm:grid-cols-2 gap-4 mt-8 pt-6 border-t border-emerald-900/10">
                {t.about.points.map((point, idx) => (
                  <div
                    key={idx}
                    className="card-islamic-hover space-y-1.5 rounded-xl bg-gradient-to-br from-[#f4faf5] to-[#ebf5ed] border border-emerald-900/10 border-l-[3.5px] border-l-[#036635] p-4"
                  >
                    <h3 className="text-[16px] font-bold text-[#024523] flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#036635] shrink-0" />
                      <span>{point.title}</span>
                    </h3>
                    <p className="text-[14px] text-slate-600 leading-relaxed pl-6">
                      {point.desc}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Courses Section (কোর্সমূহ) — 1-to-1 International Live Classes */}
      <section
        id="courses"
        className="scroll-mt-14 w-full relative overflow-hidden bg-gradient-to-b from-[#faf9f3] via-[#f2f7f3] to-[#faf9f3] py-12 sm:py-16 lg:py-20 border-y border-emerald-900/10"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 islamic-lattice-light opacity-90"
        />
        <div className="relative max-w-[1280px] mx-auto px-4 sm:px-6">
          {/* Header & International 1-to-1 highlight */}
          <Reveal>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
              <div className="max-w-2xl">
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="inline-block w-6 h-[3px] rounded-full bg-gradient-to-r from-[#a80c24] to-[#ebb834]" />
                  <p className="text-[13.5px] font-bold text-[#a80c24]">
                    {t.courses.kicker}
                  </p>
                </div>
                <h2 className="text-[28px] sm:text-[36px] font-bold text-[#102319] leading-[1.2] [text-wrap:balance]">
                  {lang === 'en' ? (
                    <>
                      Tailored 1-on-1 <span className="text-[#036635]">Quran Courses</span>
                    </>
                  ) : lang === 'ar' ? (
                    <>
                      دورات متخصصة <span className="text-[#036635]">لتعليم القرآن الكريم</span>
                    </>
                  ) : (
                    <>
                      ঘরে বসেই সহিহ কুরআন শিক্ষার{' '}
                      <span className="text-[#036635]">বিশেষায়িত কোর্সসমূহ</span>
                    </>
                  )}
                </h2>
                <p className="text-[15.5px] text-slate-600 mt-2.5 leading-relaxed">
                  {lang === 'en'
                    ? 'Every class is conducted live 1-to-1 (one teacher, one student) with flexible scheduling across any country and timezone.'
                    : lang === 'ar'
                    ? 'تُعقد جميع الحصص مباشرة بنظام معلم واحد لطالب واحد وبمواعيد مرنة تناسب جميع الدول.'
                    : 'আমাদের প্রতিটি ক্লাস ১-টু-১ পদ্ধতিতে (একজন শিক্ষক, একজন শিক্ষার্থী) অনুষ্ঠিত হয়। বিশ্বের যেকোনো দেশ থেকে আপনার সুবিধাজনক সময় অনুযায়ী আলোচনা সাপেক্ষে ক্লাস নির্ধারণ করা হয়।'}
                </p>
              </div>

              {/* Interactive category filter controls */}
              <div className="flex flex-wrap items-center gap-1.5 p-1 bg-white/95 border border-emerald-900/12 rounded-xl self-start shadow-xs">
                {(['all', 'noorani', 'tajweed', 'hifz', 'masail'] as const).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCourseFilter(cat)}
                    className={`px-3.5 py-2 rounded-lg text-[13.5px] font-semibold transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0 ${
                      courseFilter === cat
                        ? 'bg-gradient-to-r from-[#024d27] to-[#036635] text-white shadow-xs'
                        : 'text-slate-700 hover:bg-[#eef5f0]'
                    }`}
                  >
                    {categoryLabels[cat]}
                  </button>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Dignified 1-to-1 & Global Class Assurance Strip */}
          <Reveal delay={60}>
            <div className="mb-10 relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#01361a] via-[#036635] to-[#01361a] border border-[#ebb834]/50 px-5 sm:px-7 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-white shadow-md">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 islamic-lattice-dark opacity-70"
              />
              <div className="relative flex flex-wrap items-center gap-x-6 gap-y-2 text-[14px] font-semibold">
                <span className="inline-flex items-center gap-2">
                  <Users className="w-4 h-4 text-[#f5c842] shrink-0" />
                  {lang === 'en'
                    ? '1-to-1 Private Live Class (1 Teacher · 1 Student)'
                    : lang === 'ar'
                    ? 'درس مباشر فردي (معلم واحد · طالب واحد)'
                    : '১-টু-১ প্রাইভেট ক্লাস (১ জন শিক্ষক · ১ জন শিক্ষার্থী)'}
                </span>
                <span className="inline-flex items-center gap-2">
                  <Globe className="w-4 h-4 text-[#f5c842] shrink-0" />
                  {lang === 'en'
                    ? 'Global Timezones (BD · KSA · UK · EU · USA)'
                    : lang === 'ar'
                    ? 'مواعيد مرنة لمختلف دول العالم'
                    : 'বিশ্বের বিভিন্ন দেশের সময় অনুযায়ী ক্লাস'}
                </span>
                <span className="inline-flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-[#f5c842] shrink-0" />
                  {lang === 'en'
                    ? 'Schedule: By Discussion'
                    : lang === 'ar'
                    ? 'الوقت: بالتنسيق المسبق'
                    : 'সময়সূচি: আলোচনা সাপেক্ষে'}
                </span>
              </div>
            </div>
          </Reveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCourses.map((course) => {
              const title =
                lang === 'en'
                  ? course.titleEn
                  : lang === 'ar'
                  ? course.titleAr || course.titleEn
                  : course.titleBn;
              const desc =
                lang === 'en'
                  ? course.descriptionEn || course.descriptionBn
                  : lang === 'ar'
                  ? course.descriptionAr || course.descriptionEn || course.descriptionBn
                  : course.descriptionBn;
              const batchLabel =
                course.batchType === 'female'
                  ? lang === 'en'
                    ? 'Sisters Batch'
                    : lang === 'ar'
                    ? 'قسم الأخوات'
                    : 'বোনদের জন্য পৃথক'
                  : course.batchType === 'kids'
                  ? lang === 'en'
                    ? 'Kids & Teens'
                    : lang === 'ar'
                    ? 'الأطفال والناشئة'
                    : 'শিশু-কিশোর উপযোগী'
                  : course.batchType === 'male'
                  ? lang === 'en'
                    ? 'Brothers Batch'
                    : lang === 'ar'
                    ? 'قسم الإخوة'
                    : 'ভাইদের জন্য পৃথক'
                  : lang === 'en'
                  ? 'All Ages'
                  : lang === 'ar'
                  ? 'جميع الأعمار'
                  : 'সকল বয়সের জন্য';

              const flexibleScheduleLabel =
                lang === 'en'
                  ? 'Flexible (By Discussion)'
                  : lang === 'ar'
                  ? 'بالتنسيق حسب التوقيت'
                  : 'আলোচনা সাপেক্ষে';

              const assignedTeacherLabel =
                course.batchType === 'female'
                  ? lang === 'en'
                    ? 'Qualified Muallimah (Assigned)'
                    : lang === 'ar'
                    ? 'معلمة مؤهلة ومجازة'
                    : 'যোগ্য মুয়াল্লিমা শিক্ষিকা'
                  : lang === 'en'
                  ? 'Qualified Hafiz / Alim (Assigned)'
                  : lang === 'ar'
                  ? 'معلم حافظ ومؤهل'
                  : 'অভিজ্ঞ হাফেজ / আলেম উস্তায';

              return (
                <article
                  key={course.id}
                  className="card-islamic-hover group bg-white/95 rounded-2xl border-t-[4px] border-t-[#e6b325] border-x border-b border-emerald-900/12 p-6 sm:p-7 flex flex-col justify-between shadow-[0_8px_24px_-14px_rgba(2,69,35,0.16)]"
                >
                  <div>
                    {/* Clean unboxed metadata kicker */}
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[12.5px] font-semibold text-[#036635] mb-3">
                      <span>{categoryLabels[course.category]}</span>
                      <span aria-hidden="true" className="text-slate-300">·</span>
                      <span>{batchLabel}</span>
                      <span aria-hidden="true" className="text-slate-300">·</span>
                      <span className="text-[#a80c24]">
                        {lang === 'en' ? '1-to-1 Live' : lang === 'ar' ? '١ إلى ١ مباشر' : '১-টু-১ লাইভ'}
                      </span>
                    </div>

                    <h3 className="text-[21px] font-bold text-[#102319] group-hover:text-[#036635] transition-colors leading-snug">
                      {title}
                    </h3>
                    <p className="text-[14.5px] text-slate-600 leading-[1.65] mt-2.5 line-clamp-3">
                      {desc}
                    </p>

                    {/* Structured international 1-to-1 info box (No fee listed) */}
                    <div className="mt-5 p-4 rounded-xl bg-[#f3f8f4] border border-emerald-900/8 space-y-2.5 text-[13.5px] text-[#1b3326]">
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-slate-600 flex items-center gap-1.5 shrink-0">
                          <Video className="w-3.5 h-3.5 text-[#036635]" />
                          {lang === 'en' ? 'Class Mode' : lang === 'ar' ? 'نظام الدراسة' : 'ক্লাসের ধরন'}
                        </span>
                        <span className="font-bold text-[#024523] text-right">
                          {lang === 'en' ? '1-to-1 Private' : lang === 'ar' ? 'فردي (١ إلى ١)' : '১-টু-১ ব্যক্তিগত'}
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-slate-600 flex items-center gap-1.5 shrink-0">
                          <Clock className="w-3.5 h-3.5 text-[#036635]" />
                          {t.courses.duration}
                        </span>
                        <span className="font-semibold text-right">{course.duration}</span>
                      </div>
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-slate-600 flex items-center gap-1.5 shrink-0">
                          <Calendar className="w-3.5 h-3.5 text-[#036635]" />
                          {t.courses.schedule}
                        </span>
                        <span className="font-semibold text-right">{flexibleScheduleLabel}</span>
                      </div>
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-slate-600 flex items-center gap-1.5 shrink-0">
                          <Users className="w-3.5 h-3.5 text-[#036635]" />
                          {t.courses.instructor}
                        </span>
                        <span className="font-semibold text-right">{assignedTeacherLabel}</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => handleEnrollClick(course)}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-full bg-[#036635] hover:bg-[#024523] text-white text-[14px] font-bold transition-colors cursor-pointer"
                    >
                      <GraduationCap className="w-4 h-4" />
                      {t.courses.enroll}
                    </button>
                    <button
                      type="button"
                      onClick={() => setDetailCourse(course)}
                      className="py-2.5 px-4 rounded-full border border-emerald-900/20 hover:border-[#036635] text-[#102319] text-[13.5px] font-semibold transition-colors cursor-pointer shrink-0"
                    >
                      {t.courses.details}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Global Flexible Schedule & Live Classroom Section (রুটিন ও লাইভ রুম) */}
      <section id="routine" className="scroll-mt-14 w-full relative overflow-hidden bg-gradient-to-b from-white via-[#fafcf9] to-white py-12 sm:py-16 lg:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 islamic-lattice-light opacity-50"
        />
        <div className="relative max-w-[1280px] mx-auto px-4 sm:px-6">
          {/* Header */}
          <Reveal>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
              <div className="max-w-2xl">
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="inline-block w-6 h-[3px] rounded-full bg-gradient-to-r from-[#a80c24] to-[#ebb834]" />
                  <p className="text-[13.5px] font-bold text-[#a80c24]">
                    {lang === 'en'
                      ? 'Global Schedule & Live Classroom'
                      : lang === 'ar'
                      ? 'المواعيد المرنة والقاعة المباشرة'
                      : 'বিশ্বব্যাপী সময়সূচি ও লাইভ ক্লাসরুম'}
                  </p>
                </div>
                <h2 className="text-[28px] sm:text-[36px] font-bold text-[#102319] leading-[1.2] [text-wrap:balance]">
                  {lang === 'en' ? (
                    <>
                      Flexible Live Classes From{' '}
                      <span className="text-[#036635]">Anywhere Worldwide</span>
                    </>
                  ) : lang === 'ar' ? (
                    <>
                      حصص مباشرة مرنة <span className="text-[#036635]">من أي مكان في العالم</span>
                    </>
                  ) : (
                    <>
                      বিশ্বের যেকোনো প্রান্ত থেকে{' '}
                      <span className="text-[#036635]">সুবিধাজনক সময়ে ক্লাস</span>
                    </>
                  )}
                </h2>
                <p className="text-[15.5px] text-slate-600 mt-2.5 leading-relaxed">
                  {lang === 'en'
                    ? 'Class days, timings, and monthly hadiya are finalized through mutual discussion to fit every family’s local timezone and routine.'
                    : lang === 'ar'
                    ? 'يتم تحديد أيام الدراسة والأوقات والرسوم بالتنسيق المسبق بما يناسب توقيت كل طالب.'
                    : 'আমাদের সকল কোর্সে ক্লাসের দিন, সময় ও হাদিয়া আলোচনা সাপেক্ষে নির্ধারণ করা হয়—যাতে দেশ ও প্রবাসের প্রতিটি শিক্ষার্থী নিজের সুবিধাজনক সময়ে নির্বিঘ্নে কুরআন শিখতে পারেন।'}
                </p>
              </div>

              <button
                type="button"
                onClick={() => onNavigate('admission')}
                className="btn-gold-shimmer inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#ebb834] via-[#f5cb4f] to-[#dfa621] text-[#122119] font-bold text-[14.5px] shadow-sm cursor-pointer whitespace-nowrap self-start lg:self-auto shrink-0"
              >
                <GraduationCap className="w-5 h-5" />
                {lang === 'en'
                  ? 'Request Preferred Time'
                  : lang === 'ar'
                  ? 'اطلب الوقت المناسب لك'
                  : 'সুবিধাজনক সময় বুক করুন'}
              </button>
            </div>
          </Reveal>

          {/* 3-Column Flexible Policy Highlight Cards */}
          <div className="grid md:grid-cols-3 gap-5 mb-10">
            <div className="card-islamic-hover rounded-2xl bg-gradient-to-br from-[#f3f8f4] to-[#e9f4ec] border-t-[4px] border-t-[#036635] border-x border-b border-emerald-900/10 p-6">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#036b37] to-[#024523] text-white flex items-center justify-center mb-4 shadow-xs">
                <Calendar className="w-5 h-5" />
              </div>
              <h3 className="text-[18px] font-bold text-[#102319]">
                {lang === 'en'
                  ? 'Schedule by Discussion'
                  : lang === 'ar'
                  ? 'المواعيد بالتنسيق'
                  : 'সময়সূচি আলোচনা সাপেক্ষে'}
              </h3>
              <p className="text-[14px] text-slate-600 leading-relaxed mt-2">
                {lang === 'en'
                  ? 'Morning, afternoon, evening, or weekend slots arranged according to your country’s local clock.'
                  : lang === 'ar'
                  ? 'صباحاً أو مساءً أو في عطلة نهاية الأسبوع حسب توقيت بلدك.'
                  : 'সকাল, বিকাল, সন্ধ্যা বা সাপ্তাহিক ছুটির দিন—আপনার কাজ ও পড়াশোনার সাথে মিলিয়ে সময় ঠিক করা হয়।'}
              </p>
            </div>

            <div className="card-islamic-hover rounded-2xl bg-gradient-to-br from-[#fbf8ed] to-[#f7f1d9] border-t-[4px] border-t-[#ebb834] border-x border-b border-[#ebb834]/35 p-6">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#f5cb4f] to-[#d49d1e] text-[#102319] flex items-center justify-center mb-4 shadow-xs">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="text-[18px] font-bold text-[#102319]">
                {lang === 'en'
                  ? 'Hadiya by Discussion'
                  : lang === 'ar'
                  ? 'الرسوم بالتنسيق'
                  : 'হাদিয়া আলোচনা সাপেক্ষে'}
              </h3>
              <p className="text-[14px] text-slate-600 leading-relaxed mt-2">
                {lang === 'en'
                  ? 'Fair and accessible monthly hadiya discussed privately based on course level, weekly classes, and location.'
                  : lang === 'ar'
                  ? 'يتم الاتفاق على الرسوم الشهرية بشكل مناسب حسب عدد الحصص والمستوى.'
                  : 'কোর্সের ধরন, সপ্তাহে কয়টি ক্লাস এবং শিক্ষার্থীর সুবিধার ভিত্তিতে পারস্পরিক আলোচনায় সহনীয় হাদিয়া নির্ধারিত হয়।'}
              </p>
            </div>

            <div className="card-islamic-hover rounded-2xl bg-gradient-to-br from-[#fdf4f5] to-[#f8ecee] border-t-[4px] border-t-[#a80c24] border-x border-b border-[#a80c24]/15 p-6">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#a80c24] to-[#82081b] text-white flex items-center justify-center mb-4 shadow-xs">
                <Users className="w-5 h-5" />
              </div>
              <h3 className="text-[18px] font-bold text-[#102319]">
                {lang === 'en'
                  ? 'Dedicated 1-to-1 Focus'
                  : lang === 'ar'
                  ? 'تركيز فردي كامل'
                  : '১-টু-১ ব্যক্তিগত ক্লাস'}
              </h3>
              <p className="text-[14px] text-slate-600 leading-relaxed mt-2">
                {lang === 'en'
                  ? 'One teacher focuses exclusively on one student during the entire session with separate male/female faculty.'
                  : lang === 'ar'
                  ? 'معلم واحد مخصص لطالب واحد مع فصل تام بين الإخوة والأخوات.'
                  : 'পুরো ক্লাসজুড়ে একজন শিক্ষক শুধু একজন শিক্ষার্থীকে সময় দেন; ভাই ও বোনদের জন্য পৃথক শিক্ষকের ব্যবস্থা।'}
              </p>
            </div>
          </div>

          {/* Interactive Europe-First Global Diaspora Region & Country Selector */}
          <Reveal>
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#013118] via-[#024925] to-[#035d2f] border border-[#ebb834]/50 border-t-[4px] border-t-[#ebb834] p-6 sm:p-8 text-white mb-10 shadow-[0_18px_40px_-14px_rgba(2,69,35,0.42)]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 islamic-lattice-dark opacity-70"
              />
              <div
                aria-hidden="true"
                className="animate-float-gentle pointer-events-none absolute -right-16 -top-16 w-72 h-72 rounded-full bg-[#ebb834]/12 blur-3xl"
              />
              <div className="relative flex flex-col xl:flex-row xl:items-center justify-between gap-4 pb-5 border-b border-white/15">
              <div>
                <p className="text-[13px] font-semibold text-[#f5c842] flex items-center gap-1.5">
                  <Globe className="w-4 h-4" />
                  {lang === 'en'
                    ? 'Global Bangladeshi Communities · Europe Focus'
                    : lang === 'ar'
                    ? 'الطلاب حول العالم · تركيز رئيسي على أوروبا'
                    : 'বিশ্বব্যাপী প্রবাসী বাংলাদেশী শিক্ষার্থী · ইউরোপ প্রধান ফোকাস'}
                </p>
                <h3 className="text-[20px] sm:text-[23px] font-bold mt-1">
                  {lang === 'en'
                    ? `Live Time & Flexible Slots in ${activeCountry.nameEn}`
                    : lang === 'ar'
                    ? `الفترات المرنة حسب توقيت ${activeCountry.nameEn}`
                    : `${activeCountry.nameBn} (${activeCountry.cityBn}) এর সময় অনুযায়ী ক্লাসের নমুনা`}
                </h3>
              </div>

              {/* 4 Smart Region Tabs */}
              <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#012d16]/75 border border-white/15 rounded-xl self-start w-full sm:w-auto">
                {DIASPORA_REGIONS.map((reg) => (
                  <button
                    key={reg.id}
                    type="button"
                    onClick={() => handleSelectRegion(reg.id)}
                    className={`px-3.5 py-1.5 rounded-lg text-[13px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                      regionId === reg.id
                        ? 'bg-[#ebb834] text-[#102319]'
                        : 'text-white/85 hover:text-[#f5c842]'
                    }`}
                  >
                    {lang === 'en'
                      ? reg.labelEn
                      : lang === 'ar'
                      ? reg.labelAr
                      : reg.labelBn}
                  </button>
                ))}
              </div>
            </div>

            {/* Country Chips for Selected Region */}
            <div className="mt-5 flex flex-wrap items-center gap-2">
              {activeRegion.countries.map((c) => {
                const isSelected = c.id === activeCountry.id;
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setCountryId(c.id)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[13px] font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                      isSelected
                        ? 'bg-white text-[#024523] border-white shadow-xs'
                        : 'bg-white/8 text-white/90 border-white/20 hover:bg-white/15 hover:border-[#f5c842]/60'
                    }`}
                  >
                    <span>{lang === 'en' ? c.nameEn : c.nameBn}</span>
                    {isSelected && (
                      <span className="text-[11px] font-bold text-[#a80c24] tabular-nums">
                        · {getLiveTimeInZone(c.ianaZone)}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Suggested 3 Flexible Windows converted accurately with DST awareness */}
            <div className="grid sm:grid-cols-3 gap-4 mt-6">
              {[
                {
                  slotBn: 'সকালের সেশন',
                  slotEn: 'Morning Session',
                  timeBst: '12:30',
                  noteBn: 'সকালে পড়াশোনা ও হিফজ রিভিশনের জন্য দারুণ সময়',
                  noteEn: 'Ideal for morning recitation & Hifz revision',
                },
                {
                  slotBn: 'বিকাল ও সন্ধ্যার সেশন',
                  slotEn: 'Afternoon & Evening',
                  timeBst: '22:00',
                  noteBn: 'স্কুল-ফেরত শিশু-কিশোর ও পরিবারের জন্য সবচেয়ে জনপ্রিয়',
                  noteEn: 'Most popular for after-school kids & families',
                },
                {
                  slotBn: 'রাতের বিশেষ সেশন',
                  slotEn: 'Night Session',
                  timeBst: '02:00',
                  noteBn: 'চাকরিজীবী, শিক্ষার্থী ও প্রবাসী অভিভাবকদের জন্য উপযোগী',
                  noteEn: 'Convenient for working professionals & parents',
                },
              ].map((slot) => {
                // Adjust BST anchor per region so converted hours always feel genuinely natural
                const bstAnchor =
                  regionId === 'asia'
                    ? slot.slotEn === 'Morning Session'
                      ? '06:30'
                      : slot.slotEn === 'Afternoon & Evening'
                      ? '17:00'
                      : '21:00'
                    : regionId === 'middle-east'
                    ? slot.slotEn === 'Morning Session'
                      ? '09:30'
                      : slot.slotEn === 'Afternoon & Evening'
                      ? '20:00'
                      : '23:30'
                    : regionId === 'americas'
                    ? activeCountry.id === 'australia'
                      ? slot.slotEn === 'Morning Session'
                        ? '03:00'
                        : slot.slotEn === 'Afternoon & Evening'
                        ? '12:00'
                        : '15:30'
                      : slot.slotEn === 'Morning Session'
                      ? '18:30'
                      : slot.slotEn === 'Afternoon & Evening'
                      ? '04:00'
                      : '07:00'
                    : slot.timeBst; // Europe primary anchors

                const localTime = convertBstToZone(
                  bstAnchor,
                  activeCountry.ianaZone,
                  activeCountry.offsetFromBst
                );
                const bdTime = convertBstToZone(bstAnchor, 'Asia/Dhaka', 0);

                return (
                  <div
                    key={slot.slotEn}
                    className="rounded-xl bg-white/8 border border-white/15 p-4 hover:bg-white/12 transition-colors"
                  >
                    <p className="text-[14px] font-bold text-[#f5c842]">
                      {lang === 'en' ? slot.slotEn : slot.slotBn}
                    </p>
                    <p className="text-[20px] font-bold tabular-nums mt-1">
                      ~ {localTime}{' '}
                      <span className="text-[12px] font-medium text-white/75">
                        ({activeCountry.nameEn === 'United Kingdom' ? 'UK' : activeCountry.tzCode})
                      </span>
                    </p>
                    <p className="text-[12px] text-[#b8f0cf] font-medium tabular-nums mt-0.5">
                      {lang === 'en'
                        ? `Bangladesh Teacher Time: ~${bdTime}`
                        : `বাংলাদেশ সময়: ~${bdTime}`}
                    </p>
                    <p className="text-[13px] text-white/80 mt-2 leading-snug">
                      {lang === 'en' ? slot.noteEn : slot.noteBn}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Quiet global diaspora countries summary line */}
            <div className="mt-6 pt-4 border-t border-white/15 text-[12.5px] text-white/80 leading-relaxed flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <p>
                <span className="font-bold text-[#f5c842]">
                  {lang === 'en' ? 'Serving 25+ Countries: ' : 'সক্রিয় ২৫+ দেশ: '}
                </span>
                {lang === 'en'
                  ? 'United Kingdom · Italy · Spain · Portugal · Germany · France · Greece · Netherlands · Sweden · Belgium · Saudi Arabia · UAE · Qatar · Kuwait · Oman · USA · Canada · Australia · Malaysia · Singapore · Japan & Bangladesh'
                  : 'যুক্তরাজ্য · ইতালি · স্পেন · পর্তুগাল · জার্মানি · ফ্রান্স · গ্রিস · নেদারল্যান্ডস · সুইডেন · বেলজিয়াম · সৌদি আরব · আমিরাত · কাতার · কুয়েত · ওমান · যুক্তরাষ্ট্র · কানাডা · অস্ট্রেলিয়া · মালয়েশিয়া · সিঙ্গাপুর · জাপান ও বাংলাদেশ'}
              </p>
              <span className="text-[#f5c842] font-semibold whitespace-nowrap shrink-0">
                {lang === 'en' ? 'Schedule & Hadiya: By Discussion' : 'সময় ও হাদিয়া আলোচনা সাপেক্ষে'}
              </span>
            </div>
            </div>
          </Reveal>

          {/* Interactive Live Classroom Rooms Preview */}
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <h3 className="text-[19px] sm:text-[21px] font-bold text-[#102319]">
                {lang === 'en'
                  ? 'Try Our Interactive Live Classroom Board'
                  : lang === 'ar'
                  ? 'معاينة قاعة الدرس المباشر التفاعلية'
                  : 'আমাদের ইন্টারেক্টিভ লাইভ ক্লাসরুমসমূহ'}
              </h3>
              <span className="text-[13px] text-slate-600">
                {lang === 'en'
                  ? 'Click any room to preview the live Mushaf & Tajweed board'
                  : 'কুরআন বোর্ড ও তাজবীদ নির্দেশনা দেখতে যেকোনো রুমে ক্লিক করুন'}
              </span>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {liveClasses.slice(0, 3).map((cls) => {
                const isLive = cls.status === 'live';
                return (
                  <div
                    key={cls.id}
                    className={`card-islamic-hover rounded-2xl bg-gradient-to-b from-[#fbfaf2] to-[#f4f8f3] border border-emerald-900/12 border-t-[3px] ${
                      isLive ? 'border-t-[#a80c24]' : 'border-t-[#036635]'
                    } p-5 flex flex-col justify-between gap-4 shadow-xs`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 text-[12.5px] font-semibold mb-2">
                        <span className="text-[#036635]">
                          {lang === 'en' ? '1-to-1 Live Room' : '১-টু-১ লাইভ রুম'}
                        </span>
                        {isLive ? (
                          <span className="inline-flex items-center gap-1 text-[#a80c24] font-bold">
                            <Radio className="w-3.5 h-3.5 animate-live-soft" />
                            {t.routine.liveNow}
                          </span>
                        ) : (
                          <span className="text-slate-500">
                            {lang === 'en' ? 'By Discussion' : 'আলোচনা সাপেক্ষে'}
                          </span>
                        )}
                      </div>
                      <h4 className="text-[17px] font-bold text-[#102319] leading-snug">
                        {lang === 'en' ? cls.titleEn : cls.titleBn}
                      </h4>
                      <p className="text-[13px] text-slate-600 mt-1.5 line-clamp-2">
                        {cls.surahRef} · {cls.currentTopic}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => onJoinLiveClass(cls)}
                      className={`w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-full text-[13.5px] font-bold transition-colors cursor-pointer ${
                        isLive
                          ? 'bg-[#a80c24] hover:bg-[#88091c] text-white'
                          : 'bg-[#036635] hover:bg-[#024523] text-white'
                      }`}
                    >
                      <Video className="w-4 h-4" />
                      {lang === 'en' ? 'Open Classroom' : 'ক্লাসরুমে প্রবেশ করুন'}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Notice Board Section (নোটিশ বোর্ড) */}
      <section
        id="notices"
        className="scroll-mt-14 w-full relative overflow-hidden bg-gradient-to-b from-[#faf9f3] via-[#f2f7f3] to-[#faf9f3] py-12 sm:py-16 lg:py-22 border-y border-emerald-950/10"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 islamic-lattice-light opacity-90"
        />
        <div className="relative max-w-[1280px] mx-auto px-4 sm:px-6">
          {/* Header + Category Filter Tabs */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="inline-block w-6 h-[3px] rounded-full bg-gradient-to-r from-[#a80c24] to-[#ebb834]" />
                <p className="text-[13.5px] font-bold text-[#a80c24] tracking-wide">
                  {t.notices.kicker}
                </p>
              </div>
              <h2 className="text-[28px] sm:text-[36px] font-bold text-[#0f2419] leading-tight">
                {t.notices.title}
              </h2>
              <p className="text-[15.5px] text-slate-600 mt-2 max-w-[60ch]">
                {t.notices.subtitle}
              </p>
            </div>

            {/* Segmented Filter Control */}
            <div className="inline-flex flex-wrap items-center gap-1 p-1.5 bg-white border border-emerald-950/12 rounded-xl shadow-xs self-start lg:self-end">
              {(
                [
                  { id: 'all', bn: 'সকল বিজ্ঞপ্তি', en: 'All', ar: 'الكل' },
                  { id: 'urgent', bn: 'জরুরি', en: 'Urgent', ar: 'عاجل' },
                  { id: 'general', bn: 'সাধারণ', en: 'General', ar: 'عام' },
                  { id: 'exam', bn: 'পরীক্ষা', en: 'Exams', ar: 'الاختبارات' },
                ] as const
              ).map((tab) => {
                const isActive = noticeFilter === tab.id;
                const count =
                  tab.id === 'all'
                    ? notices.length
                    : tab.id === 'urgent'
                    ? notices.filter((n) => n.isUrgent || n.category === 'urgent').length
                    : notices.filter((n) => n.category === tab.id).length;

                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setNoticeFilter(tab.id)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-[13px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                      isActive
                        ? 'bg-[#024523] text-white shadow-xs'
                        : 'text-slate-600 hover:bg-[#f2f6f3] hover:text-[#024523]'
                    }`}
                  >
                    <span>
                      {lang === 'en' ? tab.en : lang === 'ar' ? tab.ar : tab.bn}
                    </span>
                    <span
                      className={`text-[11px] font-bold tabular-nums px-1.5 py-0.5 rounded-md ${
                        isActive
                          ? 'bg-[#ebb834] text-[#0f2419]'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {(() => {
            const getCategoryMeta = (notice: Notice) => {
              if (notice.isUrgent || notice.category === 'urgent') {
                return {
                  label:
                    lang === 'en'
                      ? 'Urgent Announcement'
                      : lang === 'ar'
                      ? 'إعلان عاجل'
                      : 'জরুরি ঘোষণা',
                  accentBorder: 'border-l-[#a80c24]',
                  textColor: 'text-[#a80c24]',
                  iconBg: 'bg-[#a80c24]/10 text-[#a80c24]',
                  Icon: Megaphone,
                };
              }
              if (notice.category === 'exam') {
                return {
                  label:
                    lang === 'en'
                      ? 'Exam Notice'
                      : lang === 'ar'
                      ? 'إعلان الاختبارات'
                      : 'পরীক্ষা বিজ্ঞপ্তি',
                  accentBorder: 'border-l-[#d4a017]',
                  textColor: 'text-[#9a6f00]',
                  iconBg: 'bg-[#ebb834]/18 text-[#8f6600]',
                  Icon: Calendar,
                };
              }
              return {
                label:
                  lang === 'en'
                    ? 'Academic Update'
                    : lang === 'ar'
                    ? 'تحديث أكاديمي'
                    : 'সাধারণ বিজ্ঞপ্তি',
                accentBorder: 'border-l-[#036635]',
                textColor: 'text-[#036635]',
                iconBg: 'bg-[#036635]/10 text-[#036635]',
                Icon: Bell,
              };
            };

            const getNoticeTitle = (notice: Notice) =>
              lang === 'en'
                ? notice.titleEn
                : lang === 'ar'
                ? notice.titleAr || notice.titleEn
                : notice.titleBn;

            const getNoticeBody = (notice: Notice) =>
              lang === 'en'
                ? notice.contentEn || notice.contentBn
                : notice.contentBn;

            const filteredNotices =
              noticeFilter === 'all'
                ? notices
                : noticeFilter === 'urgent'
                ? notices.filter((n) => n.isUrgent || n.category === 'urgent')
                : notices.filter((n) => n.category === noticeFilter);

            const toBnDigits = (num: number) =>
              num
                .toString()
                .padStart(2, '0')
                .replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[Number(d)]);

            if (filteredNotices.length === 0) {
              return (
                <div className="bg-white border border-emerald-950/10 rounded-2xl p-12 text-center">
                  <Bell className="w-8 h-8 text-[#036635]/40 mx-auto mb-3" />
                  <p className="text-[16px] font-semibold text-[#122119]">
                    {lang === 'en'
                      ? 'No notices in this category right now.'
                      : 'এই বিভাগে বর্তমানে কোনো বিজ্ঞপ্তি নেই।'}
                  </p>
                  <button
                    type="button"
                    onClick={() => setNoticeFilter('all')}
                    className="mt-4 inline-flex items-center gap-1.5 text-[14px] font-bold text-[#036635] hover:text-[#a80c24] cursor-pointer"
                  >
                    {lang === 'en' ? 'View all notices' : 'সকল বিজ্ঞপ্তি দেখুন'}
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              );
            }

            // Use asymmetric spotlight layout when viewing 'all' with multiple notices
            if (noticeFilter === 'all' && filteredNotices.length >= 2) {
              const featured =
                filteredNotices.find((n) => n.isUrgent) || filteredNotices[0];
              const secondary = filteredNotices.filter((n) => n.id !== featured.id);
              const featMeta = getCategoryMeta(featured);
              const FeatIcon = featMeta.Icon;

              return (
                <div className="grid lg:grid-cols-12 gap-6 items-stretch">
                  {/* Spotlight Featured Notice */}
                  <article className="lg:col-span-7 relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#013118] via-[#024a26] to-[#035d2f] border border-[#ebb834]/45 border-t-[4px] border-t-[#ebb834] text-white p-7 sm:p-9 flex flex-col justify-between shadow-lg">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 islamic-lattice-dark opacity-65"
                    />
                    <div
                      aria-hidden="true"
                      className="animate-float-gentle pointer-events-none absolute -right-16 -bottom-16 w-64 h-64 rounded-full bg-[#ebb834]/15 blur-2xl"
                    />

                    <div className="relative">
                      <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-white/15">
                        <div className="inline-flex items-center gap-2">
                          <span className="w-8 h-8 rounded-lg bg-[#a80c24] text-white inline-flex items-center justify-center shrink-0">
                            <FeatIcon className="w-4 h-4" />
                          </span>
                          <span className="text-[13px] font-bold text-[#f5c842]">
                            {featMeta.label}
                          </span>
                        </div>
                        <span className="text-[12.5px] font-semibold text-white/85 bg-white/10 border border-white/15 px-3 py-1 rounded-md">
                          {featured.dateLabel}
                        </span>
                      </div>

                      <h3 className="text-[22px] sm:text-[27px] font-bold leading-snug mt-6 [text-wrap:balance]">
                        {getNoticeTitle(featured)}
                      </h3>
                      <p className="text-[15.5px] text-white/88 leading-[1.8] mt-4">
                        {getNoticeBody(featured)}
                      </p>
                    </div>

                    <div className="relative mt-8 pt-5 border-t border-white/15 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => onNoticeClick(featured)}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#ebb834] hover:bg-[#f5c842] text-[#0f2419] font-bold text-[14px] transition-colors cursor-pointer"
                      >
                        <BookOpen className="w-4 h-4" />
                        {t.notices.readMore}
                        <ArrowRight className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onNavigate('admission')}
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/18 border border-white/25 text-white font-semibold text-[14px] transition-colors cursor-pointer"
                      >
                        {lang === 'en' ? 'Apply Online' : 'ভর্তি আবেদন করুন'}
                      </button>
                    </div>
                  </article>

                  {/* Right Official Notice Feed */}
                  <div className="lg:col-span-5 flex flex-col gap-4">
                    {secondary.map((notice, idx) => {
                      const meta = getCategoryMeta(notice);
                      const ItemIcon = meta.Icon;
                      return (
                        <article
                          key={notice.id}
                          onClick={() => onNoticeClick(notice)}
                          className={`card-islamic-hover group flex-1 bg-white/95 border border-emerald-950/10 border-l-[4px] ${meta.accentBorder} rounded-2xl p-5 sm:p-6 flex flex-col justify-between shadow-xs cursor-pointer`}
                        >
                          <div>
                            <div className="flex items-start justify-between gap-3 mb-3">
                              <div className="flex items-center gap-2.5">
                                <span
                                  className={`w-8 h-8 rounded-lg inline-flex items-center justify-center shrink-0 ${meta.iconBg}`}
                                >
                                  <ItemIcon className="w-4 h-4" />
                                </span>
                                <div>
                                  <p className={`text-[12.5px] font-bold leading-none ${meta.textColor}`}>
                                    {meta.label}
                                  </p>
                                  <p className="text-[12px] text-slate-500 mt-1">
                                    {notice.dateLabel}
                                  </p>
                                </div>
                              </div>
                              <span className="text-[12px] font-bold text-slate-300 tabular-nums select-none">
                                {lang === 'en'
                                  ? String(idx + 2).padStart(2, '0')
                                  : toBnDigits(idx + 2)}
                              </span>
                            </div>

                            <h3 className="text-[17px] font-bold text-[#102319] leading-snug group-hover:text-[#036635] transition-colors">
                              {getNoticeTitle(notice)}
                            </h3>
                            <p className="text-[14px] text-slate-600 leading-relaxed mt-2 line-clamp-2">
                              {getNoticeBody(notice)}
                            </p>
                          </div>

                          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                            <span className="inline-flex items-center gap-1.5 text-[13px] font-bold text-[#036635] group-hover:text-[#a80c24] transition-colors">
                              {t.notices.readMore}
                            </span>
                            <ArrowRight className="w-4 h-4 text-[#036635] group-hover:text-[#a80c24] group-hover:translate-x-0.5 transition-all" />
                          </div>
                        </article>
                      );
                    })}
                  </div>
                </div>
              );
            }

            // Filtered / compact grid view
            return (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredNotices.map((notice) => {
                  const meta = getCategoryMeta(notice);
                  const ItemIcon = meta.Icon;
                  return (
                    <article
                      key={notice.id}
                      onClick={() => onNoticeClick(notice)}
                      className={`card-islamic-hover group bg-white/95 border border-emerald-950/10 border-l-[4px] ${meta.accentBorder} rounded-2xl p-6 flex flex-col justify-between shadow-xs cursor-pointer`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-4">
                          <div className="flex items-center gap-2">
                            <span
                              className={`w-8 h-8 rounded-lg inline-flex items-center justify-center shrink-0 ${meta.iconBg}`}
                            >
                              <ItemIcon className="w-4 h-4" />
                            </span>
                            <span className={`text-[12.5px] font-bold ${meta.textColor}`}>
                              {meta.label}
                            </span>
                          </div>
                          <span className="text-[12px] text-slate-500 font-medium">
                            {notice.dateLabel}
                          </span>
                        </div>
                        <h3 className="text-[18px] font-bold text-[#102319] leading-snug group-hover:text-[#036635] transition-colors">
                          {getNoticeTitle(notice)}
                        </h3>
                        <p className="text-[14px] text-slate-600 leading-relaxed mt-2.5 line-clamp-3">
                          {getNoticeBody(notice)}
                        </p>
                      </div>

                      <div className="mt-5 pt-3.5 border-t border-slate-100 flex items-center justify-between">
                        <span className="inline-flex items-center gap-1.5 text-[13.5px] font-bold text-[#036635] group-hover:text-[#a80c24] transition-colors">
                          <BookOpen className="w-4 h-4" />
                          {t.notices.readMore}
                        </span>
                        <ArrowRight className="w-4 h-4 text-[#036635] group-hover:text-[#a80c24] group-hover:translate-x-0.5 transition-all" />
                      </div>
                    </article>
                  );
                })}
              </div>
            );
          })()}

          {/* Quiet Institutional Footer Bar */}
          <div className="mt-8 bg-white border border-emerald-950/10 rounded-xl px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p className="text-[13.5px] text-slate-600 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#036635] shrink-0" />
              <span>
                {lang === 'en'
                  ? 'All official batch openings, holidays, and exam schedules are regularly updated here.'
                  : lang === 'ar'
                  ? 'يتم تحديث جميع مواعيد الدفعات والإجازات والاختبارات الرسمية هنا بانتظام.'
                  : 'নতুন ব্যাচ ভর্তি, ছুটি ও পরীক্ষা সংক্রান্ত সকল অফিসিয়াল আপডেট নিয়মিত এই বোর্ডে প্রকাশ করা হয়।'}
              </span>
            </p>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center gap-1.5 text-[13.5px] font-bold text-[#036635] hover:text-[#a80c24] whitespace-nowrap shrink-0 cursor-pointer transition-colors"
            >
              {lang === 'en' ? 'Contact Office' : 'অফিসে যোগাযোগ করুন'}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Online Admission Section (অনলাইন ভর্তি) */}
      <section id="admission" className="scroll-mt-14 w-full relative overflow-hidden bg-gradient-to-b from-white via-[#fafcf9] to-white py-12 sm:py-16 lg:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 islamic-lattice-light opacity-50"
        />
        <div className="relative max-w-[1280px] mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Intro Card */}
            <Reveal className="lg:col-span-5">
              <div className="relative overflow-hidden bg-gradient-to-br from-[#013118] via-[#024523] to-[#035a2d] text-white rounded-2xl border border-[#ebb834]/30 border-t-[4px] border-t-[#ebb834] p-5 sm:p-8 shadow-[0_18px_38px_-14px_rgba(2,69,35,0.4)]">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 islamic-lattice-dark opacity-70"
                />
                <div
                  aria-hidden="true"
                  className="animate-float-gentle pointer-events-none absolute -right-14 -bottom-14 w-56 h-56 rounded-full bg-[#ebb834]/12 blur-2xl"
                />
                <div className="relative">
              <p className="text-[13px] font-semibold text-[#f2be35] mb-2">
                {t.admission.kicker}
              </p>
              <h2 className="text-[28px] sm:text-[32px] font-bold leading-tight [text-wrap:balance]">
                {t.admission.title}
              </h2>
              <p className="text-[15px] text-white/85 leading-[1.7] mt-4">
                {t.admission.subtitle}
              </p>

              <ul className="mt-7 space-y-3.5 text-[14.5px] text-white/95">
                <li className="flex items-start gap-2.5">
                  <ShieldCheck className="w-5 h-5 text-[#ebb834] shrink-0 mt-0.5" />
                  <span>
                    {lang === 'en'
                      ? 'Separate qualified teachers for brothers, sisters, and children.'
                      : 'ছেলে, মেয়ে এবং শিশুদের জন্য সম্পূর্ণ পৃথক ব্যাচ ও অভিজ্ঞ শিক্ষক।'}
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Video className="w-5 h-5 text-[#ebb834] shrink-0 mt-0.5" />
                  <span>
                    {lang === 'en'
                      ? 'Regular 1-to-1 live classes with weekly evaluation reports.'
                      : 'ভর্তির পর নিয়মিত লাইভ ক্লাস ও সাপ্তাহিক মূল্যায়ন রিপোর্ট।'}
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Globe className="w-5 h-5 text-[#ebb834] shrink-0 mt-0.5" />
                  <span>
                    {lang === 'en'
                      ? 'Flexible schedule by discussion across Europe, UK, Middle East, USA, and 25+ countries.'
                      : 'ইউরোপ, যুক্তরাজ্য, মধ্যপ্রাচ্য, আমেরিকা ও বাংলাদেশসহ ২৫+ দেশ থেকে আলোচনা সাপেক্ষে সময়।'}
                  </span>
                </li>
              </ul>

              {user && (
                <button
                  type="button"
                  onClick={() => onOpenPortal('student')}
                  className="mt-8 w-full py-3 rounded-full bg-white/10 hover:bg-white/20 border border-white/30 text-white font-semibold text-[14px] transition-colors cursor-pointer"
                >
                  {lang === 'en' ? 'View My Previous Applications' : 'আমার পূর্বের আবেদনসমূহ দেখুন'}
                </button>
              )}
                </div>
              </div>
            </Reveal>

            {/* Right Form */}
            <Reveal delay={90} className="lg:col-span-7">
            <div className="bg-gradient-to-b from-[#fafcf9] to-[#f4f9f5] border border-emerald-900/12 border-t-[4px] border-t-[#036635] rounded-2xl p-5 sm:p-8 shadow-[0_14px_34px_-14px_rgba(2,69,35,0.18)]">
              {admissionSuccess ? (
                <div className="py-10 text-center space-y-4">
                  <div className="w-14 h-14 rounded-full bg-[#036635]/10 text-[#036635] flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-[22px] font-bold text-[#122119]">
                    {t.admission.successTitle}
                  </h3>
                  <p className="text-[15px] text-slate-600 max-w-md mx-auto">
                    {t.admission.successBody}
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => onOpenPortal('student')}
                      className="px-6 py-2.5 rounded-full bg-[#036635] text-white font-bold text-[14px] hover:bg-[#024523] cursor-pointer"
                    >
                      {lang === 'en' ? 'View in Dashboard' : 'ড্যাশবোর্ডে দেখুন'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setAdmissionSuccess(false)}
                      className="px-6 py-2.5 rounded-full border border-emerald-900/20 text-[#122119] font-semibold text-[14px] hover:border-[#036635] cursor-pointer"
                    >
                      {lang === 'en' ? 'Submit Another Application' : 'নতুন আবেদন করুন'}
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleAdmissionSubmit} className="space-y-4">
                  {!user && (
                    <div className="p-4 rounded-xl bg-[#ebb834]/15 border border-[#ebb834]/40 flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-2">
                      <p className="text-[13.5px] font-medium text-[#122119]">
                        {t.admission.signInPrompt}
                      </p>
                      <button
                        type="button"
                        onClick={onOpenAuth}
                        className="px-4 py-2 rounded-full bg-[#036635] text-white text-[13px] font-bold whitespace-nowrap cursor-pointer shrink-0"
                      >
                        {lang === 'en' ? 'Sign In' : 'লগইন করুন'}
                      </button>
                    </div>
                  )}

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[13.5px] font-semibold text-slate-700 mb-1">
                        {lang === 'en' ? 'Student Full Name *' : 'শিক্ষার্থীর পূর্ণ নাম *'}
                      </label>
                      <input
                        type="text"
                        required
                        maxLength={FIELD_LIMITS.displayName}
                        value={studentName}
                        onChange={(e) => setStudentName(e.target.value)}
                        placeholder={lang === 'en' ? 'e.g. Muhammad Tanvir' : 'যেমন: মুহাম্মদ তানভীর'}
                        className="w-full px-4 py-2.5 rounded-xl bg-white border border-slate-200 focus:border-[#036635] focus:outline-none text-[14.5px]"
                      />
                    </div>
                    <div>
                      <label className="block text-[13.5px] font-semibold text-slate-700 mb-1">
                        {lang === 'en'
                          ? 'Guardian Name (For Children)'
                          : 'অভিভাবকের নাম (শিশুদের ক্ষেত্রে)'}
                      </label>
                      <input
                        type="text"
                        maxLength={FIELD_LIMITS.displayName}
                        value={guardianName}
                        onChange={(e) => setGuardianName(e.target.value)}
                        placeholder={lang === 'en' ? 'Parent / Guardian name' : 'পিতা/মাতার নাম'}
                        className="w-full px-4 py-2.5 rounded-xl bg-white border border-slate-200 focus:border-[#036635] focus:outline-none text-[14.5px]"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-[13.5px] font-semibold text-slate-700 mb-1">
                        {lang === 'en' ? 'Age *' : 'বয়স *'}
                      </label>
                      <input
                        type="number"
                        min={3}
                        max={100}
                        required
                        value={age}
                        onChange={(e) => setAge(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl bg-white border border-slate-200 focus:border-[#036635] focus:outline-none text-[14.5px] tabular-nums"
                      />
                    </div>
                    <div>
                      <label className="block text-[13.5px] font-semibold text-slate-700 mb-1">
                        {lang === 'en' ? 'Section / Category *' : 'ব্যাচ বিভাগ *'}
                      </label>
                      <select
                        value={genderBatch}
                        onChange={(e) =>
                          setGenderBatch(e.target.value as 'male' | 'female' | 'kids')
                        }
                        className="w-full px-4 py-2.5 rounded-xl bg-white border border-slate-200 focus:border-[#036635] focus:outline-none text-[14.5px]"
                      >
                        <option value="kids">
                          {lang === 'en' ? 'Kids & Teens' : 'শিশু-কিশোর ব্যাচ'}
                        </option>
                        <option value="male">
                          {lang === 'en' ? 'Brothers (Male)' : 'ছেলে / ভাইদের ব্যাচ'}
                        </option>
                        <option value="female">
                          {lang === 'en' ? 'Sisters (Female)' : 'মেয়ে / বোনদের ব্যাচ'}
                        </option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-[13.5px] font-semibold text-slate-700 mb-1">
                        {lang === 'en' ? 'Country *' : 'দেশ *'}
                      </label>
                      <input
                        type="text"
                        required
                        maxLength={FIELD_LIMITS.country}
                        value={country}
                        onChange={(e) => setCountry(e.target.value)}
                        placeholder="UK / Italy / Germany / KSA / Bangladesh"
                        className="w-full px-4 py-2.5 rounded-xl bg-white border border-slate-200 focus:border-[#036635] focus:outline-none text-[14.5px]"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[13.5px] font-semibold text-slate-700 mb-1">
                        {lang === 'en'
                          ? 'Mobile / WhatsApp Number *'
                          : 'মোবাইল / হোয়াটসঅ্যাপ নম্বর *'}
                      </label>
                      <input
                        type="tel"
                        required
                        maxLength={FIELD_LIMITS.phone}
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+880 1XXXXXXXXX"
                        className="w-full px-4 py-2.5 rounded-xl bg-white border border-slate-200 focus:border-[#036635] focus:outline-none text-[14.5px] tabular-nums"
                      />
                    </div>
                    <div>
                      <label className="block text-[13.5px] font-semibold text-slate-700 mb-1">
                        {lang === 'en' ? 'Email Address *' : 'ইমেইল ঠিকানা *'}
                      </label>
                      <input
                        type="email"
                        required
                        maxLength={FIELD_LIMITS.email}
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="example@gmail.com"
                        className="w-full px-4 py-2.5 rounded-xl bg-white border border-slate-200 focus:border-[#036635] focus:outline-none text-[14.5px]"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[13.5px] font-semibold text-slate-700 mb-1">
                        {lang === 'en' ? 'Select Course *' : 'কোর্স নির্বাচন করুন *'}
                      </label>
                      <select
                        value={selectedCourseForAdmission || courses[0]?.id || ''}
                        onChange={(e) => onSelectCourseForAdmission(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl bg-white border border-slate-200 focus:border-[#036635] focus:outline-none text-[14.5px]"
                      >
                        {courses.map((c) => (
                          <option key={c.id} value={c.id}>
                            {lang === 'en' ? c.titleEn : c.titleBn}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-[13.5px] font-semibold text-slate-700 mb-1">
                        {lang === 'en' ? 'Preferred Class Time *' : 'পছন্দের ক্লাস সময় *'}
                      </label>
                      <select
                        value={preferredTime}
                        onChange={(e) => setPreferredTime(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl bg-white border border-slate-200 focus:border-[#036635] focus:outline-none text-[14.5px]"
                      >
                        <option value="আলোচনা সাপেক্ষে নির্ধারণ করব">
                          {lang === 'en'
                            ? 'Decide by Discussion'
                            : 'আলোচনা সাপেক্ষে নির্ধারণ করব'}
                        </option>
                        <option value="যুক্তরাজ্য ও ইউরোপ সময়">
                          {lang === 'en' ? 'UK & Europe Time' : 'যুক্তরাজ্য ও ইউরোপ সময়'}
                        </option>
                        <option value="মধ্যপ্রাচ্য সময় (KSA/UAE/Qatar)">
                          {lang === 'en'
                            ? 'Middle East Time (KSA/UAE/Qatar)'
                            : 'মধ্যপ্রাচ্য সময় (KSA/UAE/Qatar)'}
                        </option>
                        <option value="আমেরিকা / কানাডা / অস্ট্রেলিয়া সময়">
                          {lang === 'en'
                            ? 'USA / Canada / Australia Time'
                            : 'আমেরিকা / কানাডা / অস্ট্রেলিয়া সময়'}
                        </option>
                        <option value="সকাল / ফজর পর (BST)">
                          {lang === 'en' ? 'Morning / After Fajr (BST)' : 'সকাল / ফজর পর (BST)'}
                        </option>
                        <option value="বিকাল (BST)">
                          {lang === 'en' ? 'Afternoon (BST)' : 'বিকাল (BST)'}
                        </option>
                        <option value="সন্ধ্যা / রাত (BST)">
                          {lang === 'en' ? 'Evening / Night (BST)' : 'সন্ধ্যা / রাত (BST)'}
                        </option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[13.5px] font-semibold text-slate-700 mb-1">
                      {lang === 'en'
                        ? 'Previous Quran Experience / Notes'
                        : 'পূর্বের কুরআন শিক্ষার অভিজ্ঞতা / মন্তব্য'}
                    </label>
                    <textarea
                      rows={3}
                      maxLength={FIELD_LIMITS.notes}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder={
                        lang === 'en'
                          ? 'Write any special details or questions here...'
                          : 'যদি কোনো বিশেষ তথ্য বা প্রশ্ন থাকে এখানে লিখুন...'
                      }
                      className="w-full px-4 py-2.5 rounded-xl bg-white border border-slate-200 focus:border-[#036635] focus:outline-none text-[14.5px]"
                    />
                  </div>

                  {admissionError && (
                    <p className="text-[13.5px] font-semibold text-[#a80c24]">
                      {admissionError}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={admissionSubmitting}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-[#a50c24] hover:bg-[#88091c] text-white font-bold text-[15px] shadow-sm transition-colors cursor-pointer disabled:opacity-60"
                  >
                    <GraduationCap className="w-5 h-5" />
                    {admissionSubmitting
                      ? lang === 'en'
                        ? 'Submitting...'
                        : 'জমা হচ্ছে...'
                      : t.admission.submitBtn}
                  </button>
                </form>
              )}
            </div>
            </Reveal>
          </div>
        </div>
      </section>

      <TrustSections
        lang={lang}
        teachers={teachers}
        testimonials={testimonials}
        faqs={faqs}
        siteSettings={siteSettings}
        onNavigate={onNavigate}
      />

      {/* Contact Section (যোগাযোগ) */}
      <section id="contact" className="scroll-mt-14 w-full relative overflow-hidden bg-gradient-to-b from-[#edf4ef] via-[#f4f8f4] to-[#edf4ef] py-12 sm:py-16 lg:py-20 border-t-[3px] border-[#036635]/20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 islamic-lattice-light opacity-85"
        />
        <div className="relative max-w-[1280px] mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-12 gap-10">
            <Reveal className="lg:col-span-5 space-y-6">
              <div>
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="inline-block w-6 h-[3px] rounded-full bg-gradient-to-r from-[#a80c24] to-[#ebb834]" />
                  <p className="text-[13.5px] font-bold text-[#a80c24]">
                    {t.contact.kicker}
                  </p>
                </div>
                <h2 className="text-[28px] sm:text-[32px] font-bold text-[#122119] leading-tight">
                  {t.contact.title}
                </h2>
                <p className="text-[15px] text-slate-600 mt-2 leading-relaxed">
                  {t.contact.subtitle}
                </p>
              </div>

              <div className="space-y-4 pt-2 text-[14.5px] text-slate-700">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#036635]/10 text-[#036635] flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-bold text-[#122119]">
                      {lang === 'en' ? 'Official Email' : 'অফিশিয়াল ইমেইল'}
                    </p>
                    <a
                      href={`mailto:${officialEmail}`}
                      className="text-slate-600 hover:text-[#036635] font-medium transition-colors break-all sm:break-normal"
                    >
                      {officialEmail}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#036635]/10 text-[#036635] flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div className="space-y-1.5">
                    <p className="font-bold text-[#122119]">
                      {lang === 'en'
                        ? 'Official Helpline & WhatsApp'
                        : 'অফিশিয়াল হেল্পলাইন ও হোয়াটসঅ্যাপ'}
                    </p>
                    <a
                      href={`tel:${helplineTel}`}
                      className="block text-[16px] font-bold text-[#024523] hover:text-[#a80c24] tabular-nums transition-colors"
                    >
                      {helplinePhone}
                    </a>
                    <p className="flex items-center gap-1.5 text-[13px] font-semibold text-[#024523]">
                      <Clock className="w-3.5 h-3.5 text-[#036635] shrink-0" />
                      <span>{supportHours}</span>
                    </p>
                    <a
                      href={`https://wa.me/${whatsappNumber}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 mt-1 px-4 py-1.5 rounded-full bg-[#1b8f4c] hover:bg-[#14743d] text-white text-[13px] font-bold transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      {lang === 'en' ? 'Chat on WhatsApp' : 'WhatsApp-এ মেসেজ দিন'}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#036635]/10 text-[#036635] flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-bold text-[#122119]">
                      {lang === 'en' ? 'Operations' : 'কার্যক্রম'}
                    </p>
                    <p className="text-slate-600">
                      {operationsText}
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={90} className="lg:col-span-7">
            <div className="card-islamic-hover bg-white/95 border border-emerald-900/12 border-t-[4px] border-t-[#ebb834] rounded-2xl p-5 sm:p-8 shadow-[0_14px_34px_-14px_rgba(2,69,35,0.18)]">
              {contactSent ? (
                <div className="py-8 text-center space-y-3">
                  <CheckCircle2 className="w-10 h-10 text-[#036635] mx-auto" />
                  <p className="text-[16px] font-bold text-[#122119]">
                    {t.contact.sentMsg}
                  </p>
                  <button
                    type="button"
                    onClick={() => setContactSent(false)}
                    className="px-5 py-2 rounded-full border border-emerald-900/20 text-sm font-semibold cursor-pointer"
                  >
                    {lang === 'en' ? 'Send Another Message' : 'আরেকটি বার্তা পাঠান'}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <input
                      type="text"
                      required
                      maxLength={FIELD_LIMITS.displayName}
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      placeholder={lang === 'en' ? 'Your Name *' : 'আপনার নাম *'}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#f8faf8] border border-slate-200 focus:border-[#036635] focus:outline-none text-[14.5px]"
                    />
                    <input
                      type="email"
                      required
                      maxLength={FIELD_LIMITS.email}
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      placeholder={lang === 'en' ? 'Email Address *' : 'ইমেইল ঠিকানা *'}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#f8faf8] border border-slate-200 focus:border-[#036635] focus:outline-none text-[14.5px]"
                    />
                  </div>
                  <input
                    type="tel"
                    maxLength={FIELD_LIMITS.phone}
                    value={contactPhone}
                    onChange={(e) => setContactPhone(e.target.value)}
                    placeholder={
                      lang === 'en'
                        ? 'WhatsApp / Mobile (Optional)'
                        : 'হোয়াটসঅ্যাপ / মোবাইল (ঐচ্ছিক)'
                    }
                    className="w-full px-4 py-2.5 rounded-xl bg-[#f8faf8] border border-slate-200 focus:border-[#036635] focus:outline-none text-[14.5px]"
                  />
                  <textarea
                    rows={4}
                    required
                    maxLength={FIELD_LIMITS.description}
                    value={contactMessage}
                    onChange={(e) => setContactMessage(e.target.value)}
                    placeholder={
                      lang === 'en' ? 'Write your question or message *' : 'আপনার প্রশ্ন বা বার্তা লিখুন *'
                    }
                    className="w-full px-4 py-2.5 rounded-xl bg-[#f8faf8] border border-slate-200 focus:border-[#036635] focus:outline-none text-[14.5px]"
                  />
                  {contactError && (
                    <p className="text-[13px] font-semibold text-[#a80c24]">{contactError}</p>
                  )}
                  <button
                    type="submit"
                    disabled={contactSending}
                    className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#036635] hover:bg-[#024523] text-white font-bold text-[14.5px] transition-colors cursor-pointer disabled:opacity-60"
                  >
                    <Send className="w-4 h-4" />
                    {user
                      ? contactSending
                        ? lang === 'en'
                          ? 'Sending...'
                          : 'পাঠানো হচ্ছে...'
                        : t.contact.sendBtn
                      : lang === 'en'
                      ? 'Sign In to Send Message'
                      : 'লগইন করে বার্তা পাঠান'}
                  </button>
                </form>
              )}
            </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Footer matching top bar forest emerald & gold accent */}
      <footer className="w-full relative overflow-hidden bg-gradient-to-b from-[#023b1e] via-[#024523] to-[#012814] text-white">
        <div className="w-full h-[3px] islamic-gold-stripe" aria-hidden="true" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 islamic-lattice-dark opacity-70"
        />
        <div className="relative max-w-[1280px] mx-auto px-4 sm:px-6 py-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 items-start pb-8 border-b border-white/15">
            <div className="sm:col-span-2 lg:col-span-5 space-y-3.5">
              <div className="bg-white rounded-xl px-3.5 py-2.5 inline-block max-w-full shadow-sm">
                <AcademyLogo className="w-full max-w-[300px] sm:max-w-[330px] h-auto" />
              </div>
              <p className="text-[13.5px] text-white/80 max-w-sm leading-relaxed">
                {footerNote}
              </p>
            </div>

            <div className="lg:col-span-4">
              <h4 className="text-[14px] font-bold text-[#ebb834] mb-3">
                {lang === 'en' ? 'Quick Links' : 'দ্রুত লিংক'}
              </h4>
              <div className="grid grid-cols-2 gap-y-2 text-[14px] text-white/85">
                {(['about', 'courses', 'routine', 'notices', 'admission', 'contact'] as const).map(
                  (id) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => onNavigate(id)}
                      className="text-left hover:text-[#f2be35] transition-colors cursor-pointer"
                    >
                      {t.nav[id]}
                    </button>
                  )
                )}
              </div>
            </div>

            <div className="lg:col-span-3">
              <h4 className="text-[14px] font-bold text-[#ebb834] mb-3">
                {lang === 'en' ? 'Student Portal' : 'শিক্ষার্থী পোর্টাল'}
              </h4>
              <div className="flex flex-col gap-2.5 items-start">
                <button
                  type="button"
                  onClick={() => (user ? onOpenPortal('student') : onOpenAuth())}
                  className="px-5 py-2 rounded-full bg-[#ebb834] hover:bg-[#d6a222] text-[#122119] font-bold text-[13.5px] cursor-pointer"
                >
                  {user ? t.dashboardBtn : t.loginBtn}
                </button>
                <div className="space-y-1.5 text-[13px] text-white/85 pt-1 leading-relaxed">
                  <p className="font-medium text-[#f5df98]">
                    {lang === 'en'
                      ? '“May every letter of the Holy Quran bring peace to the heart and light to life.”'
                      : lang === 'ar'
                      ? '«ليكن كل حرفٍ من القرآن الكريم طمأنينةً للقلب ونوراً للحياة.»'
                      : '“কুরআনের প্রতিটি হরফ যেন হয়ে ওঠে হৃদয়ের শান্তি ও জীবনের আলোকবর্তিকা।”'}
                  </p>
                  <p className="text-white/80">
                    {lang === 'en'
                      ? 'Build a brighter tomorrow through accurate recitation and timeless Islamic learning.'
                      : lang === 'ar'
                      ? 'نصنع معاً غداً مشرقاً بالتلاوة الصحيحة والتربية القرآنية الأصيلة.'
                      : 'সহিহ তিলাওয়াত ও দ্বীনি শিক্ষার মাধ্যমে গড়ে তুলুন সুন্দর ও আলোকিত আগামী।'}
                  </p>
                </div>

                {/* Social Icon Links: Facebook, Instagram, WhatsApp */}
                <div className="pt-2.5 flex items-center gap-2.5">
                  <a
                    href={facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                    title="Facebook"
                    className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#1877F2] border border-[#ebb834]/45 hover:border-[#1877F2] text-[#f5df98] hover:text-white flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5 shadow-xs"
                  >
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5.02 3.66 9.18 8.44 9.94v-7.03H7.9v-2.91h2.54V9.85c0-2.52 1.49-3.91 3.77-3.91 1.09 0 2.24.2 2.24.2v2.47h-1.26c-1.24 0-1.63.78-1.63 1.57v1.88h2.78l-.44 2.91h-2.34V22c4.78-.76 8.44-4.92 8.44-9.94z" />
                    </svg>
                  </a>

                  <a
                    href={instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    title="Instagram"
                    className="w-9 h-9 rounded-full bg-white/10 hover:bg-gradient-to-tr hover:from-[#f09433] hover:via-[#dc2743] hover:to-[#bc1888] border border-[#ebb834]/45 hover:border-transparent text-[#f5df98] hover:text-white flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5 shadow-xs"
                  >
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 1.366.062 2.633.334 3.608 1.308.975.975 1.247 2.242 1.308 3.608.058 1.266.07 1.646.07 4.85s-.012 3.584-.07 4.85c-.062 1.366-.334 2.633-1.308 3.608-.975.975-2.242 1.247-3.608 1.308-1.266.058-1.646.07-4.85.07s-3.584-.012-4.85-.07c-1.366-.062-2.633-.334-3.608-1.308-.975-.975-1.247-2.242-1.308-3.608C2.175 15.584 2.163 15.204 2.163 12s.012-3.584.07-4.85c.062-1.366.334-2.633 1.308-3.608.975-.975 2.242-1.247 3.608-1.308C8.416 2.175 8.796 2.163 12 2.163zm0 1.802c-3.149 0-3.522.012-4.765.069-1.08.05-1.666.23-2.057.382-.517.2-.886.44-1.273.828-.388.387-.627.756-.828 1.273-.152.39-.332.977-.382 2.057-.057 1.243-.069 1.616-.069 4.765s.012 3.522.069 4.765c.05 1.08.23 1.666.382 2.057.2.517.44.886.828 1.273.387.388.756.627 1.273.828.39.152.977.332 2.057.382 1.243.057 1.616.069 4.765.069s3.522-.012 4.765-.069c1.08-.05 1.666-.23 2.057-.382.517-.2.886-.44 1.273-.828.388-.387.627-.756.828-1.273.152-.39.332-.977.382-2.057.057-1.243.069-1.616.069-4.765s-.012-3.522-.069-4.765c-.05-1.08-.23-1.666-.382-2.057-.2-.517-.44-.886-.828-1.273a3.43 3.43 0 0 0-1.273-.828c-.39-.152-.977-.332-2.057-.382-1.243-.057-1.616-.069-4.765-.069zm0 3.063a4.972 4.972 0 1 1 0 9.944 4.972 4.972 0 0 1 0-9.944zm0 8.142a3.17 3.17 0 1 0 0-6.34 3.17 3.17 0 0 0 0 6.34zm6.332-8.338a1.162 1.162 0 1 1-2.324 0 1.162 1.162 0 0 1 2.324 0z" />
                    </svg>
                  </a>

                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="WhatsApp"
                    title="WhatsApp"
                    className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#25D366] border border-[#ebb834]/45 hover:border-[#25D366] text-[#f5df98] hover:text-white flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5 shadow-xs"
                  >
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm0 18.14c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.37c0-4.54 3.7-8.24 8.25-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.82c0 4.54-3.7 8.23-8.23 8.23zm4.52-6.16c-.25-.12-1.47-.72-1.69-.8-.23-.08-.39-.12-.56.12-.16.25-.64.8-.78.97-.15.16-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.38-1.72-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.13-.15.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.16 0-.43.06-.66.31-.22.25-.86.84-.86 2.05s.88 2.38 1 2.54c.12.17 1.73 2.64 4.19 3.7.59.25 1.04.4 1.4.52.59.18 1.12.16 1.54.1.47-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.1-.23-.16-.48-.29z" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-[13px] text-white/75">
            <p>{copyrightText}</p>
            <p className="font-english text-[11.5px] tracking-wider uppercase text-white/60">
              EASY LEARN QURAN BANGLADESH · EST 2020
            </p>
          </div>
        </div>
      </footer>

      {/* Course Detail Modal */}
      {detailCourse && (
        <div
          className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4"
          onClick={() => setDetailCourse(null)}
        >
          <div
            className="animate-modal-in bg-white rounded-2xl max-w-lg w-full p-6 sm:p-7 border border-emerald-900/15 border-t-[4px] border-t-[#ebb834] shadow-xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setDetailCourse(null)}
              className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-slate-100 text-slate-600 cursor-pointer"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
            <p className="text-[12.5px] font-bold text-[#a80c24] mb-1">
              {categoryLabels[detailCourse.category]}
            </p>
            <h3 className="text-[22px] font-bold text-[#122119] pr-8">
              {lang === 'en' ? detailCourse.titleEn : detailCourse.titleBn}
            </h3>
            {detailCourse.titleAr && (
              <p className="font-arabic text-[18px] text-[#036635] mt-1" dir="rtl">
                {detailCourse.titleAr}
              </p>
            )}
            <p className="text-[15px] text-slate-600 leading-relaxed mt-4">
              {lang === 'en'
                ? detailCourse.descriptionEn || detailCourse.descriptionBn
                : detailCourse.descriptionBn}
            </p>

            <div className="mt-5 p-4 rounded-xl bg-[#f3f8f4] border border-emerald-900/10 space-y-2.5 text-[14px]">
              <div className="flex justify-between gap-3">
                <span className="text-slate-500">
                  {lang === 'en' ? 'Class Format' : lang === 'ar' ? 'نظام الدراسة' : 'ক্লাসের ধরন'}
                </span>
                <span className="font-bold text-[#024523] text-right">
                  {lang === 'en'
                    ? '1-to-1 Live (1 Teacher, 1 Student)'
                    : lang === 'ar'
                    ? 'فردي مباشر (معلم واحد لطالب واحد)'
                    : '১-টু-১ লাইভ (১ জন শিক্ষক, ১ জন শিক্ষার্থী)'}
                </span>
              </div>
              <div className="flex justify-between gap-3">
                <span className="text-slate-500">{t.courses.instructor}</span>
                <span className="font-bold text-[#122119] text-right">
                  {detailCourse.batchType === 'female'
                    ? lang === 'en'
                      ? 'Qualified Muallimah (Assigned)'
                      : lang === 'ar'
                      ? 'معلمة مؤهلة ومجازة'
                      : 'যোগ্য মুয়াল্লিমা শিক্ষিকা (নির্ধারণযোগ্য)'
                    : lang === 'en'
                    ? 'Qualified Hafiz / Alim (Assigned)'
                    : lang === 'ar'
                    ? 'معلم حافظ ومؤهل'
                    : 'অভিজ্ঞ হাফেজ / আলেম উস্তায (নির্ধারণযোগ্য)'}
                </span>
              </div>
              <div className="flex justify-between gap-3">
                <span className="text-slate-500">{t.courses.schedule}</span>
                <span className="font-semibold text-right">
                  {lang === 'en'
                    ? 'Flexible — By Discussion (Any Country)'
                    : lang === 'ar'
                    ? 'بالتنسيق حسب توقيت بلدك'
                    : 'আলোচনা সাপেক্ষে (যেকোনো দেশের সময় অনুযায়ী)'}
                </span>
              </div>
              <div className="flex justify-between gap-3">
                <span className="text-slate-500">{t.courses.duration}</span>
                <span className="font-semibold text-right">{detailCourse.duration}</span>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setDetailCourse(null)}
                className="px-5 py-2.5 rounded-full border border-slate-200 text-slate-700 font-semibold text-[14px] cursor-pointer"
              >
                {lang === 'en' ? 'Close' : 'বন্ধ করুন'}
              </button>
              <button
                type="button"
                onClick={() => handleEnrollClick(detailCourse)}
                className="px-6 py-2.5 rounded-full bg-[#a50c24] hover:bg-[#88091c] text-white font-bold text-[14px] cursor-pointer"
              >
                {t.courses.enroll}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
