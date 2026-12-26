import React, { useState } from 'react';
import {
  sendEmailVerification,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
} from 'firebase/auth';
import {
  AlertCircle,
  Eye,
  EyeOff,
  GraduationCap,
  KeyRound,
  Lock,
  Mail,
  ShieldCheck,
  User,
  X,
} from 'lucide-react';
import {
  ADMIN_EMAIL,
  auth,
  normalizeStudentId,
  studentIdToEmail,
} from '../firebase';
import { AcademyLogo } from './AcademyLogo';
import type { Language } from '../types';

interface AuthModalProps {
  lang: Language;
  initialMode?: 'student' | 'admin';
  onClose: () => void;
  onSuccess: (mode: 'student' | 'admin') => void;
  onGoToAdmission?: () => void;
}

function getAuthErrorMessage(err: unknown, lang: Language, isStudent: boolean): string {
  const code =
    typeof err === 'object' && err !== null && 'code' in err
      ? String((err as { code?: unknown }).code || '')
      : '';

  switch (code) {
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
      if (isStudent) {
        return lang === 'en'
          ? 'Invalid email / User ID or password. Please check your details and try again.'
          : 'ইমেইল / ইউজার আইডি অথবা পাসওয়ার্ড সঠিক নয়। অনুগ্রহ করে সঠিক তথ্য দিয়ে পুনরায় চেষ্টা করুন।';
      }
      return lang === 'en'
        ? 'Incorrect admin email or password. Please verify and try again.'
        : 'এডমিন ইমেইল অথবা পাসওয়ার্ড সঠিক নয়। অনুগ্রহ করে সঠিক তথ্য দিয়ে পুনরায় চেষ্টা করুন।';
    case 'auth/email-already-in-use':
      return lang === 'en'
        ? 'This email is already registered. Please sign in.'
        : 'এই ইমেইলটি ইতিমধ্যে নিবন্ধিত আছে। অনুগ্রহ করে সাইন ইন করুন।';
    case 'auth/weak-password':
      return lang === 'en'
        ? 'Password must be at least 6 characters long.'
        : 'পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে।';
    case 'auth/invalid-email':
      return lang === 'en'
        ? isStudent
          ? 'Please enter a valid email address or Student User ID (letters, numbers, - or _).'
          : 'Please enter a valid email address.'
        : isStudent
        ? 'সঠিক ইমেইল ঠিকানা অথবা ইউজার আইডি লিখুন (ইংরেজি অক্ষর, সংখ্যা, - বা _)।'
        : 'সঠিক ইমেইল ঠিকানা লিখুন।';
    case 'auth/too-many-requests':
      return lang === 'en'
        ? 'Too many attempts. Please wait a few minutes and try again.'
        : 'অতিরিক্ত ভুল চেষ্টার কারণে সাময়িকভাবে বন্ধ রয়েছে। কিছুক্ষণ পর আবার চেষ্টা করুন।';
    case 'auth/operation-not-allowed':
      return lang === 'en'
        ? 'Email/Password sign-in is not enabled yet in Firebase Console. Please enable it under Authentication → Sign-in method.'
        : 'Firebase Console-এ Email/Password লগইন এখনো চালু করা হয়নি। Authentication → Sign-in method থেকে এটি চালু করুন।';
    case 'auth/network-request-failed':
      return lang === 'en'
        ? 'Network error. Please check your internet connection.'
        : 'ইন্টারনেট সংযোগে সমস্যা হয়েছে। পুনরায় চেষ্টা করুন।';
    default:
      return lang === 'en'
        ? 'Sign-in could not be completed. Please try again.'
        : 'লগইন সম্পন্ন হয়নি। অনুগ্রহ করে তথ্য যাচাই করে পুনরায় চেষ্টা করুন।';
  }
}

