import { useCallback, useEffect, useState } from 'react';
import { onAuthStateChanged, sendEmailVerification, signOut } from 'firebase/auth';
import {
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import { AlertTriangle, Award, BookOpen, Globe, Radio, X } from 'lucide-react';
import {
  ADMIN_EMAIL,
  auth,
  db,
  extractStudentIdFromEmail,
  isStudentSyntheticEmail,
} from './firebase';
import { TRANSLATIONS } from './i18n';
import {
  DEFAULT_SITE_SETTINGS,
  STARTER_COURSES,
  STARTER_FAQS,
  STARTER_LIVE_CLASSES,
  STARTER_NOTICES,
  STARTER_TEACHERS,
  STARTER_TESTIMONIALS,
} from './data/starterContent';
import type {
  Course,
  FaqItem,
  Language,
  LiveClass,
  Notice,
  SiteSettings,
  Teacher,
  Testimonial,
  UserProfile,
} from './types';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Header } from './components/Header';
import { HeroSlider } from './components/HeroSlider';
import { HomeShowcase } from './components/HomeShowcase';
import { AcademySections } from './components/AcademySections';
import { LiveClassroomModal } from './components/LiveClassroomModal';
import { AuthModal } from './components/AuthModal';
import { PortalModal } from './components/PortalModal';
import { Reveal } from './components/Reveal';
import { SeoHead } from './components/SeoHead';

