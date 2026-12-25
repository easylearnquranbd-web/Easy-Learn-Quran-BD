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
import { AlertTriangle, ArrowUp, Award, BookOpen, Globe, Radio, X } from 'lucide-react';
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
  STARTER_ARTICLES,
  STARTER_COURSES,
  STARTER_FAQS,
  STARTER_GALLERY,
  STARTER_LIVE_CLASSES,
  STARTER_NOTICES,
  STARTER_PACKAGES,
  STARTER_POLICIES,
  STARTER_TEACHERS,
  STARTER_TESTIMONIALS,
} from './data/starterContent';
import type {
  Article,
  Course,
  FaqItem,
  FeePackage,
  GalleryItem,
  Language,
  LiveClass,
  Notice,
  PolicyDoc,
  PolicySlug,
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
import {
  ArticleReaderModal,
  GalleryLightboxModal,
  PolicyReaderModal,
} from './components/AcademyExtras';
import { LiveClassroomModal } from './components/LiveClassroomModal';
import { AuthModal } from './components/AuthModal';
import { PortalModal } from './components/PortalModal';
import { Reveal } from './components/Reveal';
import { SeoHead } from './components/SeoHead';
import { NotFoundView } from './components/NotFoundView';
import {
  getRouteByPath,
  getRouteBySectionId,
  normalizePathname,
} from './seo/routes';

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
  const [packages, setPackages] = useState<FeePackage[]>(STARTER_PACKAGES);
  const [articles, setArticles] = useState<Article[]>(STARTER_ARTICLES);
  const [gallery, setGallery] = useState<GalleryItem[]>(STARTER_GALLERY);
  const [policies, setPolicies] = useState<PolicyDoc[]>(STARTER_POLICIES);

  const [selectedCourseForAdmission, setSelectedCourseForAdmission] = useState<string>(
    STARTER_COURSES[0].id
  );
  const [activeLiveClass, setActiveLiveClass] = useState<LiveClass | null>(null);
  const [activeNotice, setActiveNotice] = useState<Notice | null>(null);
  const [activeArticle, setActiveArticle] = useState<Article | null>(null);
  const [activeGalleryItem, setActiveGalleryItem] = useState<GalleryItem | null>(null);
  const [activePolicySlug, setActivePolicySlug] = useState<PolicySlug | null>(null);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authInitialMode, setAuthInitialMode] = useState<'student' | 'admin'>('student');
  const [portalOpen, setPortalOpen] = useState(false);
  const [portalInitialTab, setPortalInitialTab] = useState<'student' | 'admin'>('student');
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [currentPath, setCurrentPath] = useState<string>(() =>
    typeof window !== 'undefined' ? normalizePathname(window.location.pathname) : '/'
  );
  const activeRoute = getRouteByPath(currentPath);
  const isNotFound = !activeRoute;

  // Sync browser back/forward navigation
  useEffect(() => {
    const onPopState = () => {
      setCurrentPath(normalizePathname(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Scroll smoothly to the corresponding section when visiting a clean public route directly
  useEffect(() => {
    if (!activeRoute) return;
    if (activeRoute.key === 'home') return;
    const timer = window.setTimeout(() => {
      const el = document.getElementById(activeRoute.sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 120);
    return () => window.clearTimeout(timer);
  }, [activeRoute?.path]);

  // Update HTML lang and direction when switching বাংলা / EN
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = TRANSLATIONS[lang].dir;
  }, [lang]);

  // Show subtle scroll-to-top control only after scrolling down past the hero
  useEffect(() => {
    const onScroll = () => setShowScrollTop(window.scrollY > 560);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close topmost reader or auth modal on Escape without disturbing unsaved dashboard edits
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      if (activeNotice) {
        setActiveNotice(null);
      } else if (activeLiveClass) {
        setActiveLiveClass(null);
      } else if (activeArticle) {
        setActiveArticle(null);
      } else if (activeGalleryItem) {
        setActiveGalleryItem(null);
      } else if (activePolicySlug) {
        setActivePolicySlug(null);
      } else if (authModalOpen) {
        setAuthModalOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeNotice, activeLiveClass, activeArticle, activeGalleryItem, activePolicySlug, authModalOpen]);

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
        packagesSnap,
        articlesSnap,
        gallerySnap,
        policiesSnap,
      ] = await Promise.all([
        getDoc(doc(db, 'siteSettings', 'main')),
        getDocs(query(collection(db, 'courses'), limit(50))),
        getDocs(query(collection(db, 'liveClasses'), limit(50))),
        getDocs(query(collection(db, 'notices'), limit(30))),
        getDocs(query(collection(db, 'teachers'), limit(30))),
        getDocs(query(collection(db, 'testimonials'), limit(30))),
        getDocs(query(collection(db, 'faqs'), limit(40))),
        getDocs(query(collection(db, 'packages'), limit(30))),
        getDocs(query(collection(db, 'articles'), limit(30))),
        getDocs(query(collection(db, 'gallery'), limit(30))),
        getDocs(query(collection(db, 'policies'), limit(30))),
      ]);

      if (settingsSnap.exists()) {
        const remote = settingsSnap.data() as SiteSettings;
        setSiteSettings({
          ...DEFAULT_SITE_SETTINGS,
          ...remote,
          founderNameBn:
            typeof remote.founderNameBn === 'string'
              ? remote.founderNameBn.trim()
              : DEFAULT_SITE_SETTINGS.founderNameBn,
          founderNameEn:
            typeof remote.founderNameEn === 'string'
              ? remote.founderNameEn.trim()
              : DEFAULT_SITE_SETTINGS.founderNameEn,
          founderTitleBn:
            typeof remote.founderTitleBn === 'string'
              ? remote.founderTitleBn.trim()
              : DEFAULT_SITE_SETTINGS.founderTitleBn,
          founderTitleEn:
            typeof remote.founderTitleEn === 'string'
              ? remote.founderTitleEn.trim()
              : DEFAULT_SITE_SETTINGS.founderTitleEn,
          founderInitialsBn:
            typeof remote.founderInitialsBn === 'string'
              ? remote.founderInitialsBn.trim()
              : DEFAULT_SITE_SETTINGS.founderInitialsBn,
          founderInitialsEn:
            typeof remote.founderInitialsEn === 'string'
              ? remote.founderInitialsEn.trim()
              : DEFAULT_SITE_SETTINGS.founderInitialsEn,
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
        const remoteClasses = classesSnap.docs.map((d) => ({
          id: d.id,
          ...(d.data() as Omit<LiveClass, 'id'>),
        }));
        const remoteIds = new Set(remoteClasses.map((c) => c.id));
        const isSingleStarterOverride =
          remoteClasses.length === 1 &&
          STARTER_LIVE_CLASSES.some((s) => s.id === remoteClasses[0].id);
        const mergedClasses = isSingleStarterOverride
          ? [
              ...remoteClasses,
              ...STARTER_LIVE_CLASSES.filter((s) => !remoteIds.has(s.id)),
            ]
          : remoteClasses;
        const statusRank = (s: LiveClass['status']) =>
          s === 'live' ? 0 : s === 'scheduled' ? 1 : 2;
        mergedClasses.sort((a, b) => statusRank(a.status) - statusRank(b.status));
        setLiveClasses(mergedClasses);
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

      if (!packagesSnap.empty) {
        const fetched = packagesSnap.docs
          .map((d) => ({ id: d.id, ...(d.data() as Omit<FeePackage, 'id'>) }))
          .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
        setPackages(fetched);
      }

      if (!articlesSnap.empty) {
        const fetched = articlesSnap.docs
          .map((d) => ({ id: d.id, ...(d.data() as Omit<Article, 'id'>) }))
          .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
        setArticles(fetched);
      }

      if (!gallerySnap.empty) {
        const fetched = gallerySnap.docs
          .map((d) => ({ id: d.id, ...(d.data() as Omit<GalleryItem, 'id'>) }))
          .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
        setGallery(fetched);
      }

      if (!policiesSnap.empty) {
        const fetched = policiesSnap.docs
          .map((d) => ({ id: d.id, ...(d.data() as Omit<PolicyDoc, 'id'>) }))
          .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
        setPolicies(fetched);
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

      // Standard Email/Password account (admin requires verification; students enter immediately)
      const profile: UserProfile = {
        uid: fbUser.uid,
        displayName: (fbUser.displayName || (resolvedAdmin ? 'Academy Admin' : 'শিক্ষার্থী')).slice(0, 120),
        email: (fbUser.email || '').slice(0, 160),
        photoURL: fbUser.photoURL || '',
        role: resolvedAdmin ? 'admin' : 'student',
      };
      setUser(profile);

      try {
        const userRef = doc(db, 'users', fbUser.uid);
        const snap = await getDoc(userRef);
        if (snap.exists()) {
          const existingData = snap.data() as Partial<UserProfile>;
          setUser({
            ...profile,
            displayName: existingData.displayName || profile.displayName,
            studentId: existingData.studentId,
            courseId: existingData.courseId,
            courseTitle: existingData.courseTitle,
            batchName: existingData.batchName,
            accountStatus: existingData.accountStatus || 'active',
            country: existingData.country,
            phone: existingData.phone,
            role: resolvedAdmin ? 'admin' : 'student',
          });
          if (
            fbUser.emailVerified &&
            fbUser.email &&
            ((!existingData.displayName && Boolean(fbUser.displayName)) ||
              (existingData.photoURL || '') !== (profile.photoURL || ''))
          ) {
            await updateDoc(userRef, {
              displayName: existingData.displayName || profile.displayName,
              photoURL: profile.photoURL || '',
              updatedAt: serverTimestamp(),
            });
          }
        } else if (fbUser.emailVerified && fbUser.email) {
          // Verified accounts without a profile doc are safe to initialize here.
          // Newly registered unverified student accounts are written directly by the admission form.
          await setDoc(userRef, {
            uid: fbUser.uid,
            displayName: profile.displayName,
            email: profile.email,
            photoURL: profile.photoURL || '',
            role: resolvedAdmin ? 'admin' : 'student',
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
        }
      } catch (error) {
        console.error('User profile sync error:', error);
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

  const navigateToPath = (nextPath: string, sectionId?: string) => {
    const cleanPath = normalizePathname(nextPath);
    if (window.location.pathname !== cleanPath) {
      window.history.pushState(null, '', cleanPath);
    }
    setCurrentPath(cleanPath);
    const targetSection = sectionId || getRouteByPath(cleanPath)?.sectionId || 'home';
    window.setTimeout(() => {
      if (targetSection === 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        const el = document.getElementById(targetSection);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 60);
  };

  const handleNavigate = (sectionId: string) => {
    const matchedRoute = getRouteBySectionId(sectionId);
    if (matchedRoute) {
      const cleanPath = matchedRoute.path;
      const wasNotFound = !getRouteByPath(currentPath);
      if (window.location.pathname !== cleanPath) {
        window.history.pushState(null, '', cleanPath);
      }
      setCurrentPath(cleanPath);
      const performScroll = () => {
        if (sectionId === 'home') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
          return;
        }
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      };
      if (wasNotFound) {
        window.setTimeout(performScroll, 80);
      } else {
        performScroll();
      }
      return;
    }

    // Secondary on-page anchors (e.g. routine, admission, gallery, faq)
    if (!getRouteByPath(currentPath)) {
      window.history.pushState(null, '', `/#${sectionId}`);
      setCurrentPath('/');
      window.setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
      return;
    }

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
    <div className="min-h-screen flex flex-col bg-white text-[#122119] overflow-x-clip">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#036635] focus:text-white focus:font-bold focus:shadow-lg"
      >
        {lang === 'en' ? 'Skip to main content' : 'মূল কন্টেন্টে যান'}
      </a>
      <SeoHead
        lang={lang}
        activeRoute={activeRoute}
        isNotFound={isNotFound}
        isPrivateModalOpen={portalOpen || authModalOpen}
        siteSettings={siteSettings}
        courses={courses}
        teachers={teachers}
        testimonials={testimonials}
        packages={packages}
        articles={articles}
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

      <main id="main-content" className="flex-1">
        {isNotFound ? (
          <NotFoundView
            lang={lang}
            invalidPath={currentPath}
            onNavigatePath={navigateToPath}
          />
        ) : (
        <>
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

        {/* Highlighted Royal Emerald & Antique Gold KPI Strip */}
        <section className="w-full islamic-emerald-royal shadow-lg relative overflow-hidden">
          <div className="w-full h-[3px] islamic-gold-stripe" aria-hidden="true" />
          <div
            className="pointer-events-none absolute inset-0 islamic-lattice-dark opacity-85"
            aria-hidden="true"
          />
          <div
            className="animate-float-gentle pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[560px] h-[280px] rounded-full islamic-ambient-glow"
            aria-hidden="true"
          />
          <div className="relative max-w-[1280px] mx-auto px-3.5 sm:px-6 py-6 sm:py-9 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
            {statsList.map((stat, idx) => {
              const Icon = [Award, Globe, BookOpen, Radio][idx] || Award;
              return (
                <Reveal key={idx} delay={idx * 80} variant="scale">
                  <div className="card-islamic-hover group h-full flex flex-col sm:flex-row items-center gap-2.5 sm:gap-4 rounded-2xl bg-[#012915]/70 hover:bg-[#012915]/90 border border-[#e5b83b]/35 hover:border-[#f7e194]/80 px-3 py-4 sm:px-5 sm:py-5 text-center sm:text-left shadow-sm backdrop-blur-[2px]">
                    <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br from-[#f9e69d] via-[#e5b83b] to-[#c4921a] text-[#012915] flex items-center justify-center shrink-0 shadow-md transition-transform duration-300 group-hover:scale-105 group-hover:rotate-3">
                      <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
                    </div>
                    <div className="min-w-0">
                      <span className="block text-[18px] sm:text-[22px] lg:text-[24px] font-bold text-[#f7dc7a] tabular-nums leading-tight tracking-tight">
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
          packages={packages}
          articles={articles}
          gallery={gallery}
          policies={policies}
          siteSettings={siteSettings}
          user={user}
          selectedCourseForAdmission={selectedCourseForAdmission}
          onSelectCourseForAdmission={setSelectedCourseForAdmission}
          onOpenAuth={() => handleOpenAuth('student')}
          onJoinLiveClass={(cls) => setActiveLiveClass(cls)}
          onNoticeClick={(n) => setActiveNotice(n)}
          onReadArticle={(art) => setActiveArticle(art)}
          onOpenLightbox={(item) => setActiveGalleryItem(item)}
          onOpenPolicy={(slug) => setActivePolicySlug(slug)}
          onOpenPortal={handleOpenPortal}
          onNavigate={handleNavigate}
        />
        </>
        )}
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
          onGoToAdmission={() => handleNavigate('admission')}
        />
      )}

      {/* Reader Modals for Articles, Gallery Lightbox, and Official Policies */}
      {activeArticle && (
        <ArticleReaderModal
          article={activeArticle}
          lang={lang}
          onClose={() => setActiveArticle(null)}
        />
      )}

      {activeGalleryItem && (
        <GalleryLightboxModal
          item={activeGalleryItem}
          lang={lang}
          onClose={() => setActiveGalleryItem(null)}
        />
      )}

      {activePolicySlug && (
        <PolicyReaderModal
          policies={policies}
          activeSlug={activePolicySlug}
          onSelectSlug={(slug) => setActivePolicySlug(slug)}
          lang={lang}
          onClose={() => setActivePolicySlug(null)}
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
          packages={packages}
          articles={articles}
          gallery={gallery}
          policies={policies}
          siteSettings={siteSettings}
          onRefreshPublicData={fetchPublicData}
          onJoinLiveClass={(cls) => {
            setPortalOpen(false);
            setActiveLiveClass(cls);
          }}
          onClose={() => setPortalOpen(false)}
        />
      )}
      {/* Subtle Scroll-to-Top Helper (no pulsing dots) */}
      {showScrollTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label={lang === 'en' ? 'Back to top' : 'উপরে ফিরুন'}
          title={lang === 'en' ? 'Back to top' : 'উপরে ফিরুন'}
          className="fixed bottom-5 right-5 z-30 w-10 h-10 rounded-full bg-[#036635] hover:bg-[#024523] text-[#f5df98] border border-[#ebb834]/50 shadow-lg flex items-center justify-center transition-transform duration-200 hover:-translate-y-0.5 cursor-pointer"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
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
