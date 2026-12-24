import React, { useState } from 'react';
import {
  sendEmailVerification,
  signInWithEmailAndPassword,
  signInWithPopup,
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
  googleProvider,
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
          ? 'Invalid User ID or password. Please check with your Academy Admin.'
          : 'ইউজার আইডি অথবা পাসওয়ার্ড সঠিক নয়। অনুগ্রহ করে সঠিক তথ্য দিন অথবা এডমিনের সাথে যোগাযোগ করুন।';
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
          ? 'Please enter a valid Student User ID (letters, numbers, - or _).'
          : 'Please enter a valid email address.'
        : isStudent
        ? 'সঠিক ইউজার আইডি লিখুন (ইংরেজি অক্ষর, সংখ্যা, - বা _)।'
        : 'সঠিক ইমেইল ঠিকানা লিখুন।';
    case 'auth/too-many-requests':
      return lang === 'en'
        ? 'Too many attempts. Please wait a few minutes and try again.'
        : 'অতিরিক্ত ভুল চেষ্টার কারণে সাময়িকভাবে বন্ধ রয়েছে। কিছুক্ষণ পর আবার চেষ্টা করুন।';
    case 'auth/operation-not-allowed':
      if (isStudent) {
        return lang === 'en'
          ? 'Email/Password sign-in is not enabled yet in Firebase Console. Please enable it under Authentication → Sign-in method, or use Google Sign-In below.'
          : 'Firebase Console-এ Email/Password লগইন এখনো চালু করা হয়নি। Authentication → Sign-in method থেকে এটি চালু করুন, অথবা নিচের Google বাটন দিয়ে লগইন করুন।';
      }
      return lang === 'en'
        ? 'Email/Password sign-in is not enabled yet in Firebase Console. Please enable it under Authentication → Sign-in method.'
        : 'Firebase Console-এ Email/Password লগইন এখনো চালু করা হয়নি। Authentication → Sign-in method থেকে এটি চালু করুন।';
    case 'auth/popup-closed-by-user':
    case 'auth/cancelled-popup-request':
      return lang === 'en'
        ? 'Google sign-in popup was closed. Please try again.'
        : 'Google লগইন পপ-আপ বন্ধ হয়ে গেছে। অনুগ্রহ করে পুনরায় চেষ্টা করুন।';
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
}) => {
  const isEn = lang === 'en';
  const [mode, setMode] = useState<'student' | 'admin'>(initialMode);

  // Student fields
  const [studentId, setStudentId] = useState('');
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

    const cleanId = normalizeStudentId(studentId);
    if (!cleanId || cleanId.length < 3) {
      setError(
        isEn
          ? 'Please enter a valid User ID (at least 3 characters).'
          : 'অনুগ্রহ করে আপনার সঠিক ইউজার আইডি লিখুন (কমপক্ষে ৩ অক্ষর)।'
      );
      return;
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
      await signInWithEmailAndPassword(auth, studentIdToEmail(cleanId), studentPassword);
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

  const handleGoogleSignIn = async () => {
    setLoading(true);
    setError('');
    setInfoMsg('');
    try {
      await signInWithPopup(auth, googleProvider);
      onSuccess(mode);
      onClose();
    } catch (err) {
      console.error('Auth sign-in error:', err);
      setError(getAuthErrorMessage(err, lang, mode === 'student'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#011c0e]/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="animate-modal-in w-full max-w-[480px] max-h-[94dvh] overflow-y-auto bg-white rounded-2xl border border-emerald-900/15 shadow-2xl my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Brand Top Header */}
        <div className="bg-white px-5 py-3.5 border-b border-emerald-950/10 flex items-center justify-between gap-3">
          <AcademyLogo className="w-full max-w-[300px] h-auto" />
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
        <div className="relative bg-gradient-to-r from-[#013118] via-[#024a25] to-[#013118] text-white px-6 py-4 overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 islamic-lattice-dark opacity-70"
          />
          <div className="relative flex items-center justify-between gap-3">
            <div>
              <h3 className="text-[19px] font-bold">
                {isEn ? 'Unified Login Portal' : 'একাডেমি লগইন প্যানেল'}
              </h3>
              <p className="text-[12.5px] text-[#f5cb4f] mt-0.5">
                {mode === 'student'
                  ? isEn
                    ? 'Student Panel · User ID & Password'
                    : 'শিক্ষার্থী প্যানেল · ইউজার আইডি ও পাসওয়ার্ড'
                  : isEn
                  ? 'Admin Console · Full Website Control'
                  : 'অ্যাডমিন প্যানেল · সম্পূর্ণ ওয়েবসাইট নিয়ন্ত্রণ'}
              </p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#f8da6d] to-[#d49d1e] text-[#013118] flex items-center justify-center shadow-sm shrink-0">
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
            className="grid grid-cols-2 gap-1.5 p-1 bg-[#f0f5f1] border border-emerald-900/10 rounded-xl"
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
                  ? 'bg-gradient-to-r from-[#024d27] to-[#036635] text-white shadow-sm'
                  : 'text-slate-600 hover:text-[#024523]'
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
                  : 'text-slate-600 hover:text-[#a80c24]'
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
              <p className="text-[13px] text-slate-600 leading-relaxed bg-[#f4faf5] border border-emerald-900/10 rounded-xl px-3.5 py-2.5">
                {isEn
                  ? 'Enter the User ID and Password provided by the Academy Admin to view your progress, attendance, and live classes.'
                  : 'একাডেমি এডমিন কর্তৃক প্রদত্ত আপনার ইউজার আইডি ও পাসওয়ার্ড দিয়ে লগইন করে প্রোগ্রেস, উপস্থিতি ও লাইভ ক্লাস দেখুন।'}
              </p>

              <div>
                <label className="block text-[13px] font-bold text-[#122119] mb-1.5">
                  {isEn ? 'Student User ID' : 'শিক্ষার্থী ইউজার আইডি (User ID)'}
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-[#036635] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    autoComplete="username"
                    value={studentId}
                    onChange={(e) => setStudentId(e.target.value)}
                    placeholder={isEn ? 'e.g. ELQ-1001' : 'যেমন: ELQ-1001'}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#f8faf8] border border-slate-200 focus:border-[#036635] focus:ring-2 focus:ring-[#036635]/15 focus:outline-none text-[14.5px] font-medium uppercase tracking-wide"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[13px] font-bold text-[#122119] mb-1.5">
                  {isEn ? 'Password' : 'পাসওয়ার্ড (Password)'}
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-[#036635] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type={showStudentPass ? 'text' : 'password'}
                    required
                    autoComplete="current-password"
                    value={studentPassword}
                    onChange={(e) => setStudentPassword(e.target.value)}
                    placeholder={isEn ? 'Enter your password' : 'আপনার পাসওয়ার্ড লিখুন'}
                    className="w-full pl-10 pr-11 py-2.5 rounded-xl bg-[#f8faf8] border border-slate-200 focus:border-[#036635] focus:ring-2 focus:ring-[#036635]/15 focus:outline-none text-[14.5px]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowStudentPass((v) => !v)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-[#036635] cursor-pointer p-1"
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
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-6 rounded-full bg-gradient-to-r from-[#024d27] to-[#036635] hover:from-[#01391c] hover:to-[#024d27] text-white font-bold text-[15px] shadow-sm transition-all cursor-pointer disabled:opacity-60"
              >
                <KeyRound className="w-4 h-4 text-[#f5cb4f]" />
                {loading
                  ? isEn
                    ? 'Signing in...'
                    : 'লগইন হচ্ছে...'
                  : isEn
                  ? 'Sign In to Student Panel'
                  : 'শিক্ষার্থী প্যানেলে লগইন করুন'}
              </button>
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
                <label className="block text-[13px] font-bold text-[#122119] mb-1.5">
                  {isEn ? 'Password' : 'পাসওয়ার্ড'}
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-[#a80c24] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type={showAdminPass ? 'text' : 'password'}
                    required
                    autoComplete="current-password"
                    value={adminPassword}
                    onChange={(e) => setAdminPassword(e.target.value)}
                    placeholder={isEn ? 'Enter admin password' : 'এডমিন পাসওয়ার্ড লিখুন'}
                    className="w-full pl-10 pr-11 py-2.5 rounded-xl bg-[#f8faf8] border border-slate-200 focus:border-[#a80c24] focus:ring-2 focus:ring-[#a80c24]/15 focus:outline-none text-[14.5px]"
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
            <div className="mt-4 rounded-xl bg-[#f2faf4] border border-[#036635]/25 px-3.5 py-3 text-[13px] font-medium text-[#024523] space-y-2.5">
              <div className="flex items-start gap-2">
                <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5 text-[#036635]" />
                <span>{infoMsg}</span>
              </div>
              {mode === 'admin' && auth.currentUser && !auth.currentUser.emailVerified && (
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <button
                    type="button"
                    disabled={loading}
                    onClick={handleCheckVerification}
                    className="px-3.5 py-1.5 rounded-full bg-[#036635] hover:bg-[#024523] text-white text-[12px] font-bold cursor-pointer disabled:opacity-60"
                  >
                    {isEn
                      ? 'I Verified — Open Admin Dashboard'
                      : 'ভেরিফাই করেছি — এডমিন ড্যাশবোর্ডে যান'}
                  </button>
                  <button
                    type="button"
                    disabled={loading}
                    onClick={handleResendVerification}
                    className="px-3 py-1.5 rounded-full border border-[#036635]/30 text-[#024523] hover:bg-white text-[12px] font-semibold cursor-pointer disabled:opacity-60"
                  >
                    {isEn ? 'Resend Email' : 'পুনরায় লিংক পাঠান'}
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Divider + Google Sign-In (Student tab only) */}
          {mode === 'student' && (
            <>
              <div className="mt-5 flex items-center gap-3">
                <div className="h-px flex-1 bg-slate-200" />
                <span className="text-[12px] font-semibold text-slate-400">
                  {isEn ? 'OR' : 'অথবা'}
                </span>
                <div className="h-px flex-1 bg-slate-200" />
              </div>

              <button
                type="button"
                disabled={loading}
                onClick={handleGoogleSignIn}
                className="mt-4 w-full inline-flex items-center justify-center gap-3 px-5 py-2.5 rounded-full border border-emerald-900/20 bg-white hover:bg-[#f4f9f5] text-[#122119] font-bold text-[14px] shadow-xs transition-colors cursor-pointer disabled:opacity-60"
              >
                <svg className="w-4.5 h-4.5 shrink-0" viewBox="0 0 24 24">
                  <path
                    fill="#4285F4"
                    d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
                  />
                </svg>
                {isEn ? 'Continue with Google' : 'Google দিয়ে লগইন করুন'}
              </button>
            </>
          )}

          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-center gap-1.5 text-[12px] text-slate-500">
            <ShieldCheck className="w-3.5 h-3.5 text-[#036635]" />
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