export const AuthModal: React.FC<AuthModalProps> = ({
  lang,
  initialMode = 'student',
  onClose,
  onSuccess,
  onGoToAdmission,
}) => {
  const isEn = lang === 'en';
  const [mode, setMode] = useState<'student' | 'admin'>(initialMode);

  // Student fields (supports both Email and Admin-provisioned User ID)
  const [studentIdentifier, setStudentIdentifier] = useState('');
  const [studentPassword, setStudentPassword] = useState('');
  const [showStudentPass, setShowStudentPass] = useState(false);

  // Admin fields (never hardcode any password in source code!)
  const [adminEmail, setAdminEmail] = useState(ADMIN_EMAIL);
  const [adminPassword, setAdminPassword] = useState('');
  const [showAdminPass, setShowAdminPass] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [infoMsg, setInfoMsg] = useState('');

  const switchMode = (next: 'student' | 'admin') => {
    setMode(next);
    setError('');
    setInfoMsg('');
  };

  const handleStudentLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setInfoMsg('');

    const raw = studentIdentifier.trim();
    if (!raw) {
      setError(
        isEn
          ? 'Please enter your registered Email or Student User ID.'
          : 'অনুগ্রহ করে আপনার নিবন্ধিত ইমেইল অথবা ইউজার আইডি লিখুন।'
      );
      return;
    }

    const isEmailLogin = raw.includes('@');
    let loginEmail = '';

    if (isEmailLogin) {
      loginEmail = raw.toLowerCase();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(loginEmail)) {
        setError(
          isEn
            ? 'Please enter a valid email address.'
            : 'অনুগ্রহ করে সঠিক ইমেইল ঠিকানা লিখুন।'
        );
        return;
      }
      if (loginEmail === ADMIN_EMAIL.toLowerCase()) {
        setError(
          isEn
            ? 'Please use the Admin Login tab to sign in with the admin email.'
            : 'এডমিন ইমেইল দিয়ে লগইন করতে উপরের “এডমিন লগইন” ট্যাব ব্যবহার করুন।'
        );
        return;
      }
    } else {
      const cleanId = normalizeStudentId(raw);
      if (!cleanId || cleanId.length < 3) {
        setError(
          isEn
            ? 'Please enter a valid User ID (at least 3 characters) or Email.'
            : 'অনুগ্রহ করে সঠিক ইউজার আইডি (কমপক্ষে ৩ অক্ষর) অথবা ইমেইল লিখুন।'
        );
        return;
      }
      loginEmail = studentIdToEmail(cleanId);
    }

    if (!studentPassword || studentPassword.length < 6) {
      setError(
        isEn
          ? 'Password must be at least 6 characters.'
          : 'পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে।'
      );
      return;
    }

    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, loginEmail, studentPassword);
      onSuccess('student');
      onClose();
    } catch (err) {
      setError(getAuthErrorMessage(err, lang, true));
    } finally {
      setLoading(false);
    }
  };

  const handleAdminSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setInfoMsg('');

    const trimmedEmail = adminEmail.trim().toLowerCase();
    if (!trimmedEmail || !trimmedEmail.includes('@')) {
      setError(isEn ? 'Please enter a valid admin email.' : 'সঠিক অ্যাডমিন ইমেইল লিখুন।');
      return;
    }
    if (trimmedEmail !== ADMIN_EMAIL.toLowerCase()) {
      setError(
        isEn
          ? 'Access denied. Only the authorized admin email can sign in here.'
          : 'প্রবেশাধিকার নেই। এই প্যানেলে শুধুমাত্র অনুমোদিত এডমিন ইমেইল দিয়েই লগইন করা যাবে।'
      );
      return;
    }
    if (!adminPassword || adminPassword.length < 6) {
      setError(
        isEn
          ? 'Password must be at least 6 characters.'
          : 'পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে।'
      );
      return;
    }

    setLoading(true);
    try {
      const cred = await signInWithEmailAndPassword(auth, trimmedEmail, adminPassword);
      if (!cred.user.emailVerified) {
        setInfoMsg(
          isEn
            ? 'Signed in! Please click the verification link in your Gmail inbox first, then press "I Verified — Open Admin Dashboard" below.'
            : 'লগইন হয়েছে! নিরাপত্তার জন্য আপনার জিমেইল ইনবক্সের ভেরিফিকেশন লিংকে ক্লিক করুন, এরপর নিচের “ভেরিফাই করেছি — এডমিন ড্যাশবোর্ডে যান” বাটনে চাপুন।'
        );
      } else {
        onSuccess('admin');
        onClose();
      }
    } catch (err) {
      setError(getAuthErrorMessage(err, lang, false));
    } finally {
      setLoading(false);
    }
  };

  const handleCheckVerification = async () => {
    const current = auth.currentUser;
    if (!current) {
      setError(isEn ? 'Please sign in first.' : 'অনুগ্রহ করে আগে লগইন করুন।');
      return;
    }
    setLoading(true);
    setError('');
    try {
      await current.reload();
      await current.getIdToken(true);
      if (auth.currentUser?.emailVerified) {
        onSuccess('admin');
        onClose();
      } else {
        setError(
          isEn
            ? 'Email is not verified yet. Please check your inbox/spam folder and click the link.'
            : 'ইমেইলটি এখনো ভেরিফাই হয়নি। জিমেইলের ইনবক্স/স্প্যাম ফোল্ডার থেকে লিংকে ক্লিক করে আবার চেষ্টা করুন।'
        );
      }
    } catch {
      setError(isEn ? 'Could not refresh status. Please try again.' : 'স্ট্যাটাস যাচাই করা যায়নি। পুনরায় চেষ্টা করুন।');
    } finally {
      setLoading(false);
    }
  };

  const handleResendVerification = async () => {
    const current = auth.currentUser;
    if (!current) return;
    setLoading(true);
    setError('');
    try {
      await sendEmailVerification(current);
      setInfoMsg(
        isEn
          ? 'Verification link re-sent to your Gmail inbox.'
          : 'ভেরিফিকেশন লিংক পুনরায় আপনার জিমেইল ইনবক্সে পাঠানো হয়েছে।'
      );
    } catch {
      setError(
        isEn
          ? 'Please wait a minute before requesting another verification email.'
          : 'কিছুক্ষণ অপেক্ষা করে পুনরায় ভেরিফিকেশন লিংক পাঠান।'
      );
    } finally {
      setLoading(false);
    }
  };

  const handlePasswordReset = async (target: 'student' | 'admin') => {
    setError('');
    setInfoMsg('');

    const raw = (target === 'admin' ? adminEmail : studentIdentifier).trim();
    if (!raw) {
      setError(
        isEn
          ? target === 'admin'
            ? 'Please enter your admin email first.'
            : 'Please enter your registered email address first.'
          : target === 'admin'
          ? 'প্রথমে এডমিন ইমেইল ঠিকানাটি লিখুন।'
          : 'প্রথমে আপনার নিবন্ধিত ইমেইল ঠিকানাটি লিখুন।'
      );
      return;
    }

    if (!raw.includes('@')) {
      setInfoMsg(
        isEn
          ? 'Student User ID accounts (e.g. ELQBD-...) do not have a personal inbox. Please contact Academy Admin via WhatsApp/helpline to reset your password.'
          : 'ইউজার আইডি অ্যাকাউন্টে (যেমন ELQBD-...) ব্যক্তিগত ইমেইল ইনবক্স নেই। পাসওয়ার্ড রিসেট করতে অনুগ্রহ করে একাডেমি এডমিনের সাথে হোয়াটসঅ্যাপ বা হেল্পলাইনে যোগাযোগ করুন।'
      );
      return;
    }

    const email = raw.toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError(
        isEn
          ? 'Please enter a valid email address to receive the reset link.'
          : 'রিসেট লিংক পেতে একটি সঠিক ইমেইল ঠিকানা লিখুন।'
      );
      return;
    }

    if (target === 'admin' && email !== ADMIN_EMAIL.toLowerCase()) {
      setError(
        isEn
          ? 'Password reset in Admin mode is restricted to the authorized admin email.'
          : 'এডমিন মোডে শুধুমাত্র অনুমোদিত এডমিন ইমেইলের জন্যই পাসওয়ার্ড রিসেট করা যাবে।'
      );
      return;
    }

    if (target === 'student' && email === ADMIN_EMAIL.toLowerCase()) {
      setError(
        isEn
          ? 'Please switch to the Admin tab to reset the admin password.'
          : 'এডমিন পাসওয়ার্ড রিসেট করতে উপরের “এডমিন লগইন” ট্যাবে যান।'
      );
      return;
    }

    if (email.endsWith('@students.easylearnquranbd.app')) {
      setInfoMsg(
        isEn
          ? 'This is a Student ID login address without an inbox. Please contact Academy Admin to reset your password.'
          : 'এটি ইউজার আইডি ভিত্তিক অভ্যন্তরীণ ঠিকানা। পাসওয়ার্ড রিসেট করতে অনুগ্রহ করে একাডেমি এডমিনের সাথে যোগাযোগ করুন।'
      );
      return;
    }

    setLoading(true);
    try {
      await sendPasswordResetEmail(auth, email);
      setInfoMsg(
        isEn
          ? 'If an account exists for this email, a password reset link has been sent. Please check your inbox and spam folder.'
          : 'এই ইমেইলে অ্যাকাউন্ট থাকলে পাসওয়ার্ড রিসেট লিংক পাঠানো হয়েছে। অনুগ্রহ করে ইনবক্স ও স্প্যাম ফোল্ডার চেক করুন।'
      );
    } catch (err) {
      const code =
        typeof err === 'object' && err !== null && 'code' in err
          ? String((err as { code?: unknown }).code || '')
          : '';
      if (code === 'auth/invalid-email') {
        setError(isEn ? 'Please enter a valid email address.' : 'সঠিক ইমেইল ঠিকানা লিখুন।');
      } else if (code === 'auth/too-many-requests') {
        setError(
          isEn
            ? 'Too many reset requests. Please wait a few minutes and try again.'
            : 'অতিরিক্ত অনুরোধ পাঠানো হয়েছে। কিছুক্ষণ অপেক্ষা করে আবার চেষ্টা করুন।'
        );
      } else if (code === 'auth/network-request-failed') {
        setError(
          isEn
            ? 'Network error. Please check your internet connection.'
            : 'ইন্টারনেট সংযোগে সমস্যা হয়েছে। পুনরায় চেষ্টা করুন।'
        );
      } else if (code === 'auth/user-not-found') {
        // Avoid user enumeration by showing the same generic confirmation message.
        setInfoMsg(
          isEn
            ? 'If an account exists for this email, a password reset link has been sent. Please check your inbox and spam folder.'
            : 'এই ইমেইলে অ্যাকাউন্ট থাকলে পাসওয়ার্ড রিসেট লিংক পাঠানো হয়েছে। অনুগ্রহ করে ইনবক্স ও স্প্যাম ফোল্ডার চেক করুন।'
        );
      } else {
        setError(
          isEn
            ? 'Could not send reset email right now. Please try again later.'
            : 'এই মুহূর্তে রিসেট ইমেইল পাঠানো যায়নি। কিছুক্ষণ পর আবার চেষ্টা করুন।'
        );
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#0B3D2E]/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="animate-modal-in w-full max-w-[480px] max-h-[94dvh] overflow-y-auto bg-white rounded-2xl border border-[#064E3B]/15 shadow-2xl my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Brand Top Header */}
        <div className="bg-white px-5 py-3.5 border-b border-emerald-950/10 flex items-center justify-between gap-3">
          <AcademyLogo className="w-full min-w-0 max-w-[360px] h-auto" />
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-slate-100 text-slate-600 cursor-pointer shrink-0"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Emerald Header + Gold Divider */}
        <div className="relative bg-gradient-to-r from-[#0B3D2E] via-[#064E3B] to-[#0B3D2E] text-white px-6 py-4 overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 islamic-lattice-dark opacity-70"
          />
          <div className="relative flex items-center justify-between gap-3">
            <div>
              <h3 className="text-[19px] font-bold">
                {isEn ? 'Unified Login Portal' : 'একাডেমি লগইন প্যানেল'}
              </h3>
              <p className="text-[12.5px] text-[#E9D8A6] mt-0.5">
                {mode === 'student'
                  ? isEn
                    ? 'Student Panel · Email or User ID & Password'
                    : 'শিক্ষার্থী প্যানেল · ইমেইল বা ইউজার আইডি ও পাসওয়ার্ড'
                  : isEn
                  ? 'Admin Console · Full Website Control'
                  : 'অ্যাডমিন প্যানেল · সম্পূর্ণ ওয়েবসাইট নিয়ন্ত্রণ'}
              </p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#E9D8A6] to-[#D4AF37] text-[#0B3D2E] flex items-center justify-center shadow-sm shrink-0">
              {mode === 'student' ? (
                <GraduationCap className="w-5 h-5" />
              ) : (
                <ShieldCheck className="w-5 h-5" />
              )}
            </div>
          </div>
        </div>
        <div className="w-full h-[3px] islamic-gold-stripe" aria-hidden="true" />

        {/* Unified Role Switcher Tabs */}
        <div className="px-6 pt-5">
          <div
            className="grid grid-cols-2 gap-1.5 p-1 bg-[#EAF3EE] border border-[#064E3B]/10 rounded-xl"
            role="tablist"
            aria-label={isEn ? 'Select login role' : 'লগইন ধরন নির্বাচন করুন'}
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'student'}
              onClick={() => switchMode('student')}
              className={`inline-flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg text-[13.5px] font-bold transition-all cursor-pointer ${
                mode === 'student'
                  ? 'bg-gradient-to-r from-[#0B3D2E] to-[#064E3B] text-white shadow-sm'
                  : 'text-[#25352E]/80 hover:text-[#064E3B]'
              }`}
            >
              <GraduationCap className="w-4 h-4 shrink-0" />
              <span>{isEn ? 'Student' : 'শিক্ষার্থী লগইন'}</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'admin'}
              onClick={() => switchMode('admin')}
              className={`inline-flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg text-[13.5px] font-bold transition-all cursor-pointer ${
                mode === 'admin'
                  ? 'bg-gradient-to-r from-[#a80c24] to-[#82081b] text-white shadow-sm'
                  : 'text-[#25352E]/80 hover:text-[#a80c24]'
              }`}
            >
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span>{isEn ? 'Admin' : 'এডমিন লগইন'}</span>
            </button>
          </div>
        </div>

        {/* Form Body */}
        <div className="p-6">
          {mode === 'student' ? (
            <form onSubmit={handleStudentLogin} className="space-y-4">
              <p className="text-[13px] text-[#25352E] leading-relaxed bg-[#EAF3EE]/75 border border-[#064E3B]/10 rounded-xl px-3.5 py-2.5">
                {isEn
                  ? 'Sign in with your admission Email or Admin-provided Student User ID and Password to view your progress, attendance, and live classes.'
                  : 'ভর্তির সময় ব্যবহৃত ইমেইল অথবা একাডেমি এডমিন প্রদত্ত ইউজার আইডি ও পাসওয়ার্ড দিয়ে লগইন করে প্রোগ্রেস, উপস্থিতি ও লাইভ ক্লাস দেখুন।'}
              </p>

              <div>
                <label className="block text-[13px] font-bold text-[#25352E] mb-1.5">
                  {isEn ? 'Email or Student User ID' : 'ইমেইল অথবা ইউজার আইডি'}
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-[#064E3B] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    autoComplete="username"
                    value={studentIdentifier}
                    onChange={(e) => setStudentIdentifier(e.target.value)}
                    placeholder={isEn ? 'you@gmail.com or ELQBD-1001' : 'example@gmail.com অথবা ELQBD-1001'}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#F8FAF7] border border-slate-200 focus:border-[#064E3B] focus:ring-2 focus:ring-[#064E3B]/15 focus:outline-none text-[14.5px] font-medium text-[#25352E]"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5 gap-2">
                  <label className="block text-[13px] font-bold text-[#25352E]">
                    {isEn ? 'Password' : 'পাসওয়ার্ড (Password)'}
                  </label>
                  <button
                    type="button"
                    disabled={loading}
                    onClick={() => handlePasswordReset('student')}
                    className="text-[12px] font-semibold text-[#064E3B] hover:text-[#0B3D2E] hover:underline cursor-pointer disabled:opacity-50"
                  >
                    {isEn ? 'Forgot password?' : 'পাসওয়ার্ড ভুলে গেছেন?'}
                  </button>
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 text-[#064E3B] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type={showStudentPass ? 'text' : 'password'}
                    required
                    autoComplete="current-password"
                    value={studentPassword}
                    onChange={(e) => setStudentPassword(e.target.value)}
                    placeholder={isEn ? 'Enter your password' : 'আপনার পাসওয়ার্ড লিখুন'}
                    className="w-full pl-10 pr-11 py-2.5 rounded-xl bg-[#F8FAF7] border border-slate-200 focus:border-[#064E3B] focus:ring-2 focus:ring-[#064E3B]/15 focus:outline-none text-[14.5px] text-[#25352E]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowStudentPass((v) => !v)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-[#064E3B] cursor-pointer p-1"
                    aria-label={showStudentPass ? 'Hide password' : 'Show password'}
                  >
                    {showStudentPass ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-6 rounded-full bg-gradient-to-r from-[#0B3D2E] to-[#064E3B] hover:from-[#064E3B] hover:to-[#0B3D2E] text-white font-bold text-[15px] shadow-sm transition-all cursor-pointer disabled:opacity-60"
              >
                <KeyRound className="w-4 h-4 text-[#E9D8A6]" />
                {loading
                  ? isEn
                    ? 'Signing in...'
                    : 'লগইন হচ্ছে...'
                  : isEn
                  ? 'Sign In to Student Panel'
                  : 'শিক্ষার্থী প্যানেলে লগইন করুন'}
              </button>

              {onGoToAdmission && (
                <div className="mt-2 pt-3 border-t border-emerald-900/10 text-center space-y-1.5">
                  <p className="text-[12.5px] text-slate-600">
                    {isEn
                      ? 'New student? Create your account together with your admission:'
                      : 'নতুন শিক্ষার্থী? অনলাইন ভর্তি ফর্ম পূরণ করেই একসাথে অ্যাকাউন্ট তৈরি করুন:'}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onGoToAdmission();
                    }}
                    className="inline-flex items-center gap-1.5 text-[13px] font-bold text-[#a80c24] hover:text-[#036635] transition-colors cursor-pointer"
                  >
                    <GraduationCap className="w-4 h-4" />
                    <span>{isEn ? 'Go to Online Admission Form' : 'অনলাইন ভর্তি ফর্মে যান'}</span>
                  </button>
                </div>
              )}
            </form>
          ) : (
            <form onSubmit={handleAdminSubmit} className="space-y-4">
              <p className="text-[12.5px] font-semibold text-slate-600">
                {isEn ? 'Authorized Admin Email Sign In' : 'অনুমোদিত এডমিন ইমেইল লগইন'}
              </p>

              <div>
                <label className="block text-[13px] font-bold text-[#122119] mb-1.5">
                  {isEn ? 'Admin Email' : 'এডমিন ইমেইল'}
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-[#a80c24] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    autoComplete="email"
                    value={adminEmail}
                    onChange={(e) => setAdminEmail(e.target.value)}
                    placeholder={ADMIN_EMAIL}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#f8faf8] border border-slate-200 focus:border-[#a80c24] focus:ring-2 focus:ring-[#a80c24]/15 focus:outline-none text-[14.5px] font-medium"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5 gap-2">
                  <label className="block text-[13px] font-bold text-[#25352E]">
                    {isEn ? 'Password' : 'পাসওয়ার্ড'}
                  </label>
                  <button
                    type="button"
                    disabled={loading}
                    onClick={() => handlePasswordReset('admin')}
                    className="text-[12px] font-semibold text-[#a80c24] hover:underline cursor-pointer disabled:opacity-50"
                  >
                    {isEn ? 'Forgot password?' : 'পাসওয়ার্ড ভুলে গেছেন?'}
                  </button>
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 text-[#a80c24] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type={showAdminPass ? 'text' : 'password'}
                    required
                    autoComplete="current-password"
                    value={adminPassword}
                    onChange={(e) => setAdminPassword(e.target.value)}
                    placeholder={isEn ? 'Enter admin password' : 'এডমিন পাসওয়ার্ড লিখুন'}
                    className="w-full pl-10 pr-11 py-2.5 rounded-xl bg-[#F8FAF7] border border-slate-200 focus:border-[#a80c24] focus:ring-2 focus:ring-[#a80c24]/15 focus:outline-none text-[14.5px] text-[#25352E]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowAdminPass((v) => !v)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-[#a80c24] cursor-pointer p-1"
                    aria-label={showAdminPass ? 'Hide password' : 'Show password'}
                  >
                    {showAdminPass ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-6 rounded-full bg-gradient-to-r from-[#a80c24] to-[#82081b] hover:from-[#8c0a1e] hover:to-[#690615] text-white font-bold text-[15px] shadow-sm transition-all cursor-pointer disabled:opacity-60"
              >
                <ShieldCheck className="w-4 h-4 text-[#f5cb4f]" />
                {loading
                  ? isEn
                    ? 'Please wait...'
                    : 'অপেক্ষা করুন...'
                  : isEn
                  ? 'Sign In to Admin Console'
                  : 'এডমিন ড্যাশবোর্ডে লগইন করুন'}
              </button>
            </form>
          )}

          {/* Error / Info Feedback */}
          {error && (
            <div className="mt-4 flex items-start gap-2 rounded-xl bg-[#fdf2f3] border border-[#a80c24]/25 px-3.5 py-2.5 text-[13px] font-medium text-[#a80c24]">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {infoMsg && (
            <div className="mt-4 rounded-xl bg-[#EAF3EE] border border-[#064E3B]/25 px-3.5 py-3 text-[13px] font-medium text-[#0B3D2E] space-y-2.5">
              <div className="flex items-start gap-2">
                <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5 text-[#064E3B]" />
                <span>{infoMsg}</span>
              </div>
              {mode === 'admin' && auth.currentUser && !auth.currentUser.emailVerified && (
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <button
                    type="button"
                    disabled={loading}
                    onClick={handleCheckVerification}
                    className="px-3.5 py-1.5 rounded-full bg-[#064E3B] hover:bg-[#0B3D2E] text-white text-[12px] font-bold cursor-pointer disabled:opacity-60"
                  >
                    {isEn
                      ? 'I Verified — Open Admin Dashboard'
                      : 'ভেরিফাই করেছি — এডমিন ড্যাশবোর্ডে যান'}
                  </button>
                  <button
                    type="button"
                    disabled={loading}
                    onClick={handleResendVerification}
                    className="px-3 py-1.5 rounded-full border border-[#064E3B]/30 text-[#0B3D2E] hover:bg-white text-[12px] font-semibold cursor-pointer disabled:opacity-60"
                  >
                    {isEn ? 'Resend Email' : 'পুনরায় লিংক পাঠান'}
                  </button>
                </div>
              )}
            </div>
          )}

          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-center gap-1.5 text-[12px] text-[#25352E]/70">
            <ShieldCheck className="w-3.5 h-3.5 text-[#064E3B]" />
            <span>
              {isEn
                ? 'Protected with Firebase Authentication & Role Rules'
                : 'নিরাপদ অথেনটিকেশন ও রোল-ভিত্তিক প্রোটেকশন সক্রিয়'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
