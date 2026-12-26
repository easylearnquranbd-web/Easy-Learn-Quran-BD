import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import {
  collection,
  doc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  updateDoc,
  where,
} from 'firebase/firestore';
import { signOut } from 'firebase/auth';
import {
  AlertCircle,
  Bell,
  BookOpen,
  CheckCircle2,
  GraduationCap,
  LogOut,
  RefreshCw,
  ShieldAlert,
  ShieldCheck,
  TrendingUp,
  User,
  Video,
  X,
} from 'lucide-react';
import { auth, db } from '../firebase';
import { AcademyLogo } from './AcademyLogo';
import { DAY_LABELS } from '../data/starterContent';

const AdminDashboard = lazy(() =>
  import('./AdminDashboard').then((m) => ({ default: m.AdminDashboard }))
);
import type {
  Admission,
  Article,
  Course,
  FaqItem,
  FeePackage,
  GalleryItem,
  Language,
  LiveClass,
  Notice,
  PolicyDoc,
  SiteSettings,
  StudentProgress,
  Teacher,
  Testimonial,
  UserProfile,
} from '../types';

interface PortalModalProps {
  initialTab?: 'student' | 'admin';
  lang: Language;
  user: UserProfile;
  isAdmin: boolean;
  courses: Course[];
  liveClasses: LiveClass[];
  notices: Notice[];
  teachers: Teacher[];
  testimonials: Testimonial[];
  faqs: FaqItem[];
  packages: FeePackage[];
  articles: Article[];
  gallery: GalleryItem[];
  policies: PolicyDoc[];
  siteSettings: SiteSettings;
  onRefreshPublicData: () => Promise<void>;
  onJoinLiveClass: (cls: LiveClass) => void;
  onClose: () => void;
}

type StudentTab = 'my-progress' | 'my-admissions' | 'my-classes' | 'my-notices' | 'my-profile';