function AppContent() {
  const [lang, setLang] = useState<Language>('bn');
  const [user, setUser] = useState<UserProfile | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [unverifiedAdminEmail, setUnverifiedAdminEmail] = useState(false);
  const [verifySent, setVerifySent] = useState(false);

  const [siteSettings, setSiteSettings] = useState<SiteSettings>(DEFAULT_SITE_SETTINGS);
  const [courses, setCourses] = useState<Course[]>(STARTER_COURSES);
  const [liveClasses, setLiveClasses] = useState<LiveClass[]>(STARTER_LIVE_CLASSES);
  const [notices, setNotices] = useState<Notice[]>(STARTER_NOTICES);
  const [teachers, setTeachers] = useState<Teacher[]>(STARTER_TEACHERS);
  const [testimonials, setTestimonials] = useState<Testimonial[]>(STARTER_TESTIMONIALS);
  const [faqs, setFaqs] = useState<FaqItem[]>(STARTER_FAQS);

  const [selectedCourseForAdmission, setSelectedCourseForAdmission] = useState<string>(
    STARTER_COURSES[0].id
  );
  const [activeLiveClass, setActiveLiveClass] = useState<LiveClass | null>(null);
  const [activeNotice, setActiveNotice] = useState<Notice | null>(null);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authInitialMode, setAuthInitialMode] = useState<'student' | 'admin'>('student');
  const [portalOpen, setPortalOpen] = useState(false);
  const [portalInitialTab, setPortalInitialTab] = useState<'student' | 'admin'>('student');

  // Update HTML lang and direction when switching বাংলা / EN
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = TRANSLATIONS[lang].dir;
  }, [lang]);

  // Fetch public catalog & CMS settings from Firestore (falls back cleanly to starter defaults)
  const fetchPublicData = useCallback(async () => {
    try {
      const [
        settingsSnap,
        coursesSnap,
        classesSnap,
        noticesSnap,
        teachersSnap,
        testiSnap,
        faqsSnap,
      ] = await Promise.all([
        getDoc(doc(db, 'siteSettings', 'main')),
        getDocs(query(collection(db, 'courses'), limit(50))),
        getDocs(query(collection(db, 'liveClasses'), limit(50))),
        getDocs(query(collection(db, 'notices'), limit(30))),
        getDocs(query(collection(db, 'teachers'), limit(30))),
        getDocs(query(collection(db, 'testimonials'), limit(30))),
        getDocs(query(collection(db, 'faqs'), limit(40))),
      ]);

      if (settingsSnap.exists()) {
        const remote = settingsSnap.data() as SiteSettings;
        setSiteSettings({
          ...DEFAULT_SITE_SETTINGS,
          ...remote,
          founderNameBn: remote.founderNameBn?.trim() || DEFAULT_SITE_SETTINGS.founderNameBn,
          founderNameEn: remote.founderNameEn?.trim() || DEFAULT_SITE_SETTINGS.founderNameEn,
          founderTitleBn: remote.founderTitleBn?.trim() || DEFAULT_SITE_SETTINGS.founderTitleBn,
          founderTitleEn: remote.founderTitleEn?.trim() || DEFAULT_SITE_SETTINGS.founderTitleEn,
          founderInitialsBn: remote.founderInitialsBn?.trim() || DEFAULT_SITE_SETTINGS.founderInitialsBn,
          founderInitialsEn: remote.founderInitialsEn?.trim() || DEFAULT_SITE_SETTINGS.founderInitialsEn,
        });
      }

      if (!coursesSnap.empty) {
        const fetchedCourses = coursesSnap.docs.map((d) => ({
          id: d.id,
          ...(d.data() as Omit<Course, 'id'>),
        }));
        setCourses(fetchedCourses);
        setSelectedCourseForAdmission((prev) => prev || fetchedCourses[0].id);
      }

      if (!classesSnap.empty) {
        setLiveClasses(
          classesSnap.docs.map((d) => ({
            id: d.id,
            ...(d.data() as Omit<LiveClass, 'id'>),
          }))
        );
      }

      if (!noticesSnap.empty) {
        setNotices(
          noticesSnap.docs.map((d) => ({
            id: d.id,
            ...(d.data() as Omit<Notice, 'id'>),
          }))
        );
      }

      if (!teachersSnap.empty) {
        const fetched = teachersSnap.docs
          .map((d) => ({ id: d.id, ...(d.data() as Omit<Teacher, 'id'>) }))
          .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
        setTeachers(fetched);
      }

      if (!testiSnap.empty) {
        const fetched = testiSnap.docs
          .map((d) => ({ id: d.id, ...(d.data() as Omit<Testimonial, 'id'>) }))
          .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
        setTestimonials(fetched);
      }

      if (!faqsSnap.empty) {
        const fetched = faqsSnap.docs
          .map((d) => ({ id: d.id, ...(d.data() as Omit<FaqItem, 'id'>) }))
          .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
        setFaqs(fetched);
      }
    } catch (err) {
      console.error('Public catalog load notice:', err);
    }
  }, []);

  useEffect(() => {
    void fetchPublicData();
  }, [fetchPublicData]);

  // Subscribe to Firebase Authentication state & sync user profile
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (fbUser) => {
      if (!fbUser) {
        setUser(null);
        setIsAdmin(false);
        setUnverifiedAdminEmail(false);
        setVerifySent(false);
        return;
      }

      const isSyntheticStudent = isStudentSyntheticEmail(fbUser.email);
      const isPendingAdminEmail =
        !fbUser.emailVerified &&
        Boolean(fbUser.email && fbUser.email.toLowerCase() === ADMIN_EMAIL.toLowerCase());
      setUnverifiedAdminEmail(isPendingAdminEmail);

      const emailAdmin =
        Boolean(fbUser.emailVerified) &&
        Boolean(fbUser.email && fbUser.email.toLowerCase() === ADMIN_EMAIL.toLowerCase());

      let markerAdmin = false;
      try {
        const adminSnap = await getDoc(doc(db, 'admins', fbUser.uid));
        markerAdmin = adminSnap.exists();
      } catch {
        markerAdmin = false;
      }

      const resolvedAdmin = emailAdmin || markerAdmin;
      setIsAdmin(resolvedAdmin);

      // Synthetic Student ID account: read admin-provisioned profile without overwriting
      if (isSyntheticStudent) {
        const baseProfile: UserProfile = {
          uid: fbUser.uid,
          displayName: (fbUser.displayName || 'শিক্ষার্থী').slice(0, 120),
          email: (fbUser.email || '').slice(0, 160),
          photoURL: fbUser.photoURL || '',
          role: 'student',
          studentId: extractStudentIdFromEmail(fbUser.email),
        };
        try {
          const snap = await getDoc(doc(db, 'users', fbUser.uid));
          if (snap.exists()) {
            const data = snap.data() as Partial<UserProfile>;
            setUser({
              ...baseProfile,
              displayName: data.displayName || baseProfile.displayName,
              studentId: data.studentId || baseProfile.studentId,
              courseId: data.courseId,
              courseTitle: data.courseTitle,
              batchName: data.batchName,
              accountStatus: data.accountStatus || 'active',
              country: data.country,
              phone: data.phone,
              role: 'student',
            });
          } else {
            setUser(baseProfile);
          }
        } catch {
          setUser(baseProfile);
        }
        return;
      }

      // Standard Google or Verified Email/Password account
      const profile: UserProfile = {
        uid: fbUser.uid,
        displayName: (fbUser.displayName || (resolvedAdmin ? 'Academy Admin' : 'শিক্ষার্থী')).slice(0, 120),
        email: (fbUser.email || '').slice(0, 160),
        photoURL: fbUser.photoURL || '',
        role: resolvedAdmin ? 'admin' : 'student',
      };
      setUser(profile);

      if (fbUser.emailVerified && fbUser.email) {
        try {
          const userRef = doc(db, 'users', fbUser.uid);
          const snap = await getDoc(userRef);
          if (!snap.exists()) {
            await setDoc(userRef, {
              uid: fbUser.uid,
              displayName: profile.displayName,
              email: profile.email,
              photoURL: profile.photoURL || '',
              role: resolvedAdmin ? 'admin' : 'student',
              createdAt: serverTimestamp(),
              updatedAt: serverTimestamp(),
            });
          } else {
            const existingData = snap.data() as Partial<UserProfile>;
            setUser({
              ...profile,
              studentId: existingData.studentId,
              courseId: existingData.courseId,
              courseTitle: existingData.courseTitle,
              batchName: existingData.batchName,
              accountStatus: existingData.accountStatus,
              country: existingData.country,
              phone: existingData.phone,
            });
            if (
              existingData.displayName !== profile.displayName ||
              (existingData.photoURL || '') !== (profile.photoURL || '')
            ) {
              await updateDoc(userRef, {
                displayName: profile.displayName,
                photoURL: profile.photoURL || '',
                updatedAt: serverTimestamp(),
              });
            }
          }
        } catch (error) {
          console.error('User profile sync error:', error);
        }
      }
    });

    return unsubscribe;
  }, []);

  const handleResendVerification = async () => {
    if (!auth.currentUser) return;
    try {
      await sendEmailVerification(auth.currentUser);
      setVerifySent(true);
    } catch {
      setVerifySent(false);
    }
  };

  const handleCheckAdminVerified = async () => {
    if (!auth.currentUser) return;
    try {
      await auth.currentUser.reload();
      await auth.currentUser.getIdToken(true);
      if (auth.currentUser.emailVerified) {
        setUnverifiedAdminEmail(false);
        setIsAdmin(true);
        setPortalInitialTab('admin');
        setPortalOpen(true);
      }
    } catch {
      // Keep banner displayed until verification completes
    }
  };

  const handleNavigate = (sectionId: string) => {
    if (sectionId === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleOpenAuth = (mode: 'student' | 'admin' = 'student') => {
    setAuthInitialMode(mode);
    setAuthModalOpen(true);
  };

  const handleOpenPortal = (tab: 'student' | 'admin' = 'student') => {
    if (!user) {
      handleOpenAuth(tab);
      return;
    }
    setPortalInitialTab(isAdmin ? 'admin' : 'student');
    setPortalOpen(true);
  };

  const statsList = [
    {
      value: siteSettings.stat1Value || TRANSLATIONS[lang].stats[0].value,
      label:
        lang === 'en'
          ? siteSettings.stat1LabelEn || TRANSLATIONS[lang].stats[0].label
          : siteSettings.stat1LabelBn || TRANSLATIONS[lang].stats[0].label,
    },
    {
      value: siteSettings.stat2Value || TRANSLATIONS[lang].stats[1].value,
      label:
        lang === 'en'
          ? siteSettings.stat2LabelEn || TRANSLATIONS[lang].stats[1].label
          : siteSettings.stat2LabelBn || TRANSLATIONS[lang].stats[1].label,
    },
    {
      value: siteSettings.stat3Value || TRANSLATIONS[lang].stats[2].value,
      label:
        lang === 'en'
          ? siteSettings.stat3LabelEn || TRANSLATIONS[lang].stats[2].label
          : siteSettings.stat3LabelBn || TRANSLATIONS[lang].stats[2].label,
    },
    {
      value: siteSettings.stat4Value || TRANSLATIONS[lang].stats[3].value,
      label:
        lang === 'en'
          ? siteSettings.stat4LabelEn || TRANSLATIONS[lang].stats[3].label
          : siteSettings.stat4LabelBn || TRANSLATIONS[lang].stats[3].label,
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#122119]">
      <SeoHead
        lang={lang}
        siteSettings={siteSettings}
        courses={courses}
        faqs={faqs}
      />
      {/* Unverified Admin Email/Password safety banner */}
      {unverifiedAdminEmail && (
        <div className="w-full bg-[#a80c24] text-white px-4 py-2.5 text-[13px] font-medium z-50">
          <div className="max-w-[1280px] mx-auto flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-[#f5cb4f] shrink-0" />
              {verifySent
                ? 'ভেরিফিকেশন লিংক ইমেইলে পাঠানো হয়েছে! ইনবক্স থেকে ক্লিক করে পেজটি রিফ্রেশ করুন।'
                : 'অ্যাডমিন নিরাপত্তা নিশ্চিত করতে আপনার ইমেইল (easylearnquranbd@gmail.com) ভেরিফাই করুন।'}
            </span>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleCheckAdminVerified}
                className="px-3 py-1 rounded-full bg-[#036635] hover:bg-[#024d27] text-white font-bold text-[12px] cursor-pointer"
              >
                ভেরিফাই করেছি — প্রবেশ করুন
              </button>
              {!verifySent && (
                <button
                  type="button"
                  onClick={handleResendVerification}
                  className="px-3 py-1 rounded-full bg-[#ebb834] text-[#102319] font-bold text-[12px] cursor-pointer"
                >
                  ভেরিফিকেশন লিংক পাঠান
                </button>
              )}
              <button
                type="button"
                onClick={() => void signOut(auth)}
                className="px-3 py-1 rounded-full bg-white/15 hover:bg-white/25 font-semibold text-[12px] cursor-pointer"
              >
                লগআউট
              </button>
            </div>
          </div>
        </div>
      )}

      <Header
        lang={lang}
        setLang={setLang}
        user={user}
        isAdmin={isAdmin}
        notices={notices}
        siteSettings={siteSettings}
        onOpenAuth={() => handleOpenAuth('student')}
        onOpenPortal={handleOpenPortal}
        onNavigate={handleNavigate}
        onNoticeClick={(n) => setActiveNotice(n)}
      />

      <main className="flex-1">
        <HeroSlider
          lang={lang}
          siteSettings={siteSettings}
          onPrimaryAction={(idx) =>
            handleNavigate(idx === 0 ? 'admission' : 'courses')
          }
          onSecondaryAction={(idx) =>
            handleNavigate(idx === 0 ? 'about' : 'routine')
          }
        />

        {/* Highlighted Emerald & Gold KPI Strip directly above Student Corner */}
        <section className="w-full bg-gradient-to-r from-[#013118] via-[#036635] to-[#013118] shadow-md relative overflow-hidden">
          <div className="w-full h-[3px] islamic-gold-stripe" aria-hidden="true" />
          <div
            className="pointer-events-none absolute inset-0 islamic-lattice-dark opacity-80"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(235,184,52,0.22),transparent_65%)]"
            aria-hidden="true"
          />
          <div className="relative max-w-[1280px] mx-auto px-3.5 sm:px-6 py-5 sm:py-8 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
            {statsList.map((stat, idx) => {
              const Icon = [Award, Globe, BookOpen, Radio][idx] || Award;
              return (
                <Reveal key={idx} delay={idx * 75}>
                  <div className="card-islamic-hover group h-full flex flex-col sm:flex-row items-center sm:items-center gap-2.5 sm:gap-4 rounded-2xl bg-[#013118]/60 hover:bg-[#013118]/85 border border-[#ebb834]/40 hover:border-[#f5c842]/80 px-3 py-3.5 sm:px-5 sm:py-4.5 text-center sm:text-left shadow-sm backdrop-blur-[2px]">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br from-[#f8da6d] via-[#ebb834] to-[#c99218] text-[#02381c] flex items-center justify-center shrink-0 shadow-sm transition-transform duration-300 group-hover:scale-105 group-hover:rotate-3">
                      <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
                    </div>
                    <div className="min-w-0">
                      <span className="block text-[18px] sm:text-[22px] lg:text-[24px] font-bold text-[#f7d05c] tabular-nums leading-tight tracking-tight">
                        {stat.value}
                      </span>
                      <span className="block text-[12px] sm:text-[13.5px] font-semibold text-white/95 mt-0.5 leading-snug">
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

        <HomeShowcase
          lang={lang}
          courses={courses}
          onOpenClasses={() =>
            user ? handleOpenPortal('student') : handleNavigate('routine')
          }
          onOpenResults={() => handleOpenPortal('student')}
          onNavigate={handleNavigate}
          onSelectCourse={setSelectedCourseForAdmission}
        />

        <AcademySections
          lang={lang}
          courses={courses}
          liveClasses={liveClasses}
          notices={notices}
          teachers={teachers}
          testimonials={testimonials}
          faqs={faqs}
          siteSettings={siteSettings}
          user={user}
          selectedCourseForAdmission={selectedCourseForAdmission}
          onSelectCourseForAdmission={setSelectedCourseForAdmission}
          onOpenAuth={() => handleOpenAuth('student')}
          onJoinLiveClass={(cls) => setActiveLiveClass(cls)}
          onNoticeClick={(n) => setActiveNotice(n)}
          onOpenPortal={handleOpenPortal}
          onNavigate={handleNavigate}
        />
      </main>

      {/* Notice Detail Modal */}
      {activeNotice && (
        <div
          className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4"
          onClick={() => setActiveNotice(null)}
        >
          <div
            className="animate-modal-in bg-white rounded-2xl max-w-lg w-full p-6 sm:p-7 border border-emerald-900/15 border-t-[4px] border-t-[#ebb834] shadow-xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveNotice(null)}
              className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-slate-100 text-slate-600 cursor-pointer"
              aria-label="Close notice"
            >
              <X className="w-5 h-5" />
            </button>
            <p className="text-[12.5px] font-bold text-[#a80c24] mb-1">
              {activeNotice.isUrgent
                ? lang === 'en'
                  ? 'Urgent Announcement'
                  : 'জরুরি ঘোষণা'
                : lang === 'en'
                ? 'Academic Notice'
                : 'একাডেমিক নোটিশ'}{' '}
              · {activeNotice.dateLabel}
            </p>
            <h3 className="text-[21px] font-bold text-[#122119] pr-8">
              {lang === 'en' ? activeNotice.titleEn : activeNotice.titleBn}
            </h3>
            <p className="text-[15px] text-slate-700 leading-[1.7] mt-4">
              {lang === 'en'
                ? activeNotice.contentEn || activeNotice.contentBn
                : activeNotice.contentBn}
            </p>
            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setActiveNotice(null)}
                className="px-6 py-2 rounded-full bg-[#036635] text-white font-bold text-[14px] cursor-pointer"
              >
                {lang === 'en' ? 'Close' : 'বন্ধ করুন'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Interactive Live Classroom Modal */}
      {activeLiveClass && (
        <LiveClassroomModal
          liveClass={activeLiveClass}
          lang={lang}
          user={user}
          onOpenAuth={() => handleOpenAuth('student')}
          onClose={() => setActiveLiveClass(null)}
        />
      )}

      {/* Unified Student & Admin Authentication Modal */}
      {authModalOpen && (
        <AuthModal
          lang={lang}
          initialMode={authInitialMode}
          onClose={() => setAuthModalOpen(false)}
          onSuccess={(mode) => {
            setPortalInitialTab(mode);
            setPortalOpen(true);
          }}
        />
      )}

      {/* Student Portal & Full CMS Admin Dashboard */}
      {portalOpen && user && (
        <PortalModal
          initialTab={portalInitialTab}
          lang={lang}
          user={user}
          isAdmin={isAdmin}
          courses={courses}
          liveClasses={liveClasses}
          notices={notices}
          teachers={teachers}
          testimonials={testimonials}
          faqs={faqs}
          siteSettings={siteSettings}
          onRefreshPublicData={fetchPublicData}
          onJoinLiveClass={(cls) => {
            setPortalOpen(false);
            setActiveLiveClass(cls);
          }}
          onClose={() => setPortalOpen(false)}
        />
      )}
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <AppContent />
    </ErrorBoundary>
  );
}
