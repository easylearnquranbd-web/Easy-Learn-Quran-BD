import { type ComponentType, Suspense, lazy, useCallback, useEffect, useState } from 'react';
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
import { AlertTriangle, ArrowUp, X } from 'lucide-react';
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
import { Footer } from './components/Footer';
import { PageBanner } from './components/PageBanner';
import { HomePage } from './components/HomePage';
import { SeoHead } from './components/SeoHead';

import type { CourseDetailPage as CourseDetailPageType } from './components/CourseDetailPage';
import type { BlogArticlePage as BlogArticlePageType } from './components/BlogArticlePage';
import type { PolicyPage as PolicyPageType } from './components/PolicyPage';
import type { AcademySections as AcademySectionsType } from './components/AcademySections';
import type { TrustSections as TrustSectionsType } from './components/TrustSections';
import type { NotFoundView as NotFoundViewType } from './components/NotFoundView';

export interface PublicRouteComponents {
  CourseDetailPage?: typeof CourseDetailPageType;
  BlogArticlePage?: typeof BlogArticlePageType;
  PolicyPage?: typeof PolicyPageType;
  AcademySections?: typeof AcademySectionsType;
  TrustSections?: typeof TrustSectionsType;
  NotFoundView?: typeof NotFoundViewType;
}

export interface AppProps {
  initialPath?: string;
  publicComponents?: PublicRouteComponents;
}

const LazyCourseDetailPage = lazy(() =>
  import('./components/CourseDetailPage').then((m) => ({ default: m.CourseDetailPage }))
);
const LazyBlogArticlePage = lazy(() =>
  import('./components/BlogArticlePage').then((m) => ({ default: m.BlogArticlePage }))
);
const LazyPolicyPage = lazy(() =>
  import('./components/PolicyPage').then((m) => ({ default: m.PolicyPage }))
);
const LazyAcademySections = lazy(() =>
  import('./components/AcademySections').then((m) => ({ default: m.AcademySections }))
);
const LazyTrustSections = lazy(() =>
  import('./components/TrustSections').then((m) => ({ default: m.TrustSections }))
);
const ArticleReaderModal = lazy(() =>
  import('./components/AcademyExtras').then((m) => ({ default: m.ArticleReaderModal }))
);
const GalleryLightboxModal = lazy(() =>
  import('./components/AcademyExtras').then((m) => ({ default: m.GalleryLightboxModal }))
);
const PolicyReaderModal = lazy(() =>
  import('./components/AcademyExtras').then((m) => ({ default: m.PolicyReaderModal }))
);
const LiveClassroomModal = lazy(() =>
  import('./components/LiveClassroomModal').then((m) => ({ default: m.LiveClassroomModal }))
);
const AuthModal = lazy(() =>
  import('./components/AuthModal').then((m) => ({ default: m.AuthModal }))
);
const PortalModal = lazy(() =>
  import('./components/PortalModal').then((m) => ({ default: m.PortalModal }))
);
const LazyNotFoundView = lazy(() =>
  import('./components/NotFoundView').then((m) => ({ default: m.NotFoundView }))
);
import {
  getRedirectTarget,
  getRouteByPath,
  getRouteBySectionId,
  normalizePathname,
} from './seo/routes';