export const PortalModal: React.FC<PortalModalProps> = ({
  initialTab,
  lang,
  user,
  isAdmin,
  courses,
  liveClasses,
  notices,
  teachers,
  testimonials,
  faqs,
  packages,
  articles,
  gallery,
  policies,
  siteSettings,
  onRefreshPublicData,
  onJoinLiveClass,
  onClose,
}) => {
  const isEn = lang === 'en';
  const [viewAsStudent, setViewAsStudent] = useState(!(isAdmin && initialTab !== 'student'));
  const prevIsAdminRef = useRef(isAdmin);
  const [activeTab, setActiveTab] = useState<StudentTab>('my-progress');
  const [loading, setLoading] = useState(false);
  const [loadError, setLoadError] = useState('');
  const [practicingId, setPracticingId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ type: 'ok' | 'err'; msg: string } | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    if (!prevIsAdminRef.current && isAdmin && initialTab === 'admin') {
      setViewAsStudent(false);
    }
    prevIsAdminRef.current = isAdmin;
  }, [isAdmin, initialTab]);

  const [myProgress, setMyProgress] = useState<StudentProgress[]>([]);
  const [myAdmissions, setMyAdmissions] = useState<Admission[]>([]);

  const showToast = (msg: string, type: 'ok' | 'err' = 'ok') => {
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    setFeedback({ type, msg });
    toastTimerRef.current = window.setTimeout(() => setFeedback(null), 3800);
  };

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const loadStudentData = async () => {
    setLoading(true);
    setLoadError('');
    try {
      const [progSnap, admSnap] = await Promise.all([
        getDocs(
          query(
            collection(db, 'progress'),
            where('studentUid', '==', user.uid),
            limit(30)
          )
        ),
        getDocs(
          query(
            collection(db, 'admissions'),
            where('applicantUid', '==', user.uid),
            limit(30)
          )
        ),
      ]);

      setMyProgress(
        progSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<StudentProgress, 'id'>) }))
      );
      setMyAdmissions(
        admSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<Admission, 'id'>) }))
      );
    } catch (error) {
      console.error('Student portal fetch error:', error);
      const msg = isEn
        ? 'Could not load your records right now. Please try again.'
        : 'আপনার তথ্য লোড করতে সমস্যা হয়েছে। অনুগ্রহ করে কিছুক্ষণ পর আবার চেষ্টা করুন।';
      setLoadError(msg);
      showToast(msg, 'err');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isAdmin && !viewAsStudent) return;
    void loadStudentData();
  }, [user.uid, isAdmin, viewAsStudent]);

  const handleDailyPractice = async (item: StudentProgress) => {
    if (item.dailyPracticeCount >= 1000) {
      showToast(
        isEn
          ? 'Maximum practice count reached for this course card. Please ask your teacher to update it.'
          : 'এই কার্ডের সর্বোচ্চ অনুশীলন সংখ্যা (১০০০) পূর্ণ হয়েছে। অনুগ্রহ করে আপনার উস্তাযকে জানান।',
        'err'
      );
      return;
    }
    setPracticingId(item.id);
    try {
      await updateDoc(doc(db, 'progress', item.id), {
        dailyPracticeCount: Math.min(1000, item.dailyPracticeCount + 1),
        updatedAt: serverTimestamp(),
      });
      await loadStudentData();
      showToast(
        isEn
          ? 'MashaAllah! Today’s practice has been recorded.'
          : 'মাশাআল্লাহ! আজকের অনুশীলন যুক্ত হয়েছে।',
        'ok'
      );
    } catch (error) {
      console.error('Daily practice update error:', error);
      showToast(
        isEn
          ? 'Could not save today’s practice. Please try again.'
          : 'আজকের অনুশীলন সংরক্ষণ করা যায়নি। অনুগ্রহ করে আবার চেষ্টা করুন।',
        'err'
      );
    } finally {
      setPracticingId(null);
    }
  };

  const handleSignOut = async () => {
    await signOut(auth);
    onClose();
  };

  // Route verified Admins straight to the Executive CMS Admin Dashboard
  if (isAdmin && !viewAsStudent) {
    return (
      <Suspense
        fallback={
          <div className="fixed inset-0 z-50 bg-[#0B3D2E]/85 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl px-7 py-5 shadow-xl text-[14.5px] font-bold text-[#064E3B]">
              {isEn ? 'Loading Admin Console...' : 'এডমিন ড্যাশবোর্ড লোড হচ্ছে...'}
            </div>
          </div>
        }
      >
        <AdminDashboard
          lang={lang}
          user={user}
          courses={courses}
          liveClasses={liveClasses}
          notices={notices}
          teachers={teachers}
          testimonials={testimonials}
          faqs={faqs}
          packages={packages}
          articles={articles}
          gallery={gallery}
          policies={policies}
          siteSettings={siteSettings}
          onRefreshPublicData={onRefreshPublicData}
          onSwitchToStudentView={() => setViewAsStudent(true)}
          onClose={onClose}
        />
      </Suspense>
    );
  }

  // Suspended Student safeguard screen
  if (!isAdmin && user.accountStatus === 'suspended') {
    const helpline = siteSettings.helplinePhone || '+8801518-494454';
    return (
      <div
        className="fixed inset-0 z-50 bg-[#012211]/80 backdrop-blur-sm flex items-center justify-center p-4"
        onClick={onClose}
      >
        <div
          className="animate-modal-in bg-white rounded-2xl max-w-md w-full p-7 border border-[#a80c24]/25 border-t-[4px] border-t-[#a80c24] shadow-2xl text-center space-y-4"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="w-14 h-14 rounded-full bg-[#a80c24]/10 text-[#a80c24] flex items-center justify-center mx-auto">
            <ShieldAlert className="w-7 h-7" />
          </div>
          <h3 className="text-[20px] font-bold text-[#122119]">
            {isEn ? 'Account Temporarily Suspended' : 'আপনার অ্যাকাউন্ট সাময়িকভাবে স্থগিত রয়েছে'}
          </h3>
          <p className="text-[14px] text-slate-600 leading-relaxed">
            {isEn
              ? `Please contact the Academy helpline (${helpline}) to reactivate your student access.`
              : `আপনার শিক্ষার্থী প্যানেল পুনরায় চালু করতে অনুগ্রহ করে একাডেমি হেল্পলাইনে (${helpline}) যোগাযোগ করুন।`}
          </p>
          <div className="flex items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={handleSignOut}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#a80c24] text-white font-bold text-[14px] cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              {isEn ? 'Sign Out' : 'লগআউট'}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-full border border-slate-200 text-slate-700 font-semibold text-[14px] cursor-pointer"
            >
              {isEn ? 'Close' : 'বন্ধ করুন'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  const totalCompleted = myProgress.reduce((acc, p) => acc + p.completedLessons, 0);
  const totalAttendance = myProgress.reduce((acc, p) => acc + p.attendanceCount, 0);
  const avgTajweed =
    myProgress.length > 0
      ? Math.round(
          myProgress.reduce((acc, p) => acc + p.tajweedScore, 0) / myProgress.length
        )
      : 0;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#0B3D2E]/85 backdrop-blur-sm flex items-center justify-center p-2 sm:p-5 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[1120px] bg-[#F8FAF7] rounded-2xl overflow-hidden shadow-2xl border border-[#064E3B]/20 flex flex-col max-h-[96dvh] sm:max-h-[92dvh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Student Header */}
        <div className="bg-gradient-to-r from-[#0B3D2E] via-[#064E3B] to-[#0B3D2E] text-white px-4 sm:px-7 py-3.5 sm:py-4 flex items-center justify-between gap-3 sm:gap-4 border-b-2 border-[#D4AF37] shrink-0">
          <div className="flex items-center gap-3.5 min-w-0">
            <div className="bg-white rounded-lg px-2 py-1.5 shrink-0 hidden md:block shadow-xs">
              <AcademyLogo className="w-[240px] lg:w-[300px] h-auto" />
            </div>
            <div className="min-w-0">
              <h2 className="text-[19px] sm:text-[21px] font-bold truncate">
                {isEn
                  ? 'Student Dashboard & Progress Tracker'
                  : 'শিক্ষার্থী ড্যাশবোর্ড ও প্রোগ্রেস ট্র্যাকার'}
              </h2>
              <p className="text-[12.5px] text-[#E9D8A6] truncate">
                {user.displayName}
                {user.studentId ? ` · ID: ${user.studentId}` : ` · ${user.email}`}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={loadStudentData}
              disabled={loading}
              className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white cursor-pointer disabled:opacity-60"
              title={isEn ? 'Refresh records' : 'তথ্য রিফ্রেশ করুন'}
              aria-label={isEn ? 'Refresh records' : 'তথ্য রিফ্রেশ করুন'}
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            </button>
            {isAdmin && (
              <button
                type="button"
                onClick={() => setViewAsStudent(false)}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#D4AF37] hover:bg-[#E9D8A6] text-[#0B3D2E] text-[12.5px] font-bold cursor-pointer"
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                {isEn ? 'Admin Console' : 'এডমিন প্যানেল'}
              </button>
            )}
            <button
              type="button"
              onClick={handleSignOut}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-[12.5px] font-semibold cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{isEn ? 'Sign Out' : 'লগআউট'}</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-full hover:bg-white/15 cursor-pointer"
              aria-label="Close portal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="bg-white border-b border-[#064E3B]/10 px-3 sm:px-6 flex items-center gap-1.5 overflow-x-auto no-scrollbar py-2 shrink-0">
          {(
            [
              { id: 'my-progress', label: isEn ? 'My Progress' : 'আমার প্রোগ্রেস', icon: TrendingUp },
              { id: 'my-admissions', label: isEn ? 'My Applications' : 'আমার আবেদনসমূহ', icon: GraduationCap },
              { id: 'my-classes', label: isEn ? 'Live Classes' : 'লাইভ ক্লাস', icon: Video },
              { id: 'my-notices', label: isEn ? 'Announcements' : 'নোটিশ ও ঘোষণা', icon: Bell, count: notices.length },
              { id: 'my-profile', label: isEn ? 'My Profile' : 'আমার প্রোফাইল', icon: User },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-[13.5px] font-semibold whitespace-nowrap cursor-pointer transition-colors ${
                  activeTab === tab.id
                    ? 'bg-[#064E3B] text-white'
                    : 'text-[#25352E] hover:bg-[#EAF3EE]'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
                {'count' in tab && tab.count > 0 && (
                  <span
                    className={`text-[11px] font-bold px-1.5 py-0.5 rounded-full tabular-nums ${
                      activeTab === tab.id ? 'bg-[#D4AF37] text-[#0B3D2E]' : 'bg-[#EAF3EE] text-[#064E3B]'
                    }`}
                  >
                    {tab.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {feedback && (
          <div
            className={`text-white text-[13.5px] font-semibold px-6 py-2.5 flex items-center justify-between gap-2 shrink-0 ${
              feedback.type === 'ok' ? 'bg-[#064E3B]' : 'bg-[#a80c24]'
            }`}
          >
            <span className="flex items-center gap-2">
              {feedback.type === 'ok' ? (
                <CheckCircle2 className="w-4 h-4 text-[#E9D8A6] shrink-0" />
              ) : (
                <ShieldAlert className="w-4 h-4 text-[#E9D8A6] shrink-0" />
              )}
              <span>{feedback.msg}</span>
            </span>
            <button
              type="button"
              onClick={() => setFeedback(null)}
              className="text-white/80 hover:text-white cursor-pointer"
              aria-label="Close message"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-7 space-y-5 sm:space-y-6">
          {loadError && (
            <div className="rounded-xl bg-[#fdf2f3] border border-[#a80c24]/25 px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-[13px] text-[#a80c24]">
              <span className="flex items-center gap-2 font-medium">
                <AlertCircle className="w-4 h-4 shrink-0" />
                {loadError}
              </span>
              <button
                type="button"
                onClick={loadStudentData}
                disabled={loading}
                className="px-3.5 py-1.5 rounded-full bg-[#a80c24] text-white text-[12px] font-bold cursor-pointer disabled:opacity-60"
              >
                {isEn ? 'Retry' : 'আবার চেষ্টা করুন'}
              </button>
            </div>
          )}

          {loading &&
            ((activeTab === 'my-progress' && myProgress.length === 0) ||
              (activeTab === 'my-admissions' && myAdmissions.length === 0)) && (
              <div className="text-center py-6 text-[#25352E]/65 text-[14px]">
                {isEn ? 'Loading your records...' : 'আপনার তথ্য লোড হচ্ছে...'}
              </div>
            )}

          {activeTab === 'my-progress' && (
            <div className="space-y-6">
              <div className="grid sm:grid-cols-3 gap-4">
                <div className="bg-white rounded-xl p-5 border border-[#064E3B]/12 border-t-[3px] border-t-[#064E3B]">
                  <p className="text-[13px] text-[#25352E]/70 font-medium">
                    {isEn ? 'Completed Lessons' : 'সম্পন্ন পাঠ'}
                  </p>
                  <p className="text-[28px] font-bold text-[#064E3B] tabular-nums mt-1">
                    {totalCompleted}
                  </p>
                </div>
                <div className="bg-white rounded-xl p-5 border border-[#064E3B]/12 border-t-[3px] border-t-[#D4AF37]">
                  <p className="text-[13px] text-[#25352E]/70 font-medium">
                    {isEn ? 'Average Tajweed Score' : 'গড় তাজবীদ স্কোর'}
                  </p>
                  <p className="text-[28px] font-bold text-[#0B3D2E] tabular-nums mt-1">
                    {avgTajweed}%
                  </p>
                </div>
                <div className="bg-white rounded-xl p-5 border border-[#064E3B]/12 border-t-[3px] border-t-[#a80c24]">
                  <p className="text-[13px] text-[#25352E]/70 font-medium">
                    {isEn ? 'Total Attendance' : 'মোট উপস্থিতি'}
                  </p>
                  <p className="text-[28px] font-bold text-[#a80c24] tabular-nums mt-1">
                    {totalAttendance}
                  </p>
                </div>
              </div>

              {myProgress.length === 0 ? (
                <div className="bg-white rounded-2xl p-8 border border-emerald-900/12 text-center">
                  <BookOpen className="w-10 h-10 text-[#036635]/60 mx-auto mb-3" />
                  <h3 className="text-[18px] font-bold text-[#122119]">
                    {isEn
                      ? 'No progress records added yet'
                      : 'এখনো কোনো প্রোগ্রেস রেকর্ড যুক্ত হয়নি'}
                  </h3>
                  <p className="text-[14px] text-slate-600 mt-1 max-w-md mx-auto">
                    {isEn
                      ? 'Once your admission is active, your teacher will update your Surah, lessons, Tajweed score, and attendance here.'
                      : 'ভর্তি সক্রিয় হওয়ার পর আপনার উস্তায নিয়মিত পাঠ, সূরা, তাজবীদ মূল্যায়ন এবং উপস্থিতি এখানে আপডেট করবেন।'}
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {myProgress.map((item) => {
                    const pct = Math.min(
                      100,
                      Math.round((item.completedLessons / Math.max(1, item.totalLessons)) * 100)
                    );
                    const safeTajweed = Math.min(100, Math.max(0, item.tajweedScore || 0));
                    const safeMemo = Math.min(100, Math.max(0, item.memorizationPercent || 0));
                    return (
                      <div
                        key={item.id}
                        className="bg-white rounded-2xl p-6 border border-emerald-900/12 space-y-4"
                      >
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <p className="text-[12.5px] font-bold text-[#036635]">
                                {item.courseTitle}
                              </p>
                              <span
                                className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${
                                  item.status === 'completed'
                                    ? 'bg-[#036635]/12 text-[#036635]'
                                    : item.status === 'paused'
                                    ? 'bg-[#ebb834]/25 text-[#6b4f06]'
                                    : 'bg-emerald-50 text-[#024523]'
                                }`}
                              >
                                {item.status === 'completed'
                                  ? isEn
                                    ? 'Completed'
                                    : 'সম্পন্ন'
                                  : item.status === 'paused'
                                  ? isEn
                                    ? 'Paused'
                                    : 'বিরতি'
                                  : isEn
                                  ? 'Active'
                                  : 'চলমান'}
                              </span>
                            </div>
                            <h3 className="text-[19px] font-bold text-[#122119]">
                              {item.currentSurah} · {item.currentLesson}
                            </h3>
                          </div>
                          {item.status !== 'completed' && (
                            <button
                              type="button"
                              disabled={practicingId === item.id || item.dailyPracticeCount >= 1000}
                              onClick={() => handleDailyPractice(item)}
                              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#ebb834] hover:bg-[#d6a222] text-[#122119] text-[13px] font-bold cursor-pointer disabled:opacity-60"
                            >
                              <CheckCircle2 className="w-4 h-4" />
                              {practicingId === item.id
                                ? isEn
                                  ? 'Saving...'
                                  : 'সংরক্ষণ হচ্ছে...'
                                : isEn
                                ? `Daily Practice Done (${item.dailyPracticeCount})`
                                : `আজকের অনুশীলন সম্পন্ন (${item.dailyPracticeCount})`}
                            </button>
                          )}
                        </div>

                        <div className="grid sm:grid-cols-3 gap-4 pt-2">
                          <div>
                            <div className="flex justify-between text-[13px] font-semibold mb-1">
                              <span>{isEn ? 'Lesson Progress' : 'পাঠ অগ্রগতি'}</span>
                              <span className="tabular-nums">{pct}%</span>
                            </div>
                            <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
                              <div className="h-full bg-[#036635] rounded-full" style={{ width: `${pct}%` }} />
                            </div>
                          </div>
                          <div>
                            <div className="flex justify-between text-[13px] font-semibold mb-1">
                              <span>{isEn ? 'Tajweed Score' : 'তাজবীদ মূল্যায়ন'}</span>
                              <span className="tabular-nums">{safeTajweed}%</span>
                            </div>
                            <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
                              <div className="h-full bg-[#ebb834] rounded-full" style={{ width: `${safeTajweed}%` }} />
                            </div>
                          </div>
                          <div>
                            <div className="flex justify-between text-[13px] font-semibold mb-1">
                              <span>{isEn ? 'Memorization / Hifz' : 'মুখস্থ / হিফজ'}</span>
                              <span className="tabular-nums">{safeMemo}%</span>
                            </div>
                            <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
                              <div className="h-full bg-[#a80c24] rounded-full" style={{ width: `${safeMemo}%` }} />
                            </div>
                          </div>
                        </div>

                        {item.teacherRemark && (
                          <p className="text-[14px] text-slate-700 bg-[#f5f7f5] rounded-xl p-3.5">
                            <span className="font-bold text-[#024523]">
                              {isEn ? 'Teacher Remark: ' : 'উস্তাযের মন্তব্য: '}
                            </span>
                            {item.teacherRemark}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {activeTab === 'my-admissions' && (
            <div className="space-y-4">
              {myAdmissions.length === 0 ? (
                <div className="bg-white rounded-2xl p-8 border border-emerald-900/12 text-center text-slate-600">
                  {isEn
                    ? 'You have not submitted any online admission applications yet.'
                    : 'আপনি এখনো কোনো অনলাইন ভর্তি আবেদন জমা দেননি।'}
                </div>
              ) : (
                myAdmissions.map((adm) => (
                  <div
                    key={adm.id}
                    className="bg-white rounded-xl p-5 border border-emerald-900/12 flex flex-wrap items-center justify-between gap-4"
                  >
                    <div>
                      <p className="font-bold text-[17px] text-[#122119]">{adm.courseTitle}</p>
                      <p className="text-[13.5px] text-slate-600 mt-0.5">
                        {adm.studentName} · {adm.country} · {adm.preferredTime}
                      </p>
                      {adm.adminNote && (
                        <p className="text-[13px] text-[#036635] mt-1 font-medium">
                          {adm.adminNote}
                        </p>
                      )}
                    </div>
                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      {adm.status === 'approved' && user.studentId && (
                        <span className="text-[12.5px] font-bold px-3 py-1 rounded-full bg-[#eef6f0] border border-[#036635]/25 text-[#024523]">
                          ID: {user.studentId}
                        </span>
                      )}
                      <span
                        className={`text-[13px] font-bold px-3.5 py-1.5 rounded-full ${
                          adm.status === 'approved'
                            ? 'bg-[#036635]/10 text-[#036635]'
                            : adm.status === 'rejected'
                            ? 'bg-[#a80c24]/10 text-[#a80c24]'
                            : 'bg-[#ebb834]/25 text-[#6b4f06]'
                        }`}
                      >
                        {adm.status === 'approved'
                          ? isEn
                            ? 'Approved'
                            : 'অনুমোদিত'
                          : adm.status === 'rejected'
                          ? isEn
                            ? 'Declined'
                            : 'প্রত্যাখ্যাত'
                          : isEn
                          ? 'Pending'
                          : 'অপেক্ষমাণ'}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {activeTab === 'my-classes' && (
            liveClasses.length === 0 ? (
              <div className="bg-white rounded-2xl p-8 border border-emerald-900/12 text-center text-slate-600">
                {isEn
                  ? 'No live classes are scheduled right now.'
                  : 'বর্তমানে কোনো লাইভ ক্লাস নির্ধারিত নেই।'}
              </div>
            ) : (
              <div className="grid md:grid-cols-2 gap-4">
                {liveClasses.map((cls) => (
                  <div
                    key={cls.id}
                    className="bg-white rounded-xl p-5 border border-emerald-900/12 flex flex-col justify-between gap-4"
                  >
                    <div>
                      <p className="text-[12.5px] font-bold text-[#a80c24]">
                        {DAY_LABELS[cls.dayOfWeek]?.[lang] || cls.dayOfWeek} · {cls.timeBst} BST
                      </p>
                      <h4 className="text-[17px] font-bold text-[#122119] mt-1">
                        {isEn ? cls.titleEn : cls.titleBn}
                      </h4>
                      <p className="text-[13.5px] text-slate-600 mt-1">{cls.instructor}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onJoinLiveClass(cls)}
                      className="inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-full bg-[#036635] hover:bg-[#024523] text-white text-[13.5px] font-bold cursor-pointer"
                    >
                      <Video className="w-4 h-4" />
                      {isEn ? 'Join Live Class' : 'লাইভ ক্লাসে যুক্ত হোন'}
                    </button>
                  </div>
                ))}
              </div>
            )
          )}

          {activeTab === 'my-notices' && (
            <div className="space-y-4">
              {notices.length === 0 ? (
                <div className="bg-white rounded-2xl p-8 border border-[#064E3B]/12 text-center text-[#25352E]/70">
                  <Bell className="w-9 h-9 text-[#064E3B]/50 mx-auto mb-2.5" />
                  {isEn
                    ? 'No academy announcements have been published yet.'
                    : 'এই মুহূর্তে কোনো নতুন নোটিশ বা ঘোষণা নেই।'}
                </div>
              ) : (
                notices.map((notice) => (
                  <article
                    key={notice.id}
                    className="bg-white rounded-2xl p-5 border border-[#064E3B]/12 border-t-[3px] border-t-[#D4AF37] space-y-2"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`text-[11.5px] font-bold px-2.5 py-0.5 rounded-full ${
                          notice.isUrgent
                            ? 'bg-[#a80c24]/10 text-[#a80c24]'
                            : 'bg-[#EAF3EE] text-[#064E3B]'
                        }`}
                      >
                        {notice.isUrgent
                          ? isEn ? 'Urgent' : 'জরুরি'
                          : notice.category === 'admission'
                          ? isEn ? 'Admission' : 'ভর্তি'
                          : notice.category === 'routine'
                          ? isEn ? 'Routine' : 'রুটিন'
                          : notice.category === 'exam'
                          ? isEn ? 'Exam' : 'পরীক্ষা'
                          : isEn ? 'Announcement' : 'ঘোষণা'}
                      </span>
                      <span className="text-[12px] text-[#25352E]/60">{notice.dateLabel}</span>
                    </div>
                    <h3 className="text-[17px] font-bold text-[#25352E]">
                      {isEn ? notice.titleEn || notice.titleBn : notice.titleBn}
                    </h3>
                    <p className="text-[14px] text-[#25352E]/80 leading-relaxed">
                      {isEn ? notice.contentEn || notice.contentBn : notice.contentBn}
                    </p>
                  </article>
                ))
              )}
            </div>
          )}

          {activeTab === 'my-profile' && (
            <div className="bg-white rounded-2xl p-6 border border-[#064E3B]/12 border-t-[3px] border-t-[#D4AF37] max-w-2xl space-y-4">
              <div className="flex items-center gap-4 pb-4 border-b border-slate-100">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#064E3B] to-[#0B3D2E] text-[#E9D8A6] font-bold text-[22px] flex items-center justify-center border-2 border-[#D4AF37]">
                  {user.displayName.slice(0, 1).toUpperCase()}
                </div>
                <div>
                  <h3 className="text-[20px] font-bold text-[#25352E]">{user.displayName}</h3>
                  <p className="text-[13px] text-[#064E3B] font-semibold">
                    {user.studentId ? `User ID: ${user.studentId}` : user.email}
                  </p>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4 text-[14px]">
                <div className="rounded-xl bg-[#EAF3EE]/60 p-3.5 border border-[#064E3B]/8">
                  <p className="text-[12px] text-[#25352E]/65 font-semibold">
                    {isEn ? 'Student Serial / ID' : 'শিক্ষার্থী আইডি (User ID)'}
                  </p>
                  <p className="font-bold text-[#25352E] mt-0.5">
                    {user.studentId ||
                      (isEn
                        ? 'Will be issued on approval (ELQBD-...)'
                        : 'অনুমোদনের পর তৈরি হবে (ELQBD-...)')}
                  </p>
                </div>
                <div className="rounded-xl bg-[#EAF3EE]/60 p-3.5 border border-[#064E3B]/8">
                  <p className="text-[12px] text-[#25352E]/65 font-semibold">
                    {isEn ? 'Account Status' : 'অ্যাকাউন্ট অবস্থা'}
                  </p>
                  <p className="font-bold text-[#064E3B] mt-0.5">
                    {user.accountStatus === 'suspended'
                      ? isEn
                        ? 'Suspended'
                        : 'স্থগিত'
                      : isEn
                      ? 'Active'
                      : 'সক্রিয়'}
                  </p>
                </div>
                <div className="rounded-xl bg-[#EAF3EE]/60 p-3.5 border border-[#064E3B]/8">
                  <p className="text-[12px] text-[#25352E]/65 font-semibold">
                    {isEn ? 'Enrolled Course' : 'নির্ধারিত কোর্স'}
                  </p>
                  <p className="font-bold text-[#25352E] mt-0.5">
                    {user.courseTitle || (isEn ? 'Assigned by Academy' : 'একাডেমি থেকে নির্ধারিত হবে')}
                  </p>
                </div>
                <div className="rounded-xl bg-[#EAF3EE]/60 p-3.5 border border-[#064E3B]/8">
                  <p className="text-[12px] text-[#25352E]/65 font-semibold">
                    {isEn ? 'Batch' : 'ব্যাচ'}
                  </p>
                  <p className="font-bold text-[#25352E] mt-0.5">
                    {user.batchName || (isEn ? '1-to-1 Private' : '১-টু-১ ব্যক্তিগত ক্লাস')}
                  </p>
                </div>
                <div className="rounded-xl bg-[#EAF3EE]/60 p-3.5 border border-[#064E3B]/8">
                  <p className="text-[12px] text-[#25352E]/65 font-semibold">
                    {isEn ? 'Country' : 'দেশ'}
                  </p>
                  <p className="font-bold text-[#25352E] mt-0.5">{user.country || '—'}</p>
                </div>
                <div className="rounded-xl bg-[#EAF3EE]/60 p-3.5 border border-[#064E3B]/8">
                  <p className="text-[12px] text-[#25352E]/65 font-semibold">
                    {isEn ? 'Phone / WhatsApp' : 'ফোন / হোয়াটসঅ্যাপ'}
                  </p>
                  <p className="font-bold text-[#25352E] mt-0.5 tabular-nums">
                    {user.phone || '—'}
                  </p>
                </div>
              </div>

              <p className="text-[12.5px] text-[#25352E]/70 bg-[#F8FAF7] border border-[#064E3B]/10 rounded-xl px-3.5 py-2.5">
                {isEn
                  ? 'Protected academic fields (Student ID, Course, Batch, and Account Status) are managed strictly by Academy Admin.'
                  : 'নিরাপত্তার জন্য শিক্ষার্থী আইডি, কোর্স, ব্যাচ ও অ্যাকাউন্ট স্ট্যাটাস শুধুমাত্র একাডেমি এডমিন কর্তৃক পরিচালিত হয়।'}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
