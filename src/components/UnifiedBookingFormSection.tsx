import React, { useEffect, useState } from 'react';
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { addDoc, collection, doc, serverTimestamp, setDoc } from 'firebase/firestore';
import {
  CalendarCheck,
  CheckCircle2,
  Eye,
  EyeOff,
  Globe,
  GraduationCap,
  Lock,
  MessageCircle,
  ShieldCheck,
  Video,
} from 'lucide-react';
import { ADMIN_EMAIL, auth, db } from '../firebase';
import { ACADEMY_WHATSAPP_RAW } from '../seo/routes';
import {
  EMAIL_REGEX,
  FIELD_LIMITS,
  type Course,
  type Language,
  type SiteSettings,
  type UserProfile,
} from '../types';
import { Reveal } from './Reveal';

export type BookingFormMode = 'trial' | 'admission';

interface UnifiedBookingFormSectionProps {
  initialMode: BookingFormMode;
  lang: Language;
  courses: Course[];
  siteSettings?: SiteSettings;
  user: UserProfile | null;
  selectedCourseId: string;
  onSelectCourseId: (courseId: string) => void;
  onOpenAuth: () => void;
  onOpenPortal: (tab?: 'student' | 'admin') => void;
}

const TIMEZONE_OPTIONS = [
  { value: 'Asia/Dhaka (GMT+6)', labelBn: 'বাংলাদেশ (GMT+6)', labelEn: 'Bangladesh (GMT+6)' },
  { value: 'Europe/London (GMT/BST)', labelBn: 'যুক্তরাজ্য — লন্ডন (GMT/BST)', labelEn: 'UK — London (GMT/BST)' },
  { value: 'Europe/Berlin (CET/CEST)', labelBn: 'ইউরোপ — CET/CEST', labelEn: 'Europe — CET/CEST' },
  { value: 'America/New_York (EST/EDT)', labelBn: 'যুক্তরাষ্ট্র / কানাডা ইস্ট (EST/EDT)', labelEn: 'USA / Canada East (EST/EDT)' },
  { value: 'America/Chicago (CST/CDT)', labelBn: 'যুক্তরাষ্ট্র সেন্ট্রাল (CST/CDT)', labelEn: 'USA Central (CST/CDT)' },
  { value: 'America/Los_Angeles (PST/PDT)', labelBn: 'যুক্তরাষ্ট্র ওয়েস্ট (PST/PDT)', labelEn: 'USA West (PST/PDT)' },
  { value: 'Asia/Riyadh (GMT+3)', labelBn: 'মধ্যপ্রাচ্য / সৌদি (GMT+3)', labelEn: 'Middle East / KSA (GMT+3)' },
  { value: 'Australia/Sydney (AEST)', labelBn: 'অস্ট্রেলিয়া (AEST)', labelEn: 'Australia (AEST)' },
];

const PREFERRED_TIME_OPTIONS = [
  { value: 'আলোচনা সাপেক্ষে নির্ধারণ করব', labelBn: 'আলোচনা সাপেক্ষে নির্ধারণ করব', labelEn: 'Decide by Discussion' },
  { value: 'যুক্তরাজ্য ও ইউরোপ সময়', labelBn: 'যুক্তরাজ্য ও ইউরোপ সময়', labelEn: 'UK & Europe Time' },
  { value: 'মধ্যপ্রাচ্য সময় (KSA/UAE/Qatar)', labelBn: 'মধ্যপ্রাচ্য সময় (KSA/UAE/Qatar)', labelEn: 'Middle East Time (KSA/UAE/Qatar)' },
  { value: 'আমেরিকা / কানাডা / অস্ট্রেলিয়া সময়', labelBn: 'আমেরিকা / কানাডা / অস্ট্রেলিয়া সময়', labelEn: 'USA / Canada / Australia Time' },
  { value: 'সকাল / ফজর পর (BST)', labelBn: 'সকাল / ফজর পর (BST)', labelEn: 'Morning / After Fajr (BST)' },
  { value: 'বিকাল (BST)', labelBn: 'বিকাল (BST)', labelEn: 'Afternoon (BST)' },
  { value: 'সন্ধ্যা / রাত (BST)', labelBn: 'সন্ধ্যা / রাত (BST)', labelEn: 'Evening / Night (BST)' },
];