function AppContent({ initialPath, publicComponents }: AppProps) {
  const CourseDetailPage: ComponentType<Parameters<typeof CourseDetailPageType>[0]> =
    publicComponents?.CourseDetailPage || LazyCourseDetailPage;
  const BlogArticlePage: ComponentType<Parameters<typeof BlogArticlePageType>[0]> =
    publicComponents?.BlogArticlePage || LazyBlogArticlePage;
  const PolicyPage: ComponentType<Parameters<typeof PolicyPageType>[0]> =
    publicComponents?.PolicyPage || LazyPolicyPage;
  const AcademySections: ComponentType<Parameters<typeof AcademySectionsType>[0]> =
    publicComponents?.AcademySections || LazyAcademySections;
  const TrustSections: ComponentType<Parameters<typeof TrustSectionsType>[0]> =
    publicComponents?.TrustSections || LazyTrustSections;
  const NotFoundView: ComponentType<Parameters<typeof NotFoundViewType>[0]> =
    publicComponents?.NotFoundView || LazyNotFoundView;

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

  const [currentPath, setCurrentPath] = useState<string>(() => {
    if (initialPath) {
      const redirect = getRedirectTarget(initialPath);
      return redirect || normalizePathname(initialPath);
    }
    if (typeof window === 'undefined') return '/';
    const redirect = getRedirectTarget(window.location.pathname);
    if (redirect) {
      window.history.replaceState(null, '', redirect);
      return redirect;
    }
    return normalizePathname(window.location.pathname);
  });

  const activeRoute = getRouteByPath(currentPath);
  const isNotFound = !activeRoute;
  const isEn = lang === 'en';

  // Sync browser back/forward navigation
  useEffect(() => {
    const onPopState = () => {
      const redirect = getRedirectTarget(window.location.pathname);
      if (redirect) {
        window.history.replaceState(null, '', redirect);
        setCurrentPath(redirect);
      } else {
        setCurrentPath(normalizePathname(window.location.pathname));
      }
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Update HTML lang and direction when switching বাংলা / EN
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = TRANSLATIONS[lang].dir;
  }, [lang]);

  // Subtle scroll-to-top helper
  useEffect(() => {
    const onScroll = () => setShowScrollTop(window.scrollY > 560);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close topmost modal on Escape
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      if (activeNotice) setActiveNotice(null);
      else if (activeLiveClass) setActiveLiveClass(null);
      else if (activeArticle) setActiveArticle(null);
      else if (activeGalleryItem) setActiveGalleryItem(null);
      else if (activePolicySlug) setActivePolicySlug(null);
      else if (authModalOpen) setAuthModalOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeNotice, activeLiveClass, activeArticle, activeGalleryItem, activePolicySlug, authModalOpen]);

  // Fetch public catalog & CMS settings from Firestore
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

  const navigateToPath = (nextPath: string) => {
    const redirect = getRedirectTarget(nextPath);
    const cleanPath = redirect || normalizePathname(nextPath);
    if (window.location.pathname !== cleanPath) {
      window.history.pushState(null, '', cleanPath);
    }
    setCurrentPath(cleanPath);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigate = (sectionId: string) => {
    if (sectionId === 'free-trial') {
      navigateToPath('/free-trial/');
      return;
    }
    if (sectionId === 'routine' || sectionId === 'notices') {
      navigateToPath('/how-classes-work/');
      return;
    }
    const matchedRoute = getRouteBySectionId(sectionId);
    if (matchedRoute) {
      navigateToPath(matchedRoute.path);
      return;
    }
    navigateToPath('/');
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

  const academyProps = {
    lang,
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
    user,
    selectedCourseForAdmission,
    onSelectCourseForAdmission: setSelectedCourseForAdmission,
    onOpenAuth: () => handleOpenAuth('student'),
    onJoinLiveClass: (cls: LiveClass) => setActiveLiveClass(cls),
    onNoticeClick: (n: Notice) => setActiveNotice(n),
    onReadArticle: (art: Article) => setActiveArticle(art),
    onOpenLightbox: (item: GalleryItem) => setActiveGalleryItem(item),
    onOpenPolicy: (slug: PolicySlug) => {
      const pathMap: Record<PolicySlug, string> = {
        'payment-refund': '/payment-refund-policy/',
        privacy: '/privacy-policy/',
        terms: '/terms-and-conditions/',
        'child-safety': '/child-protection-policy/',
        cancellation: '/class-cancellation-policy/',
      };
      navigateToPath(pathMap[slug] || '/privacy-policy/');
    },
    onOpenPortal: handleOpenPortal,
    onNavigate: handleNavigate,
    onNavigatePath: navigateToPath,
    hideFooter: true,
  };

  const renderActivePage = () => {
    if (isNotFound || !activeRoute) {
      return (
        <NotFoundView
          lang={lang}
          invalidPath={currentPath}
          onNavigatePath={navigateToPath}
        />
      );
    }

    if (activeRoute.kind === 'home') {
      return (
        <HomePage
          lang={lang}
          siteSettings={siteSettings}
          teachers={teachers}
          testimonials={testimonials}
          packages={packages}
          articles={articles}
          gallery={gallery}
          faqs={faqs}
          onNavigatePath={navigateToPath}
          onOpenLightbox={(item) => setActiveGalleryItem(item)}
        />
      );
    }

    if (activeRoute.kind === 'course-detail' && activeRoute.slug) {
      return (
        <CourseDetailPage
          slug={activeRoute.slug}
          lang={lang}
          siteSettings={siteSettings}
          onNavigatePath={navigateToPath}
          onSelectCourseForAdmission={setSelectedCourseForAdmission}
        />
      );
    }

    if (activeRoute.kind === 'policy' && activeRoute.slug) {
      return (
        <PolicyPage
          policySlug={activeRoute.slug}
          lang={lang}
          policies={policies}
          siteSettings={siteSettings}
          onNavigatePath={navigateToPath}
        />
      );
    }

    if (activeRoute.kind === 'blog-article' && activeRoute.slug) {
      return (
        <BlogArticlePage
          slug={activeRoute.slug}
          lang={lang}
          articles={articles}
          onNavigatePath={navigateToPath}
        />
      );
    }

    // Dedicated Main Section Pages (15 routes)
    const bannerTitle = isEn ? activeRoute.breadcrumbEn : activeRoute.breadcrumbBn;
    const bannerSub = isEn ? activeRoute.descriptionEn : activeRoute.descriptionBn;
    const banner = (showCtas = false) => (
      <PageBanner
        lang={lang}
        kicker={isEn ? 'Easy Learn Quran Bangladesh' : 'সহজ কুরআন শিক্ষা বাংলাদেশ'}
        title={bannerTitle}
        subtitle={bannerSub}
        breadcrumbs={[{ label: bannerTitle }]}
        onNavigatePath={navigateToPath}
        showCtas={showCtas}
        whatsappNumber={siteSettings.whatsappNumber}
      />
    );

    switch (activeRoute.key) {
      case 'about':
        return (
          <>
            {banner(true)}
            <AcademySections {...academyProps} onlySections={['about']} />
            <TrustSections
              lang={lang}
              teachers={teachers}
              testimonials={testimonials}
              faqs={faqs}
              siteSettings={siteSettings}
              onNavigate={handleNavigate}
              onlySections={['teachers']}
            />
          </>
        );
      case 'courses':
        return (
          <>
            {banner(true)}
            <AcademySections {...academyProps} onlySections={['courses', 'packages']} />
          </>
        );
      case 'teachers':
        return (
          <>
            {banner(true)}
            <TrustSections
              lang={lang}
              teachers={teachers}
              testimonials={testimonials}
              faqs={faqs}
              siteSettings={siteSettings}
              onNavigate={handleNavigate}
              onlySections={['teachers']}
            />
          </>
        );
      case 'packages':
        return (
          <>
            {banner(true)}
            <AcademySections {...academyProps} onlySections={['packages']} />
          </>
        );
      case 'trial':
        return (
          <>
            {banner(false)}
            <AcademySections {...academyProps} onlySections={['trial']} />
          </>
        );
      case 'testimonials':
        return (
          <>
            {banner(true)}
            <TrustSections
              lang={lang}
              teachers={teachers}
              testimonials={testimonials}
              faqs={faqs}
              siteSettings={siteSettings}
              onNavigate={handleNavigate}
              onlySections={['testimonials']}
            />
          </>
        );
      case 'resources':
        return (
          <>
            {banner(false)}
            <AcademySections {...academyProps} onlySections={['resources']} />
          </>
        );
      case 'contact':
        return (
          <>
            {banner(false)}
            <AcademySections {...academyProps} onlySections={['contact']} />
          </>
        );
      case 'faq':
        return (
          <>
            {banner(true)}
            <TrustSections
              lang={lang}
              teachers={teachers}
              testimonials={testimonials}
              faqs={faqs}
              siteSettings={siteSettings}
              onNavigate={handleNavigate}
              onlySections={['faq']}
            />
          </>
        );
      case 'how-it-works':
        return (
          <>
            {banner(true)}
            <TrustSections
              lang={lang}
              teachers={teachers}
              testimonials={testimonials}
              faqs={faqs}
              siteSettings={siteSettings}
              onNavigate={handleNavigate}
              onlySections={['how-it-works']}
            />
            <AcademySections {...academyProps} onlySections={['routine', 'notices']} />
          </>
        );
      case 'methodology':
        return (
          <>
            {banner(true)}
            <AcademySections {...academyProps} onlySections={['methodology']} />
          </>
        );
      case 'student-progress':
        return (
          <>
            {banner(true)}
            <AcademySections {...academyProps} onlySections={['student-progress']} />
          </>
        );
      case 'gallery':
        return (
          <>
            {banner(false)}
            <AcademySections {...academyProps} onlySections={['gallery']} />
          </>
        );
      case 'join-us':
        return (
          <>
            {banner(false)}
            <AcademySections {...academyProps} onlySections={['join-us']} />
          </>
        );
      case 'admission':
        return (
          <>
            {banner(false)}
            <AcademySections {...academyProps} onlySections={['admission']} />
          </>
        );
      default:
        return (
          <NotFoundView
            lang={lang}
            invalidPath={currentPath}
            onNavigatePath={navigateToPath}
          />
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#122119] overflow-x-clip">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#036635] focus:text-white focus:font-bold focus:shadow-lg"
      >
        {isEn ? 'Skip to main content' : 'মূল কন্টেন্টে যান'}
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
                  className="px-3 py-1 rounded-full bg-[#D4AF37] text-[#0B3D2E] font-bold text-[12px] cursor-pointer"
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
        currentPath={currentPath}
        showTicker={activeRoute?.kind === 'home'}
        onOpenAuth={() => handleOpenAuth('student')}
        onOpenPortal={handleOpenPortal}
        onNavigatePath={navigateToPath}
        onNoticeClick={(n) => setActiveNotice(n)}
      />

      <main id="main-content" className="flex-1">
        <div key={currentPath} className="animate-page-enter">
          <Suspense
            fallback={
              <div className="min-h-[420px] flex items-center justify-center bg-[#F8FAF7] text-[#064E3B] text-[14.5px] font-semibold">
                {isEn ? 'Loading...' : 'লোড হচ্ছে...'}
              </div>
            }
          >
            {renderActivePage()}
          </Suspense>
        </div>
      </main>

      <Footer
        lang={lang}
        policies={policies}
        siteSettings={siteSettings}
        user={user}
        onOpenAuth={() => handleOpenAuth('student')}
        onOpenPortal={handleOpenPortal}
        onNavigatePath={navigateToPath}
      />

      {/* Notice Detail Modal */}
      {activeNotice && (
        <div
          className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4"
          onClick={() => setActiveNotice(null)}
        >
          <div
            className="animate-modal-in bg-white rounded-2xl max-w-lg w-full p-6 sm:p-7 border border-emerald-900/15 border-t-[3px] border-t-[#D4AF37] shadow-xl relative"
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
                ? isEn ? 'Urgent Announcement' : 'জরুরি ঘোষণা'
                : isEn ? 'Academic Notice' : 'একাডেমিক নোটিশ'}{' '}
              · {activeNotice.dateLabel}
            </p>
            <h3 className="text-[21px] font-bold text-[#25352E] pr-8">
              {isEn ? activeNotice.titleEn : activeNotice.titleBn}
            </h3>
            <p className="text-[15px] text-slate-700 leading-[1.7] mt-4">
              {isEn ? activeNotice.contentEn || activeNotice.contentBn : activeNotice.contentBn}
            </p>
            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setActiveNotice(null)}
                className="px-6 py-2 rounded-full bg-[#064E3B] hover:bg-[#0B3D2E] text-white font-bold text-[14px] cursor-pointer transition-colors"
              >
                {isEn ? 'Close' : 'বন্ধ করুন'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Interactive Live Classroom Modal */}
      {activeLiveClass && (
        <Suspense fallback={null}>
          <LiveClassroomModal
            liveClass={activeLiveClass}
            lang={lang}
            user={user}
            onOpenAuth={() => handleOpenAuth('student')}
            onClose={() => setActiveLiveClass(null)}
          />
        </Suspense>
      )}

      {/* Unified Student & Admin Authentication Modal */}
      {authModalOpen && (
        <Suspense fallback={null}>
          <AuthModal
            lang={lang}
            initialMode={authInitialMode}
            onClose={() => setAuthModalOpen(false)}
            onSuccess={(mode) => {
              setPortalInitialTab(mode);
              setPortalOpen(true);
            }}
            onGoToAdmission={() => navigateToPath('/admission/')}
          />
        </Suspense>
      )}

      {/* Reader Modals */}
      {activeArticle && (
        <Suspense fallback={null}>
          <ArticleReaderModal
            article={activeArticle}
            lang={lang}
            onClose={() => setActiveArticle(null)}
          />
        </Suspense>
      )}

      {activeGalleryItem && (
        <Suspense fallback={null}>
          <GalleryLightboxModal
            item={activeGalleryItem}
            lang={lang}
            onClose={() => setActiveGalleryItem(null)}
          />
        </Suspense>
      )}

      {activePolicySlug && (
        <Suspense fallback={null}>
          <PolicyReaderModal
            policies={policies}
            activeSlug={activePolicySlug}
            onSelectSlug={(slug) => setActivePolicySlug(slug)}
            lang={lang}
            onClose={() => setActivePolicySlug(null)}
          />
        </Suspense>
      )}

      {/* Student Portal & Full CMS Admin Dashboard */}
      {portalOpen && user && (
        <Suspense fallback={null}>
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
        </Suspense>
      )}

      {showScrollTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label={isEn ? 'Back to top' : 'উপরে ফিরুন'}
          title={isEn ? 'Back to top' : 'উপরে ফিরুন'}
          className="fixed bottom-5 right-5 z-30 w-10 h-10 rounded-full bg-[#036635] hover:bg-[#024523] text-[#f5df98] border border-[#ebb834]/50 shadow-lg flex items-center justify-center transition-transform duration-200 hover:-translate-y-0.5 cursor-pointer"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}

export default function App(props: AppProps) {
  return (
    <ErrorBoundary>
      <AppContent {...props} />
    </ErrorBoundary>
  );
}