export const UnifiedBookingFormSection: React.FC<UnifiedBookingFormSectionProps> = ({
  initialMode,
  lang,
  courses,
  siteSettings,
  user,
  selectedCourseId,
  onSelectCourseId,
  onOpenAuth,
  onOpenPortal,
}) => {
  const isEn = lang === 'en';
  const isTrial = initialMode === 'trial';
  const [mode, setMode] = useState<BookingFormMode>(initialMode);
  const whatsappNumber = (siteSettings?.whatsappNumber || ACADEMY_WHATSAPP_RAW).replace(
    /[^0-9]/g,
    ''
  );

  // Shared unified fields
  const [studentName, setStudentName] = useState(user?.displayName || '');
  const [guardianName, setGuardianName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState(user?.email || '');
  const [age, setAge] = useState('10');
  const [genderBatch, setGenderBatch] = useState<'male' | 'female' | 'kids'>('kids');
  const [country, setCountry] = useState('Bangladesh');
  const [timezone, setTimezone] = useState('Asia/Dhaka (GMT+6)');
  const [preferredTime, setPreferredTime] = useState(PREFERRED_TIME_OPTIONS[0].value);
  const [preferredDays, setPreferredDays] = useState('Sat – Wed');
  const [notes, setNotes] = useState('');

  // Admission-only account creation fields (when logged out)
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [accountExists, setAccountExists] = useState(false);

  // Submission feedback state
  const [submitting, setSubmitting] = useState(false);
  const [successMode, setSuccessMode] = useState<BookingFormMode | null>(null);
  const [bookingRef, setBookingRef] = useState('');
  const [error, setError] = useState('');

  // Keep mode in sync when navigating between /free-trial/ and /admission/
  useEffect(() => {
    setMode(initialMode);
    setSuccessMode(null);
    setError('');
    setAccountExists(false);
  }, [initialMode]);

  // Pre-fill name/email when user logs in
  useEffect(() => {
    if (user) {
      setStudentName((prev) => prev || user.displayName);
      setEmail((prev) => prev || user.email);
    }
  }, [user]);

  // Ensure a valid course is selected
  useEffect(() => {
    if (courses.length > 0 && !courses.some((c) => c.id === selectedCourseId)) {
      onSelectCourseId(courses[0].id);
    }
  }, [courses, selectedCourseId, onSelectCourseId]);

  const activeIsTrial = mode === 'trial';
  const sectionId = isTrial ? 'trial' : 'admission';

  const switchMode = (nextMode: BookingFormMode) => {
    if (nextMode === mode) return;
    setMode(nextMode);
    setError('');
    setAccountExists(false);
    setSuccessMode(null);
  };

  const resetForm = () => {
    setGuardianName('');
    setPhone('');
    setNotes('');
    setPassword('');
    setConfirmPassword('');
    setAccountExists(false);
    if (!user) {
      setStudentName('');
      setEmail('');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setAccountExists(false);
    setSuccessMode(null);

    const chosenCourse = courses.find((c) => c.id === selectedCourseId) || courses[0];
    if (!chosenCourse) {
      setError(
        isEn ? 'Please select a course.' : 'অনুগ্রহ করে একটি কোর্স নির্বাচন করুন।'
      );
      return;
    }

    const trimmedName = studentName.trim();
    const trimmedGuardian = guardianName.trim();
    const trimmedPhone = phone.trim();
    const trimmedEmail = email.trim().toLowerCase();
    const trimmedCountry = country.trim() || 'Bangladesh';
    const parsedAge = Number(age);

    if (!trimmedName || trimmedName.length > FIELD_LIMITS.displayName) {
      setError(
        isEn ? 'Please enter a valid student name.' : 'শিক্ষার্থীর সঠিক নাম লিখুন।'
      );
      return;
    }
    if (Number.isNaN(parsedAge) || parsedAge < 3 || parsedAge > 100) {
      setError(
        isEn ? 'Age must be between 3 and 100.' : 'বয়স ৩ থেকে ১০০ এর মধ্যে হতে হবে।'
      );
      return;
    }
    if (!trimmedPhone || trimmedPhone.length < 5) {
      setError(
        isEn
          ? 'Please enter a valid mobile / WhatsApp number.'
          : 'সঠিক মোবাইল / হোয়াটসঅ্যাপ নম্বর দিন।'
      );
      return;
    }
    if (!EMAIL_REGEX.test(trimmedEmail)) {
      setError(
        isEn ? 'Please enter a valid email address.' : 'সঠিক ইমেইল ঠিকানা লিখুন।'
      );
      return;
    }

    if (activeIsTrial) {
      const generatedRef = `ELQ-TR-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
      const combinedNotes = [
        `Ref: ${generatedRef}`,
        trimmedGuardian ? `Guardian: ${trimmedGuardian}` : '',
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
          courseId: chosenCourse.id,
          courseTitle: (chosenCourse.titleBn || 'কুরআন শিক্ষা').slice(0, FIELD_LIMITS.title),
          preferredTime: (preferredTime.trim() || 'আলোচনা সাপেক্ষে').slice(0, 80),
          notes: combinedNotes,
          status: 'pending',
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        setBookingRef(generatedRef);
        setSuccessMode('trial');
        resetForm();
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
      return;
    }

    // Online Admission Mode
    if (!user) {
      if (trimmedEmail === ADMIN_EMAIL.toLowerCase()) {
        setError(
          isEn
            ? 'This email belongs to the academy admin. Please sign in through the Admin panel.'
            : 'এই ইমেইলটি একাডেমির অ্যাডমিন অ্যাকাউন্টের জন্য সংরক্ষিত। অ্যাডমিন প্যানেল থেকে লগইন করুন।'
        );
        return;
      }
      if (password.length < 6) {
        setError(
          isEn
            ? 'Password must be at least 6 characters long.'
            : 'অ্যাকাউন্টের পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে।'
        );
        return;
      }
      if (password !== confirmPassword) {
        setError(
          isEn
            ? 'Passwords do not match. Please re-enter carefully.'
            : 'দুটি পাসওয়ার্ড মেলেনি। অনুগ্রহ করে পুনরায় সঠিকভাবে লিখুন।'
        );
        return;
      }
    }

    const combinedAdmissionNotes = [
      timezone.trim() ? `Timezone: ${timezone.trim()}` : '',
      preferredDays.trim() ? `Days: ${preferredDays.trim()}` : '',
      notes.trim(),
    ]
      .filter(Boolean)
      .join(' | ')
      .slice(0, FIELD_LIMITS.notes);

    setSubmitting(true);
    let activeUid = user?.uid || auth.currentUser?.uid || '';
    let createdNewAccount = false;

    try {
      if (!activeUid) {
        const cred = await createUserWithEmailAndPassword(auth, trimmedEmail, password);
        createdNewAccount = true;
        activeUid = cred.user.uid;
        await updateProfile(cred.user, {
          displayName: trimmedName.slice(0, FIELD_LIMITS.displayName),
        });
        const authEmail = (cred.user.email || trimmedEmail).toLowerCase();
        await setDoc(doc(db, 'users', cred.user.uid), {
          uid: cred.user.uid,
          displayName: trimmedName.slice(0, FIELD_LIMITS.displayName),
          email: authEmail.slice(0, FIELD_LIMITS.email),
          photoURL: '',
          role: 'student',
          country: trimmedCountry.slice(0, FIELD_LIMITS.country),
          phone: trimmedPhone.slice(0, FIELD_LIMITS.phone),
          courseId: chosenCourse.id,
          courseTitle: chosenCourse.titleBn.slice(0, FIELD_LIMITS.title),
          accountStatus: 'active',
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }

      await addDoc(collection(db, 'admissions'), {
        applicantUid: activeUid,
        studentName: trimmedName.slice(0, FIELD_LIMITS.displayName),
        guardianName: trimmedGuardian.slice(0, FIELD_LIMITS.displayName),
        age: parsedAge,
        genderBatch,
        country: trimmedCountry.slice(0, FIELD_LIMITS.country),
        phone: trimmedPhone.slice(0, FIELD_LIMITS.phone),
        email: trimmedEmail.slice(0, FIELD_LIMITS.email),
        courseId: chosenCourse.id,
        courseTitle: chosenCourse.titleBn.slice(0, FIELD_LIMITS.title),
        preferredTime: (preferredTime.trim() || 'আলোচনা সাপেক্ষে').slice(0, 80),
        notes: combinedAdmissionNotes,
        status: 'pending',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      setSuccessMode('admission');
      resetForm();
    } catch (err) {
      const code =
        typeof err === 'object' && err !== null && 'code' in err
          ? String((err as { code?: unknown }).code || '')
          : '';
      if (code === 'auth/email-already-in-use') {
        setAccountExists(true);
        setError(
          isEn
            ? 'An account with this email already exists. Please sign in to submit your application.'
            : 'এই ইমেইল দিয়ে ইতিমধ্যে একটি অ্যাকাউন্ট তৈরি আছে। আবেদন জমা দিতে অনুগ্রহ করে লগইন করুন।'
        );
      } else if (code === 'auth/weak-password') {
        setError(
          isEn
            ? 'Password is too weak. Please use at least 6 characters.'
            : 'পাসওয়ার্ডটি দুর্বল। অনুগ্রহ করে কমপক্ষে ৬ অক্ষরের পাসওয়ার্ড দিন।'
        );
      } else if (code === 'auth/invalid-email') {
        setError(
          isEn
            ? 'Invalid email format. Please check your email address.'
            : 'ইমেইল ঠিকানার ফরম্যাট সঠিক নয়।'
        );
      } else if (code === 'auth/operation-not-allowed') {
        setError(
          isEn
            ? 'Email/Password registration is currently disabled. Please contact us on WhatsApp.'
            : 'ইমেইল ও পাসওয়ার্ড রেজিস্ট্রেশন বর্তমানে বন্ধ আছে। অনুগ্রহ করে হোয়াটসঅ্যাপে যোগাযোগ করুন।'
        );
      } else if (code === 'auth/network-request-failed') {
        setError(
          isEn
            ? 'Network error. Please check your internet connection and try again.'
            : 'ইন্টারনেট সংযোগে সমস্যা হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।'
        );
      } else if (createdNewAccount) {
        setPassword('');
        setConfirmPassword('');
        setError(
          isEn
            ? 'Your student account was created and signed in, but submitting the application failed. Please click submit again.'
            : 'আপনার শিক্ষার্থী অ্যাকাউন্ট তৈরি ও লগইন হয়েছে, তবে আবেদনটি জমা হয়নি। অনুগ্রহ করে আবার জমা দিন বাটনে ক্লিক করুন।'
        );
      } else {
        console.error('Admission submission error:', err);
        setError(
          isEn
            ? 'Could not submit your application right now. Please try again or contact us on WhatsApp.'
            : 'আবেদন জমা দেওয়া যায়নি। অনুগ্রহ করে পুনরায় চেষ্টা করুন অথবা হোয়াটসঅ্যাপে যোগাযোগ করুন।'
        );
      }
    } finally {
      setSubmitting(false);
    }
  };

  const inputCls =
    'w-full px-4 py-2.5 rounded-xl bg-[#F8FAF7] border border-slate-200 focus:border-[#064E3B] focus:bg-white focus:outline-none text-[14.5px] text-[#25352E] transition-colors';

  return (
    <section
      id={sectionId}
      className="scroll-mt-14 w-full relative overflow-hidden bg-gradient-to-b from-white via-[#F8FAF7] to-white py-12 sm:py-16 lg:py-20 border-b border-emerald-900/10"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 islamic-lattice-light opacity-55"
      />
      <div className="relative max-w-[1280px] mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Unified Academy Card */}
          <Reveal variant="left" className="lg:col-span-5">
            <div className="relative overflow-hidden islamic-emerald-royal text-white rounded-2xl border border-[#D4AF37]/35 border-t-[3px] border-t-[#D4AF37] p-5 sm:p-8 shadow-[0_18px_38px_-14px_rgba(11,61,46,0.4)]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 islamic-lattice-dark opacity-70"
              />
              <div
                aria-hidden="true"
                className="islamic-ambient-glow -right-14 -bottom-14 w-56 h-56"
              />
              <div className="relative">
                <p className="text-[13px] font-semibold text-[#E9D8A6] mb-2">
                  {activeIsTrial
                    ? isEn
                      ? '3 Days Free Trial Class'
                      : '৩ দিনের ফ্রি ট্রায়াল ক্লাস'
                    : isEn
                    ? 'Online Student Admission'
                    : 'অনলাইন ভর্তি আবেদন'}
                </p>
                <h2 className="text-[28px] sm:text-[32px] font-bold leading-tight [text-wrap:balance]">
                  {activeIsTrial
                    ? isEn
                      ? 'Book a 3 Days Free Trial Class before enrolling'
                      : 'ভর্তির আগে ৩ দিনের ফ্রি ট্রায়াল ক্লাস করে দেখুন'
                    : isEn
                    ? 'Complete your online admission & student account'
                    : 'অনলাইন ভর্তি ও স্টুডেন্ট প্যানেল অ্যাকাউন্ট তৈরি'}
                </h2>
                <p className="text-[15px] text-white/85 leading-[1.7] mt-4">
                  {activeIsTrial
                    ? isEn
                      ? 'No login or payment required. Meet your instructor, test audio/video quality, get a recitation level assessment, and choose a convenient schedule.'
                      : 'কোনো লগইন বা ফি ছাড়াই সরাসরি ৩ দিনের ফ্রি ট্রায়াল ক্লাসের সময় বুক করুন। শিক্ষক ও পাঠদান পদ্ধতি দেখে নিশ্চিন্তে ভর্তির সিদ্ধান্ত নিন।'
                    : isEn
                    ? 'Apply for regular 1-to-1 live Quran classes. Your student dashboard account will be ready right after submitting.'
                    : 'নিয়মিত ১-টু-১ লাইভ কুরআন ক্লাসে ভর্তি হোন। আবেদন জমা দেওয়ার সাথে সাথেই স্টুডেন্ট ড্যাশবোর্ডে ক্লাস ও অগ্রগতি দেখতে পারবেন।'}
                </p>

                <ul className="mt-7 space-y-3.5 text-[14.5px] text-white/95">
                  <li className="flex items-start gap-2.5">
                    <ShieldCheck className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />
                    <span>
                      {isEn
                        ? 'Separate qualified teachers for brothers, sisters, and children.'
                        : 'ছেলে, মেয়ে এবং শিশুদের জন্য সম্পূর্ণ পৃথক ব্যাচ ও অভিজ্ঞ শিক্ষক।'}
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Video className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />
                    <span>
                      {activeIsTrial
                        ? isEn
                          ? '30-minute private live session per class with level assessment.'
                          : 'প্রতিটি সেশন ৩০ মিনিটের ব্যক্তিগত ১-টু-১ লাইভ ক্লাস ও তিলাওয়াত মূল্যায়ন।'
                        : isEn
                        ? 'Regular 1-to-1 live classes with weekly evaluation reports.'
                        : 'ভর্তির পর নিয়মিত লাইভ ক্লাস ও সাপ্তাহিক মূল্যায়ন রিপোর্ট।'}
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Globe className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />
                    <span>
                      {isEn
                        ? 'Flexible schedule across UK, Europe, Middle East, USA, Canada & Bangladesh.'
                        : 'যুক্তরাজ্য, ইউরোপ, মধ্যপ্রাচ্য, আমেরিকা, কানাডা ও বাংলাদেশসহ ২৫+ দেশের সুবিধাজনক সময়।'}
                    </span>
                  </li>
                </ul>

                <div className="mt-7 flex flex-col gap-2.5">
                  <a
                    href={`https://wa.me/${whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 w-full py-2.5 rounded-full bg-[#1b8f4c] hover:bg-[#14743d] text-white font-bold text-[14px] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    {isEn ? 'Quick Contact on WhatsApp' : 'WhatsApp-এ দ্রুত যোগাযোগ / বুকিং'}
                  </a>

                  {user && (
                    <button
                      type="button"
                      onClick={() => onOpenPortal('student')}
                      className="w-full py-2.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/30 text-white font-semibold text-[14px] transition-colors cursor-pointer"
                    >
                      {isEn
                        ? 'View My Previous Applications'
                        : 'আমার পূর্বের আবেদনসমূহ দেখুন'}
                    </button>
                  )}
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right Unified Form Card */}
          <Reveal variant="right" delay={90} className="lg:col-span-7">
            <div className="bg-white border border-emerald-900/12 border-t-[3px] border-t-[#D4AF37] rounded-2xl p-5 sm:p-8 shadow-[0_14px_34px_-14px_rgba(11,61,46,0.18)]">
              {/* Unified Mode Switcher */}
              <div
                role="tablist"
                aria-label={isEn ? 'Choose application type' : 'আবেদনের ধরন নির্বাচন করুন'}
                className="grid grid-cols-2 gap-1.5 p-1.5 rounded-xl bg-[#EAF3EE] border border-emerald-900/10 mb-6"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeIsTrial}
                  onClick={() => switchMode('trial')}
                  className={`flex items-center justify-center gap-2 px-3 py-2.5 rounded-lg text-[13.5px] sm:text-[14px] font-bold transition-all cursor-pointer ${
                    activeIsTrial
                      ? 'bg-[#064E3B] text-white shadow-sm'
                      : 'text-[#25352E] hover:bg-white/80'
                  }`}
                >
                  <CalendarCheck className="w-4 h-4 shrink-0" />
                  <span>{isEn ? '3 Days Free Trial' : '৩ দিনের ফ্রি ট্রায়াল'}</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={!activeIsTrial}
                  onClick={() => switchMode('admission')}
                  className={`flex items-center justify-center gap-2 px-3 py-2.5 rounded-lg text-[13.5px] sm:text-[14px] font-bold transition-all cursor-pointer ${
                    !activeIsTrial
                      ? 'bg-[#a50c24] text-white shadow-sm'
                      : 'text-[#25352E] hover:bg-white/80'
                  }`}
                >
                  <GraduationCap className="w-4 h-4 shrink-0" />
                  <span>{isEn ? 'Online Admission' : 'অনলাইন ভর্তি'}</span>
                </button>
              </div>

              {successMode ? (
                <div className="py-10 text-center space-y-4">
                  <div className="w-14 h-14 rounded-full bg-[#EAF3EE] text-[#064E3B] flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-[22px] font-bold text-[#25352E]">
                    {successMode === 'trial'
                      ? isEn
                        ? 'Trial Request Received!'
                        : 'আলহামদুলিল্লাহ! ফ্রি ট্রায়াল অনুরোধ গৃহীত হয়েছে'
                      : isEn
                      ? 'Application Submitted Successfully!'
                      : 'আলহামদুলিল্লাহ! আপনার ভর্তি আবেদন গৃহীত হয়েছে'}
                  </h3>
                  {successMode === 'trial' && bookingRef && (
                    <p className="inline-block px-4 py-1.5 rounded-full bg-[#EAF3EE] border border-[#064E3B]/20 text-[#0B3D2E] font-bold text-[13.5px] tabular-nums">
                      {isEn ? `Booking Reference: ${bookingRef}` : `বুকিং রেফারেন্স: ${bookingRef}`}
                    </p>
                  )}
                  <p className="text-[14.5px] text-slate-600 max-w-md mx-auto leading-relaxed">
                    {successMode === 'trial'
                      ? isEn
                        ? 'Our admin team will contact you via WhatsApp or email shortly to confirm your teacher and 3 Days Free Trial Class schedule.'
                        : 'আমাদের এডমিন টিম শীঘ্রই হোয়াটসঅ্যাপ বা ইমেইলে যোগাযোগ করে শিক্ষক ও ৩ দিনের ফ্রি ট্রায়াল ক্লাসের সময় নিশ্চিত করবেন, ইনশাআল্লাহ।'
                      : isEn
                      ? 'Your application is saved under pending status. You can track approval and student ID details from your Student Dashboard.'
                      : 'আপনার আবেদনটি সংরক্ষিত হয়েছে। স্টুডেন্ট ড্যাশবোর্ড থেকে অনুমোদনের অবস্থা ও শিক্ষার্থী আইডি দেখতে পারবেন।'}
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                    {successMode === 'admission' ? (
                      <button
                        type="button"
                        onClick={() => onOpenPortal('student')}
                        className="px-6 py-2.5 rounded-full bg-[#064E3B] text-white font-bold text-[14px] hover:bg-[#0B3D2E] cursor-pointer transition-colors"
                      >
                        {isEn ? 'View in Dashboard' : 'ড্যাশবোর্ডে দেখুন'}
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => switchMode('admission')}
                        className="px-6 py-2.5 rounded-full bg-[#a50c24] text-white font-bold text-[14px] hover:bg-[#88091c] cursor-pointer transition-colors"
                      >
                        {isEn ? 'Proceed to Full Admission' : 'সরাসরি অনলাইন ভর্তি হোন'}
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => setSuccessMode(null)}
                      className="px-6 py-2.5 rounded-full border border-emerald-900/20 text-[#25352E] font-semibold text-[14px] hover:border-[#064E3B] cursor-pointer transition-colors"
                    >
                      {isEn ? 'Submit Another Request' : 'নতুন আবেদন / বুকিং করুন'}
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Small mode info bar */}
                  <div
                    className={`p-3.5 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 ${
                      activeIsTrial
                        ? 'bg-[#EAF3EE]/70 border-[#064E3B]/20'
                        : 'bg-[#a50c24]/[0.04] border-[#a50c24]/20'
                    }`}
                  >
                    <p className="text-[13px] font-medium text-[#25352E]">
                      {activeIsTrial
                        ? isEn
                          ? '3 Days Free Trial Class requires no password or payment — just fill out the details below.'
                          : '৩ দিনের ফ্রি ট্রায়াল ক্লাস বুকিংয়ে কোনো লগইন বা ফি লাগবে না — নিচের তথ্য পূরণ করে জমা দিন।'
                        : user
                        ? isEn
                          ? `Applying as ${user.displayName} (${user.email})`
                          : `${user.displayName} (${user.email}) হিসেবে ভর্তি আবেদন জমা দিচ্ছেন।`
                        : isEn
                        ? 'Online Admission creates your Student Dashboard account immediately.'
                        : 'অনলাইন ভর্তিতে আবেদন জমা দিলেই আপনার স্টুডেন্ট ড্যাশবোর্ড অ্যাকাউন্ট তৈরি হয়ে যাবে।'}
                    </p>
                    {!activeIsTrial && !user && (
                      <button
                        type="button"
                        onClick={onOpenAuth}
                        className="px-3.5 py-1.5 rounded-full bg-white border border-[#064E3B]/30 text-[#064E3B] hover:bg-[#064E3B] hover:text-white transition-colors text-[12px] font-bold whitespace-nowrap cursor-pointer shrink-0"
                      >
                        {isEn ? 'Already have an account?' : 'অ্যাকাউন্ট আছে? লগইন'}
                      </button>
                    )}
                  </div>

                  {/* Row 1: Name & Guardian */}
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="booking-student-name" className="block text-[13px] font-semibold text-slate-700 mb-1">
                        {isEn ? 'Student Full Name *' : 'শিক্ষার্থীর পূর্ণ নাম *'}
                      </label>
                      <input
                        id="booking-student-name"
                        type="text"
                        required
                        maxLength={FIELD_LIMITS.displayName}
                        value={studentName}
                        onChange={(e) => setStudentName(e.target.value)}
                        placeholder={isEn ? 'e.g. Muhammad Tanvir' : 'যেমন: মুহাম্মদ তানভীর'}
                        className={inputCls}
                      />
                    </div>
                    <div>
                      <label htmlFor="booking-guardian-name" className="block text-[13px] font-semibold text-slate-700 mb-1">
                        {isEn
                          ? 'Guardian Name (For Children)'
                          : 'অভিভাবকের নাম (শিশুদের ক্ষেত্রে)'}
                      </label>
                      <input
                        id="booking-guardian-name"
                        type="text"
                        maxLength={FIELD_LIMITS.displayName}
                        value={guardianName}
                        onChange={(e) => setGuardianName(e.target.value)}
                        placeholder={isEn ? 'Parent / Guardian name' : 'পিতা/মাতার নাম'}
                        className={inputCls}
                      />
                    </div>
                  </div>

                  {/* Row 2: Phone & Email */}
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="booking-phone" className="block text-[13px] font-semibold text-slate-700 mb-1">
                        {isEn
                          ? 'Mobile / WhatsApp Number *'
                          : 'মোবাইল / হোয়াটসঅ্যাপ নম্বর *'}
                      </label>
                      <input
                        id="booking-phone"
                        type="tel"
                        required
                        maxLength={FIELD_LIMITS.phone}
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+880 1XXXXXXXXX"
                        className={`${inputCls} tabular-nums`}
                      />
                    </div>
                    <div>
                      <label htmlFor="booking-email" className="block text-[13px] font-semibold text-slate-700 mb-1">
                        {isEn ? 'Email Address *' : 'ইমেইল ঠিকানা *'}
                      </label>
                      <input
                        id="booking-email"
                        type="email"
                        required
                        maxLength={FIELD_LIMITS.email}
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (accountExists) setAccountExists(false);
                        }}
                        placeholder="example@gmail.com"
                        className={inputCls}
                      />
                    </div>
                  </div>

                  {/* Row 3: Age, Batch, Country */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
                    <div>
                      <label htmlFor="booking-age" className="block text-[13px] font-semibold text-slate-700 mb-1">
                        {isEn ? 'Age *' : 'বয়স *'}
                      </label>
                      <input
                        id="booking-age"
                        type="number"
                        min={3}
                        max={100}
                        required
                        value={age}
                        onChange={(e) => setAge(e.target.value)}
                        className={`${inputCls} tabular-nums`}
                      />
                    </div>
                    <div>
                      <label htmlFor="booking-gender-batch" className="block text-[13px] font-semibold text-slate-700 mb-1">
                        {isEn ? 'Batch / Category *' : 'ব্যাচ বিভাগ *'}
                      </label>
                      <select
                        id="booking-gender-batch"
                        value={genderBatch}
                        onChange={(e) =>
                          setGenderBatch(e.target.value as 'male' | 'female' | 'kids')
                        }
                        className={inputCls}
                      >
                        <option value="kids">
                          {isEn ? 'Kids & Teens' : 'শিশু-কিশোর ব্যাচ'}
                        </option>
                        <option value="male">
                          {isEn ? 'Brothers (Male)' : 'ছেলে / ভাইদের ব্যাচ'}
                        </option>
                        <option value="female">
                          {isEn ? 'Sisters (Female)' : 'মেয়ে / বোনদের ব্যাচ'}
                        </option>
                      </select>
                    </div>
                    <div className="col-span-2 sm:col-span-1">
                      <label htmlFor="booking-country" className="block text-[13px] font-semibold text-slate-700 mb-1">
                        {isEn ? 'Country *' : 'দেশ *'}
                      </label>
                      <input
                        id="booking-country"
                        type="text"
                        required
                        maxLength={FIELD_LIMITS.country}
                        value={country}
                        onChange={(e) => setCountry(e.target.value)}
                        placeholder="UK / USA / Bangladesh"
                        className={inputCls}
                      />
                    </div>
                  </div>

                  {/* Row 4: Course & Timezone */}
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="booking-course" className="block text-[13px] font-semibold text-slate-700 mb-1">
                        {isEn ? 'Select Course *' : 'কোর্স নির্বাচন করুন *'}
                      </label>
                      <select
                        id="booking-course"
                        value={selectedCourseId || courses[0]?.id || ''}
                        onChange={(e) => onSelectCourseId(e.target.value)}
                        className={inputCls}
                      >
                        {courses.map((c) => (
                          <option key={c.id} value={c.id}>
                            {isEn ? c.titleEn : c.titleBn}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="booking-timezone" className="block text-[13px] font-semibold text-slate-700 mb-1">
                        {isEn ? 'Time Zone' : 'টাইম জোন'}
                      </label>
                      <select
                        id="booking-timezone"
                        value={timezone}
                        onChange={(e) => setTimezone(e.target.value)}
                        className={inputCls}
                      >
                        {TIMEZONE_OPTIONS.map((tz) => (
                          <option key={tz.value} value={tz.value}>
                            {isEn ? tz.labelEn : tz.labelBn}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Row 5: Preferred Time & Days */}
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="booking-preferred-time" className="block text-[13px] font-semibold text-slate-700 mb-1">
                        {isEn ? 'Preferred Class Time *' : 'পছন্দের ক্লাস সময় *'}
                      </label>
                      <select
                        id="booking-preferred-time"
                        value={preferredTime}
                        onChange={(e) => setPreferredTime(e.target.value)}
                        className={inputCls}
                      >
                        {PREFERRED_TIME_OPTIONS.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {isEn ? opt.labelEn : opt.labelBn}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="booking-preferred-days" className="block text-[13px] font-semibold text-slate-700 mb-1">
                        {isEn ? 'Preferred Class Days' : 'পছন্দের ক্লাসের দিনসমূহ'}
                      </label>
                      <input
                        id="booking-preferred-days"
                        type="text"
                        maxLength={80}
                        value={preferredDays}
                        onChange={(e) => setPreferredDays(e.target.value)}
                        placeholder={
                          isEn
                            ? 'e.g. Mon, Wed, Fri or Sat – Wed'
                            : 'যেমন: শনি–বুধ বা সোম, বুধ, শুক্র'
                        }
                        className={inputCls}
                      />
                    </div>
                  </div>

                  {/* Admission-only account password block */}
                  {!activeIsTrial && !user && (
                    <div className="p-4 rounded-xl bg-[#EAF3EE]/70 border border-[#064E3B]/20 space-y-3">
                      <div className="flex items-center gap-2">
                        <Lock className="w-4 h-4 text-[#064E3B] shrink-0" />
                        <p className="text-[13.5px] font-bold text-[#0B3D2E]">
                          {isEn
                            ? 'Create Student Panel Password'
                            : 'স্টুডেন্ট প্যানেল অ্যাকাউন্ট তৈরি (পাসওয়ার্ড)'}
                        </p>
                      </div>
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="booking-password" className="block text-[13px] font-semibold text-slate-700 mb-1">
                            {isEn ? 'Password (min 6 chars) *' : 'পাসওয়ার্ড (কমপক্ষে ৬ অক্ষর) *'}
                          </label>
                          <div className="relative">
                            <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                            <input
                              id="booking-password"
                              type={showPass ? 'text' : 'password'}
                              required
                              minLength={6}
                              autoComplete="new-password"
                              value={password}
                              onChange={(e) => setPassword(e.target.value)}
                              placeholder={isEn ? 'Enter a password' : 'একটি পাসওয়ার্ড দিন'}
                              className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-white border border-slate-200 focus:border-[#064E3B] focus:outline-none text-[14.5px]"
                            />
                            <button
                              type="button"
                              onClick={() => setShowPass((prev) => !prev)}
                              className="p-1 text-slate-400 hover:text-slate-700 absolute right-2.5 top-1/2 -translate-y-1/2 cursor-pointer"
                              aria-label={showPass ? 'Hide password' : 'Show password'}
                            >
                              {showPass ? (
                                <EyeOff className="w-4 h-4" />
                              ) : (
                                <Eye className="w-4 h-4" />
                              )}
                            </button>
                          </div>
                        </div>
                        <div>
                          <label htmlFor="booking-confirm-password" className="block text-[13px] font-semibold text-slate-700 mb-1">
                            {isEn ? 'Confirm Password *' : 'পাসওয়ার্ড নিশ্চিত করুন *'}
                          </label>
                          <div className="relative">
                            <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                            <input
                              id="booking-confirm-password"
                              type={showPass ? 'text' : 'password'}
                              required
                              minLength={6}
                              autoComplete="new-password"
                              value={confirmPassword}
                              onChange={(e) => setConfirmPassword(e.target.value)}
                              placeholder={isEn ? 'Re-enter password' : 'পাসওয়ার্ডটি পুনরায় লিখুন'}
                              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-slate-200 focus:border-[#064E3B] focus:outline-none text-[14.5px]"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Row 6: Notes */}
                  <div>
                    <label htmlFor="booking-notes" className="block text-[13px] font-semibold text-slate-700 mb-1">
                      {isEn
                        ? 'Previous Quran Experience / Short Note (Optional)'
                        : 'পূর্বের কুরআন শিক্ষার অভিজ্ঞতা / মন্তব্য (ঐচ্ছিক)'}
                    </label>
                    <textarea
                      id="booking-notes"
                      rows={3}
                      maxLength={FIELD_LIMITS.notes}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder={
                        isEn
                          ? 'Mention current reading level or any special details...'
                          : 'বর্তমান পড়াশোনার অবস্থা বা বিশেষ কোনো তথ্য থাকলে লিখুন...'
                      }
                      className={inputCls}
                    />
                  </div>

                  {error && (
                    <div className="p-3 rounded-xl bg-[#a80c24]/[0.07] border border-[#a80c24]/25 flex flex-wrap items-center justify-between gap-2">
                      <p className="text-[13.5px] font-semibold text-[#a80c24]">{error}</p>
                      {accountExists && (
                        <button
                          type="button"
                          onClick={onOpenAuth}
                          className="px-4 py-1.5 rounded-full bg-[#064E3B] hover:bg-[#0B3D2E] text-white text-[12.5px] font-bold whitespace-nowrap cursor-pointer shrink-0 transition-colors"
                        >
                          {isEn ? 'Sign In Now' : 'এখনই লগইন করুন'}
                        </button>
                      )}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full text-white font-bold text-[15px] shadow-sm transition-colors cursor-pointer disabled:opacity-60 ${
                      activeIsTrial
                        ? 'bg-[#064E3B] hover:bg-[#0B3D2E]'
                        : 'bg-[#a50c24] hover:bg-[#88091c]'
                    }`}
                  >
                    {activeIsTrial ? (
                      <CalendarCheck className="w-5 h-5" />
                    ) : (
                      <GraduationCap className="w-5 h-5" />
                    )}
                    {submitting
                      ? activeIsTrial
                        ? isEn
                          ? 'Submitting...'
                          : 'জমা হচ্ছে...'
                        : user
                        ? isEn
                          ? 'Submitting...'
                          : 'জমা হচ্ছে...'
                        : isEn
                        ? 'Creating account & submitting...'
                        : 'অ্যাকাউন্ট তৈরি ও জমা হচ্ছে...'
                      : activeIsTrial
                      ? isEn
                        ? 'Book 3 Days Free Trial Class'
                        : '৩ দিনের ফ্রি ট্রায়াল ক্লাস বুক করুন'
                      : user
                      ? isEn
                        ? 'Submit Admission Application'
                        : 'ভর্তি আবেদন জমা দিন'
                      : isEn
                      ? 'Create Account & Submit Admission'
                      : 'অ্যাকাউন্ট তৈরি ও আবেদন জমা দিন'}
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
