import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  writeBatch,
} from 'firebase/firestore';
import { signOut } from 'firebase/auth';
import {
  AlertCircle,
  Award,
  Bell,
  BookOpen,
  CalendarCheck,
  Check,
  CheckCircle2,
  Copy,
  Database,
  Edit3,
  Eye,
  EyeOff,
  FileText,
  Globe,
  GraduationCap,
  HeartHandshake,
  HelpCircle,
  Image as ImageIcon,
  Inbox,
  KeyRound,
  Layers,
  LayoutDashboard,
  LogOut,
  Mail,
  MessageCircle,
  MessageSquareQuote,
  Newspaper,
  Plus,
  Radio,
  RefreshCw,
  Search,
  Settings,
  ShieldCheck,
  Sparkles,
  Trash2,
  UserCheck,
  UserPlus,
  Users,
  X,
  XCircle,
} from 'lucide-react';
import {
  auth,
  buildMailtoCredentialUrl,
  buildWhatsAppCredentialUrl,
  createStudentAuthAccount,
  db,
  generateStudentId,
} from '../firebase';
import { AcademyLogo } from './AcademyLogo';
import {
  DAY_LABELS,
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
} from '../data/starterContent';
import {
  EMAIL_REGEX,
  FIELD_LIMITS,
  type Admission,
  type AdmissionStatus,
  type Article,
  type ArticleCategory,
  type BatchType,
  type ClassStatus,
  type Course,
  type CourseCategory,
  type DayOfWeek,
  type FaqItem,
  type FeePackage,
  type GalleryItem,
  type GalleryMediaType,
  type Inquiry,
  type JoinApplication,
  type JoinStatus,
  type Language,
  type LiveClass,
  type Notice,
  type NoticeCategory,
  type PolicyDoc,
  type SiteSettings,
  type StudentProgress,
  type Teacher,
  type Testimonial,
  type TrialBooking,
  type TrialStatus,
  type UserProfile,
} from '../types';

export interface AdminDashboardProps {
  lang: Language;
  user: UserProfile;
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
  onSwitchToStudentView?: () => void;
  onClose: () => void;
}

type AdminTab =
  | 'overview'
  | 'students'
  | 'admissions'
  | 'trials'
  | 'joins'
  | 'progress'
  | 'site'
  | 'courses'
  | 'packages'
  | 'classes'
  | 'notices'
  | 'articles'
  | 'gallery'
  | 'teachers'
  | 'testimonials'
  | 'faqs'
  | 'policies'
  | 'inquiries';

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  lang,
  user,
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
  onSwitchToStudentView,
  onClose,
}) => {
  const isEn = lang === 'en';
  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState<{ type: 'ok' | 'err'; msg: string } | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const [confirmDeleteKey, setConfirmDeleteKey] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Admin-fetched collections
  const [students, setStudents] = useState<UserProfile[]>([]);
  const [admissions, setAdmissions] = useState<Admission[]>([]);
  const [progressList, setProgressList] = useState<StudentProgress[]>([]);
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [trialBookings, setTrialBookings] = useState<TrialBooking[]>([]);
  const [joinApplications, setJoinApplications] = useState<JoinApplication[]>([]);

  // Search / filters
  const [studentSearch, setStudentSearch] = useState('');
  const [admissionSearch, setAdmissionSearch] = useState('');
  const [admissionFilter, setAdmissionFilter] = useState<'all' | AdmissionStatus>('all');
  const [loadError, setLoadError] = useState('');
  const [inquiryFilter, setInquiryFilter] = useState<'all' | 'open' | 'resolved'>('all');
  const [inquirySearch, setInquirySearch] = useState('');
  const [trialFilter, setTrialFilter] = useState<'all' | TrialStatus>('all');
  const [trialSearch, setTrialSearch] = useState('');
  const [joinFilter, setJoinFilter] = useState<'all' | JoinStatus>('all');
  const [joinSearch, setJoinSearch] = useState('');
  const [trialNoteDraft, setTrialNoteDraft] = useState<Record<string, string>>({});
  const [trialTimeDraft, setTrialTimeDraft] = useState<Record<string, string>>({});
  const [joinNoteDraft, setJoinNoteDraft] = useState<Record<string, string>>({});

  // --- Student Creation Form ---
  const [stName, setStName] = useState('');
  const [stUserId, setStUserId] = useState('');
  const [stPassword, setStPassword] = useState('');
  const [showStPass, setShowStPass] = useState(false);
  const [stCourseId, setStCourseId] = useState(courses[0]?.id || 'course-noorani-qaida');
  const [stBatch, setStBatch] = useState('১-টু-১ ব্যক্তিগত ক্লাস');
  const [stCountry, setStCountry] = useState('United Kingdom');
  const [stPhone, setStPhone] = useState('');
  const [stCreateProgress, setStCreateProgress] = useState(true);
  const [stSubmitting, setStSubmitting] = useState(false);

  // --- Issued Student ID / Credential Modal (kept strictly in memory, never saved in Firestore) ---
  const [issuedCredential, setIssuedCredential] = useState<{
    studentName: string;
    studentId: string;
    tempPassword?: string;
    keepAdmissionPassword?: boolean;
    courseTitle: string;
    phone: string;
    email: string;
    batchName: string;
  } | null>(null);
  const [approvingAdmId, setApprovingAdmId] = useState<string | null>(null);

  // --- Admission Note Input ---
  const [admNoteDraft, setAdmNoteDraft] = useState<Record<string, string>>({});

  // --- Progress Form ---
  const [editingProgId, setEditingProgId] = useState<string | null>(null);
  const [progStudentUid, setProgStudentUid] = useState('');
  const [progStudentName, setProgStudentName] = useState('');
  const [progCourseId, setProgCourseId] = useState(courses[0]?.id || 'course-noorani-qaida');
  const [progSurah, setProgSurah] = useState('সূরা আল-ফাতিহা');
  const [progLesson, setProgLesson] = useState('কায়দা পাঠ ০১');
  const [progCompleted, setProgCompleted] = useState('0');
  const [progTotal, setProgTotal] = useState('24');
  const [progAttendance, setProgAttendance] = useState('0');
  const [progTajweed, setProgTajweed] = useState('80');
  const [progMemo, setProgMemo] = useState('20');
  const [progStatus, setProgStatus] = useState<'active' | 'completed' | 'paused'>('active');
  const [progRemark, setProgRemark] = useState('');

  // --- Site Settings Form ---
  const [siteDraft, setSiteDraft] = useState<SiteSettings>({
    ...DEFAULT_SITE_SETTINGS,
    ...siteSettings,
  });

  useEffect(() => {
    setSiteDraft({ ...DEFAULT_SITE_SETTINGS, ...siteSettings });
  }, [siteSettings]);

  // --- Course Form ---
  const [editingCourse, setEditingCourse] = useState<Course | null>(null);
  const [courseTitleBn, setCourseTitleBn] = useState('');
  const [courseTitleEn, setCourseTitleEn] = useState('');
  const [courseDescBn, setCourseDescBn] = useState('');
  const [courseDescEn, setCourseDescEn] = useState('');
  const [courseCategory, setCourseCategory] = useState<CourseCategory>('noorani');
  const [courseDuration, setCourseDuration] = useState('৩ মাস');
  const [courseSchedule, setCourseSchedule] = useState('আলোচনা সাপেক্ষে');
  const [courseFee, setCourseFee] = useState('আলোচনা সাপেক্ষে');
  const [courseInstructor, setCourseInstructor] = useState('অভিজ্ঞ হাফেজ / আলেম উস্তায');
  const [courseBatchType, setCourseBatchType] = useState<BatchType>('all');
  const [courseFeatured, setCourseFeatured] = useState(true);

  // --- Live Class Form ---
  const [editingClass, setEditingClass] = useState<LiveClass | null>(null);
  const [clsTitleBn, setClsTitleBn] = useState('');
  const [clsTitleEn, setClsTitleEn] = useState('');
  const [clsCourseId, setClsCourseId] = useState(courses[0]?.id || 'course-noorani-qaida');
  const [clsInstructor, setClsInstructor] = useState('অভিজ্ঞ হাফেজ / আলেম উস্তায');
  const [clsDay, setClsDay] = useState<DayOfWeek>('sat');
  const [clsTime, setClsTime] = useState('20:00');
  const [clsDuration, setClsDuration] = useState('45');
  const [clsBatch, setClsBatch] = useState('১-টু-১ ব্যক্তিগত ক্লাস');
  const [clsSurah, setClsSurah] = useState('সূরা আল-ফাতিহা (আয়াত ১–৭)');
  const [clsTopic, setClsTopic] = useState('মাখরাজ ও বিশুদ্ধ তিলাওয়াত অনুশীলন');
  const [clsUrl, setClsUrl] = useState('https://meet.google.com');
  const [clsStatus, setClsStatus] = useState<ClassStatus>('scheduled');

  // Keep selected course IDs valid whenever Firestore courses list changes
  useEffect(() => {
    if (courses.length === 0) return;
    if (!courses.some((c) => c.id === stCourseId)) setStCourseId(courses[0].id);
    if (!courses.some((c) => c.id === progCourseId)) setProgCourseId(courses[0].id);
    if (!courses.some((c) => c.id === clsCourseId)) setClsCourseId(courses[0].id);
  }, [courses, stCourseId, progCourseId, clsCourseId]);

  // --- Notice Form ---
  const [editingNotice, setEditingNotice] = useState<Notice | null>(null);
  const [noticeTitleBn, setNoticeTitleBn] = useState('');
  const [noticeTitleEn, setNoticeTitleEn] = useState('');
  const [noticeContentBn, setNoticeContentBn] = useState('');
  const [noticeContentEn, setNoticeContentEn] = useState('');
  const [noticeCategory, setNoticeCategory] = useState<NoticeCategory>('general');
  const [noticeUrgent, setNoticeUrgent] = useState(true);
  const [noticeDateLabel, setNoticeDateLabel] = useState(
    new Date().toLocaleDateString('bn-BD')
  );

  // --- Teacher Form ---
  const [editingTeacher, setEditingTeacher] = useState<Teacher | null>(null);
  const [tInitialsBn, setTInitialsBn] = useState('');
  const [tInitialsEn, setTInitialsEn] = useState('');
  const [tNameBn, setTNameBn] = useState('');
  const [tNameEn, setTNameEn] = useState('');
  const [tRoleBn, setTRoleBn] = useState('');
  const [tRoleEn, setTRoleEn] = useState('');
  const [tMetaBn, setTMetaBn] = useState('');
  const [tMetaEn, setTMetaEn] = useState('');
  const [tSpecBn, setTSpecBn] = useState('');
  const [tSpecEn, setTSpecEn] = useState('');
  const [tOrder, setTOrder] = useState('1');

  // --- Testimonial Form ---
  const [editingTesti, setEditingTesti] = useState<Testimonial | null>(null);
  const [tmQuoteBn, setTmQuoteBn] = useState('');
  const [tmQuoteEn, setTmQuoteEn] = useState('');
  const [tmAuthorBn, setTmAuthorBn] = useState('');
  const [tmAuthorEn, setTmAuthorEn] = useState('');
  const [tmRoleBn, setTmRoleBn] = useState('');
  const [tmRoleEn, setTmRoleEn] = useState('');
  const [tmOrder, setTmOrder] = useState('1');

  // --- FAQ Form ---
  const [editingFaq, setEditingFaq] = useState<FaqItem | null>(null);
  const [faqQBn, setFaqQBn] = useState('');
  const [faqQEn, setFaqQEn] = useState('');
  const [faqABn, setFaqABn] = useState('');
  const [faqAEn, setFaqAEn] = useState('');
  const [faqOrder, setFaqOrder] = useState('1');

  // --- Fee Package Form ---
  const [editingPkg, setEditingPkg] = useState<FeePackage | null>(null);
  const [pkgTitleBn, setPkgTitleBn] = useState('');
  const [pkgTitleEn, setPkgTitleEn] = useState('');
  const [pkgSubtitleBn, setPkgSubtitleBn] = useState('');
  const [pkgSubtitleEn, setPkgSubtitleEn] = useState('');
  const [pkgClassesBn, setPkgClassesBn] = useState('সপ্তাহে ৩ দিন');
  const [pkgClassesEn, setPkgClassesEn] = useState('3 Days / Week');
  const [pkgDurationBn, setPkgDurationBn] = useState('৩০–৪০ মিনিট');
  const [pkgDurationEn, setPkgDurationEn] = useState('30–40 min');
  const [pkgHadiyaBn, setPkgHadiyaBn] = useState('আলোচনা সাপেক্ষে');
  const [pkgHadiyaEn, setPkgHadiyaEn] = useState('By Discussion');
  const [pkgFeaturesBn, setPkgFeaturesBn] = useState('');
  const [pkgFeaturesEn, setPkgFeaturesEn] = useState('');
  const [pkgRecommended, setPkgRecommended] = useState(false);
  const [pkgOrder, setPkgOrder] = useState('1');

  // --- Article / Resource Form ---
  const [editingArticle, setEditingArticle] = useState<Article | null>(null);
  const [artTitleBn, setArtTitleBn] = useState('');
  const [artTitleEn, setArtTitleEn] = useState('');
  const [artCategory, setArtCategory] = useState<ArticleCategory>('article');
  const [artExcerptBn, setArtExcerptBn] = useState('');
  const [artExcerptEn, setArtExcerptEn] = useState('');
  const [artBodyBn, setArtBodyBn] = useState('');
  const [artBodyEn, setArtBodyEn] = useState('');
  const [artAuthorBn, setArtAuthorBn] = useState('সহজ কুরআন শিক্ষা একাডেমিক প্যানেল');
  const [artAuthorEn, setArtAuthorEn] = useState('Academic Panel');
  const [artReadTimeBn, setArtReadTimeBn] = useState('৪ মিনিট পাঠ');
  const [artReadTimeEn, setArtReadTimeEn] = useState('4 min read');
  const [artDateLabel, setArtDateLabel] = useState(new Date().toLocaleDateString('bn-BD'));
  const [artArabicVerse, setArtArabicVerse] = useState('');
  const [artFeatured, setArtFeatured] = useState(false);
  const [artOrder, setArtOrder] = useState('1');

  // --- Gallery Form ---
  const [editingGallery, setEditingGallery] = useState<GalleryItem | null>(null);
  const [galTitleBn, setGalTitleBn] = useState('');
  const [galTitleEn, setGalTitleEn] = useState('');
  const [galCaptionBn, setGalCaptionBn] = useState('');
  const [galCaptionEn, setGalCaptionEn] = useState('');
  const [galMediaType, setGalMediaType] = useState<GalleryMediaType>('photo');
  const [galCategoryBn, setGalCategoryBn] = useState('একাডেমি');
  const [galCategoryEn, setGalCategoryEn] = useState('Academy');
  const [galImageUrl, setGalImageUrl] = useState('/assets/og-banner.jpg');
  const [galVideoUrl, setGalVideoUrl] = useState('');
  const [galOrder, setGalOrder] = useState('1');

  // --- Policy Form (edit one of the 5 official policies; slug stays locked) ---
  const [editingPolicy, setEditingPolicy] = useState<PolicyDoc | null>(null);
  const [polTitleBn, setPolTitleBn] = useState('');
  const [polTitleEn, setPolTitleEn] = useState('');
  const [polSummaryBn, setPolSummaryBn] = useState('');
  const [polSummaryEn, setPolSummaryEn] = useState('');
  const [polBodyBn, setPolBodyBn] = useState('');
  const [polBodyEn, setPolBodyEn] = useState('');
  const [polUpdatedLabel, setPolUpdatedLabel] = useState('সর্বশেষ হালনাগাদ: ২০২৫');

  const notify = (msg: string, type: 'ok' | 'err' = 'ok') => {
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToast({ type, msg });
    toastTimerRef.current = window.setTimeout(() => setToast(null), 4500);
  };

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const reportAdminError = (err: unknown, context: string, fallbackMsg: string) => {
    console.error(`Admin Firestore error (${context}):`, err);
    notify(fallbackMsg, 'err');
  };

  const normalizeHttpsUrl = (raw: string): string | null => {
    const v = raw.trim();
    if (!v) return '';
    const candidate = /^http:\/\//i.test(v)
      ? `https://${v.slice(7)}`
      : /^https:\/\//i.test(v)
      ? v
      : /^[a-z0-9.-]+\.[a-z]{2,}(\/.*)?$/i.test(v)
      ? `https://${v}`
      : null;
    if (!candidate || candidate.length > 300) return null;
    try {
      const parsed = new URL(candidate);
      return parsed.protocol === 'https:' ? parsed.toString() : null;
    } catch {
      return null;
    }
  };

  const parseOrderValue = (raw: string, fallback = 1): number => {
    const parsed = Number(raw);
    if (raw.trim() === '' || !Number.isFinite(parsed)) return fallback;
    return Math.min(500, Math.max(0, Math.round(parsed)));
  };

  const normalizeSafeMediaUrl = (raw: string): string | null => {
    const v = raw.trim();
    if (!v || v.length > 500) return null;
    if (/^\/[^/]/.test(v)) return v;
    const candidate = /^http:\/\//i.test(v) ? `https://${v.slice(7)}` : v;
    try {
      const parsed = new URL(candidate);
      return parsed.protocol === 'https:' ? parsed.toString() : null;
    } catch {
      return null;
    }
  };

  const splitFeatureLines = (raw: string): string[] =>
    raw
      .split('\n')
      .map((line) => line.trim().slice(0, 200))
      .filter(Boolean)
      .slice(0, 12);

  const copyText = (text: string, key: string) => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    setCopiedId(key);
    window.setTimeout(() => setCopiedId(null), 1800);
  };

  const loadAdminData = async () => {
    setLoading(true);
    setLoadError('');
    try {
      const [usersSnap, admSnap, progSnap, inqSnap, trialSnap, joinSnap] = await Promise.all([
        getDocs(query(collection(db, 'users'), limit(100))),
        getDocs(query(collection(db, 'admissions'), limit(100))),
        getDocs(query(collection(db, 'progress'), limit(100))),
        getDocs(query(collection(db, 'inquiries'), limit(100))),
        getDocs(query(collection(db, 'trialBookings'), limit(100))),
        getDocs(query(collection(db, 'joinApplications'), limit(100))),
      ]);

      setStudents(
        usersSnap.docs
          .map((d) => ({ uid: d.id, ...(d.data() as Omit<UserProfile, 'uid'>) }))
          .filter((u) => u.role === 'student')
      );
      setAdmissions(
        admSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<Admission, 'id'>) }))
      );
      setProgressList(
        progSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<StudentProgress, 'id'>) }))
      );
      setInquiries(
        inqSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<Inquiry, 'id'>) }))
      );
      setTrialBookings(
        trialSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<TrialBooking, 'id'>) }))
      );
      setJoinApplications(
        joinSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<JoinApplication, 'id'>) }))
      );
    } catch (err) {
      console.error('Admin data fetch error:', err);
      const errMsg = isEn
        ? 'Could not load some admin records. Please verify your Admin session and retry.'
        : 'কিছু অ্যাডমিন ডাটা লোড হয়নি। অনুগ্রহ করে আপনার অ্যাডমিন ইমেইল ভেরিফাই করা আছে কি না যাচাই করে পুনরায় চেষ্টা করুন।';
      setLoadError(errMsg);
      notify(errMsg, 'err');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadAdminData();
  }, [user.uid]);

  // Preserves existing docs' immutable createdAt while creating any missing starter siblings atomically
  const persistStarterSafeBatch = async <T extends { id: string; isStarter?: boolean }>(
    colName: string,
    items: T[],
    targetId: string,
    targetPayload: Record<string, unknown>,
    mapSibling: (item: T) => Record<string, unknown>
  ) => {
    const existingSnap = await getDocs(query(collection(db, colName), limit(100)));
    const existingIds = new Set(existingSnap.docs.map((d) => d.id));
    const batch = writeBatch(db);

    items.forEach((item) => {
      if (item.id === targetId) {
        const ref = doc(db, colName, item.id);
        if (existingIds.has(item.id)) {
          batch.update(ref, targetPayload);
        } else {
          batch.set(ref, { ...targetPayload, createdAt: serverTimestamp() });
        }
      } else if (item.isStarter && !existingIds.has(item.id)) {
        const ref = doc(db, colName, item.id);
        batch.set(ref, {
          ...mapSibling(item),
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
    });

    await batch.commit();
  };

  // Safe one-click starter seed: creates only missing starter documents without overwriting existing edits or immutable createdAt
  const handleSeedAllData = async () => {
    setLoading(true);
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
        getDocs(query(collection(db, 'courses'), limit(100))),
        getDocs(query(collection(db, 'liveClasses'), limit(100))),
        getDocs(query(collection(db, 'notices'), limit(100))),
        getDocs(query(collection(db, 'teachers'), limit(100))),
        getDocs(query(collection(db, 'testimonials'), limit(100))),
        getDocs(query(collection(db, 'faqs'), limit(100))),
        getDocs(query(collection(db, 'packages'), limit(100))),
        getDocs(query(collection(db, 'articles'), limit(100))),
        getDocs(query(collection(db, 'gallery'), limit(100))),
        getDocs(query(collection(db, 'policies'), limit(100))),
      ]);

      const toIdSet = (snap: { docs: { id: string }[] }) => new Set(snap.docs.map((d) => d.id));
      const existingCourses = toIdSet(coursesSnap);
      const existingClasses = toIdSet(classesSnap);
      const existingNotices = toIdSet(noticesSnap);
      const existingTeachers = toIdSet(teachersSnap);
      const existingTestis = toIdSet(testiSnap);
      const existingFaqs = toIdSet(faqsSnap);
      const existingPackages = toIdSet(packagesSnap);
      const existingArticles = toIdSet(articlesSnap);
      const existingGallery = toIdSet(gallerySnap);
      const existingPolicies = toIdSet(policiesSnap);

      const batch = writeBatch(db);
      let addedCount = 0;

      STARTER_COURSES.forEach((c) => {
        if (existingCourses.has(c.id)) return;
        addedCount += 1;
        batch.set(doc(db, 'courses', c.id), {
          titleBn: c.titleBn,
          titleEn: c.titleEn,
          titleAr: c.titleAr || '',
          descriptionBn: c.descriptionBn,
          descriptionEn: c.descriptionEn || '',
          descriptionAr: c.descriptionAr || '',
          category: c.category,
          level: c.level,
          duration: c.duration,
          schedule: c.schedule,
          monthlyFee: c.monthlyFee,
          instructor: c.instructor,
          batchType: c.batchType,
          seatsLeft: c.seatsLeft,
          featured: c.featured,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      });

      STARTER_LIVE_CLASSES.forEach((cls) => {
        if (existingClasses.has(cls.id)) return;
        addedCount += 1;
        batch.set(doc(db, 'liveClasses', cls.id), {
          titleBn: cls.titleBn,
          titleEn: cls.titleEn,
          courseId: cls.courseId,
          courseTitle: cls.courseTitle,
          instructor: cls.instructor,
          dayOfWeek: cls.dayOfWeek,
          timeBst: cls.timeBst,
          durationMinutes: cls.durationMinutes,
          batchName: cls.batchName,
          meetingUrl: cls.meetingUrl,
          currentTopic: cls.currentTopic,
          surahRef: cls.surahRef,
          status: cls.status,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      });

      STARTER_NOTICES.forEach((n) => {
        if (existingNotices.has(n.id)) return;
        addedCount += 1;
        batch.set(doc(db, 'notices', n.id), {
          titleBn: n.titleBn,
          titleEn: n.titleEn,
          titleAr: n.titleAr || '',
          contentBn: n.contentBn,
          contentEn: n.contentEn || '',
          category: n.category,
          isUrgent: n.isUrgent,
          dateLabel: n.dateLabel,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      });

      STARTER_TEACHERS.forEach((t) => {
        if (existingTeachers.has(t.id)) return;
        addedCount += 1;
        batch.set(doc(db, 'teachers', t.id), {
          initialsBn: t.initialsBn,
          initialsEn: t.initialsEn,
          nameBn: t.nameBn,
          nameEn: t.nameEn,
          roleBn: t.roleBn,
          roleEn: t.roleEn,
          metaBn: t.metaBn || '',
          metaEn: t.metaEn || '',
          specialtyBn: t.specialtyBn || '',
          specialtyEn: t.specialtyEn || '',
          order: t.order,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      });

      STARTER_TESTIMONIALS.forEach((tm) => {
        if (existingTestis.has(tm.id)) return;
        addedCount += 1;
        batch.set(doc(db, 'testimonials', tm.id), {
          quoteBn: tm.quoteBn,
          quoteEn: tm.quoteEn,
          authorBn: tm.authorBn,
          authorEn: tm.authorEn,
          roleBn: tm.roleBn,
          roleEn: tm.roleEn,
          order: tm.order,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      });

      STARTER_FAQS.forEach((fq) => {
        if (existingFaqs.has(fq.id)) return;
        addedCount += 1;
        batch.set(doc(db, 'faqs', fq.id), {
          questionBn: fq.questionBn,
          questionEn: fq.questionEn,
          answerBn: fq.answerBn,
          answerEn: fq.answerEn,
          order: fq.order,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      });

      STARTER_PACKAGES.forEach((pkg) => {
        if (existingPackages.has(pkg.id)) return;
        addedCount += 1;
        batch.set(doc(db, 'packages', pkg.id), {
          titleBn: pkg.titleBn,
          titleEn: pkg.titleEn,
          subtitleBn: pkg.subtitleBn || '',
          subtitleEn: pkg.subtitleEn || '',
          classesPerWeekBn: pkg.classesPerWeekBn,
          classesPerWeekEn: pkg.classesPerWeekEn,
          durationBn: pkg.durationBn,
          durationEn: pkg.durationEn,
          hadiyaLabelBn: pkg.hadiyaLabelBn,
          hadiyaLabelEn: pkg.hadiyaLabelEn,
          featuresBn: pkg.featuresBn,
          featuresEn: pkg.featuresEn,
          recommended: Boolean(pkg.recommended),
          order: pkg.order,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      });

      STARTER_ARTICLES.forEach((art) => {
        if (existingArticles.has(art.id)) return;
        addedCount += 1;
        batch.set(doc(db, 'articles', art.id), {
          titleBn: art.titleBn,
          titleEn: art.titleEn,
          category: art.category,
          excerptBn: art.excerptBn,
          excerptEn: art.excerptEn,
          bodyBn: art.bodyBn,
          bodyEn: art.bodyEn,
          authorBn: art.authorBn || '',
          authorEn: art.authorEn || '',
          readTimeBn: art.readTimeBn || '',
          readTimeEn: art.readTimeEn || '',
          dateLabel: art.dateLabel,
          arabicVerse: art.arabicVerse || '',
          featured: Boolean(art.featured),
          order: art.order,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      });

      STARTER_GALLERY.forEach((item) => {
        if (existingGallery.has(item.id)) return;
        addedCount += 1;
        batch.set(doc(db, 'gallery', item.id), {
          titleBn: item.titleBn,
          titleEn: item.titleEn,
          captionBn: item.captionBn || '',
          captionEn: item.captionEn || '',
          mediaType: item.mediaType,
          categoryBn: item.categoryBn || '',
          categoryEn: item.categoryEn || '',
          imageUrl: item.imageUrl,
          videoUrl: item.videoUrl || '',
          order: item.order,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      });

      STARTER_POLICIES.forEach((pol) => {
        if (existingPolicies.has(pol.id)) return;
        addedCount += 1;
        batch.set(doc(db, 'policies', pol.id), {
          slug: pol.slug,
          titleBn: pol.titleBn,
          titleEn: pol.titleEn,
          summaryBn: pol.summaryBn || '',
          summaryEn: pol.summaryEn || '',
          bodyBn: pol.bodyBn,
          bodyEn: pol.bodyEn,
          updatedLabel: pol.updatedLabel,
          order: pol.order,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      });

      if (!settingsSnap.exists()) {
        addedCount += 1;
        batch.set(doc(db, 'siteSettings', 'main'), {
          ...DEFAULT_SITE_SETTINGS,
          updatedAt: serverTimestamp(),
        });
      }

      batch.set(doc(db, 'meta', 'init'), {
        seeded: true,
        seededBy: user.uid,
        updatedAt: serverTimestamp(),
      });

      await batch.commit();
      await onRefreshPublicData();
      notify(
        addedCount > 0
          ? `${addedCount}টি নতুন প্রাথমিক ডাটা সফলভাবে যুক্ত হয়েছে (বিদ্যমান এডিট অক্ষুণ্ণ রাখা হয়েছে)!`
          : 'সকল প্রাথমিক ডাটা ইতিমধ্যেই ডাটাবেজে সংরক্ষিত আছে—আপনার কোনো এডিট পরিবর্তন করা হয়নি।'
      );
    } catch (err) {
      reportAdminError(err, 'batch-seed-all', 'প্রাথমিক ডাটা লোড করতে সমস্যা হয়েছে। অনুগ্রহ করে অ্যাডমিন সেশন যাচাই করুন।');
    } finally {
      setLoading(false);
    }
  };

  // --- CREATE STUDENT USER ID + PASSWORD (secondary Firebase app keeps Admin logged in!) ---
  const handleCreateStudent = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!stName.trim() || !stUserId.trim() || !stPassword.trim()) return;
    setStSubmitting(true);
    try {
      const { uid, email, normalizedId } = await createStudentAuthAccount(
        stUserId,
        stPassword,
        stName
      );
      const chosenCourse = courses.find((c) => c.id === stCourseId) || courses[0];

      await setDoc(doc(db, 'users', uid), {
        uid,
        displayName: stName.trim().slice(0, FIELD_LIMITS.displayName),
        email,
        photoURL: '',
        role: 'student',
        studentId: normalizedId,
        courseId: chosenCourse?.id || 'course-noorani-qaida',
        courseTitle: (chosenCourse?.titleBn || 'কুরআন শিক্ষা').slice(0, FIELD_LIMITS.title),
        batchName: stBatch.trim().slice(0, 120),
        accountStatus: 'active',
        country: stCountry.trim().slice(0, FIELD_LIMITS.country),
        phone: stPhone.trim().slice(0, FIELD_LIMITS.phone),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });

      if (stCreateProgress) {
        await addDoc(collection(db, 'progress'), {
          studentUid: uid,
          studentName: stName.trim().slice(0, FIELD_LIMITS.displayName),
          courseId: chosenCourse?.id || 'course-noorani-qaida',
          courseTitle: (chosenCourse?.titleBn || 'কুরআন শিক্ষা').slice(0, FIELD_LIMITS.title),
          currentLesson: 'প্রথম পাঠ (পরিচিতি)',
          currentSurah: 'সূরা আল-ফাতিহা',
          completedLessons: 0,
          totalLessons: 24,
          attendanceCount: 0,
          tajweedScore: 0,
          memorizationPercent: 0,
          dailyPracticeCount: 0,
          teacherRemark: 'স্বাগতম! আপনার কুরআন শিক্ষার যাত্রা শুরু হয়েছে।',
          status: 'active',
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }

      const createdInfo = {
        studentName: stName.trim(),
        studentId: normalizedId,
        tempPassword: stPassword,
        courseTitle: chosenCourse?.titleBn || 'কুরআন শিক্ষা',
        phone: stPhone.trim(),
        email: '',
        batchName: stBatch.trim() || '১-টু-১ ব্যক্তিগত ক্লাস',
      };
      notify(`শিক্ষার্থী অ্যাকাউন্ট তৈরি হয়েছে! User ID: ${normalizedId}`);
      setIssuedCredential(createdInfo);
      setStName('');
      setStUserId('');
      setStPassword('');
      setStPhone('');
      await loadAdminData();
    } catch (err) {
      const code =
        typeof err === 'object' && err !== null && 'code' in err
          ? String((err as { code?: unknown }).code || '')
          : '';
      if (code === 'auth/email-already-in-use') {
        notify('এই ইউজার আইডি ইতিমধ্যে ব্যবহৃত হয়েছে। ভিন্ন ইউজার আইডি দিন।', 'err');
      } else if (code === 'auth/operation-not-allowed') {
        notify(
          'Firebase Console-এ Email/Password চালু করা নেই। Authentication → Sign-in method থেকে এটি চালু করুন।',
          'err'
        );
      } else if (code === 'auth/weak-password') {
        notify('পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে।', 'err');
      } else {
        notify(err instanceof Error ? err.message : 'অ্যাকাউন্ট তৈরি করতে সমস্যা হয়েছে।', 'err');
      }
    } finally {
      setStSubmitting(false);
    }
  };

  const handleToggleStudentStatus = async (student: UserProfile) => {
    const nextStatus = student.accountStatus === 'suspended' ? 'active' : 'suspended';
    try {
      await updateDoc(doc(db, 'users', student.uid), {
        accountStatus: nextStatus,
        updatedAt: serverTimestamp(),
      });
      await loadAdminData();
      notify(
        nextStatus === 'active'
          ? 'শিক্ষার্থীর অ্যাকাউন্ট পুনরায় সক্রিয় করা হয়েছে।'
          : 'শিক্ষার্থীর অ্যাকাউন্ট স্থগিত করা হয়েছে।'
      );
    } catch (err) {
      reportAdminError(err, `users/${student.uid}`, 'শিক্ষার্থীর অবস্থা পরিবর্তন করা যায়নি।');
    }
  };

  const handleDeleteStudentRecord = async (uid: string) => {
    try {
      await deleteDoc(doc(db, 'users', uid));
      setConfirmDeleteKey(null);
      await loadAdminData();
      notify('শিক্ষার্থীর প্রোফাইল রেকর্ড মুছে ফেলা হয়েছে।');
    } catch (err) {
      reportAdminError(err, `users/${uid}`, 'শিক্ষার্থীর রেকর্ড মুছে ফেলা যায়নি।');
    }
  };

  // --- ADMISSIONS ---
  const handleAdmissionDecision = async (adm: Admission, status: AdmissionStatus) => {
    const note =
      admNoteDraft[adm.id]?.trim() ||
      (status === 'approved'
        ? 'অভিনন্দন! আপনার ভর্তি অনুমোদিত হয়েছে।'
        : 'পরবর্তী ব্যাচে যোগাযোগ করা হবে।');
    try {
      await updateDoc(doc(db, 'admissions', adm.id), {
        status,
        adminNote: note.slice(0, 400),
        updatedAt: serverTimestamp(),
      });
      await loadAdminData();
      notify(status === 'approved' ? 'ভর্তি আবেদন অনুমোদিত হয়েছে।' : 'ভর্তি আবেদন বাতিল করা হয়েছে।');
    } catch (err) {
      reportAdminError(err, `admissions/${adm.id}`, 'ভর্তি আবেদনের অবস্থা আপডেট করা যায়নি।');
    }
  };

  /**
   * Approves an admission and assigns a sequential Student Serial / User ID (ELQBD-1001, ELQBD-1002, ...)
   * directly on the student's existing account profile while preserving the exact password the student
   * chose during Online Admission (no auto-generated password or duplicate Auth user is created).
   */
  const handleApproveAndProvision = async (adm: Admission) => {
    setApprovingAdmId(adm.id);
    const chosenCourse = courses.find((c) => c.id === adm.courseId);
    const courseId = chosenCourse?.id || adm.courseId || 'course-noorani-qaida';
    const courseTitle = chosenCourse?.titleBn || adm.courseTitle || 'কুরআন শিক্ষা';
    const batchLabel =
      adm.genderBatch === 'female'
        ? '১-টু-১ বোনদের ব্যাচ'
        : adm.genderBatch === 'kids'
        ? '১-টু-১ শিশু-কিশোর ব্যাচ'
        : '১-টু-১ ভাইদের ব্যাচ';

    try {
      const userRef = doc(db, 'users', adm.applicantUid);
      const [userSnap, allUsersSnap] = await Promise.all([
        getDoc(userRef),
        getDocs(query(collection(db, 'users'), limit(500))),
      ]);

      const existingIds = allUsersSnap.docs
        .map((d) => String((d.data() as Partial<UserProfile>).studentId || ''))
        .filter(Boolean);

      const existingProfile = userSnap.exists()
        ? (userSnap.data() as Partial<UserProfile>)
        : null;

      const assignedId = existingProfile?.studentId?.trim()
        ? existingProfile.studentId.trim().toUpperCase()
        : generateStudentId(existingIds);

      if (existingProfile) {
        await updateDoc(userRef, {
          studentId: assignedId,
          courseId,
          courseTitle: courseTitle.slice(0, FIELD_LIMITS.title),
          batchName: batchLabel.slice(0, 120),
          accountStatus: 'active',
          updatedAt: serverTimestamp(),
        });
      } else {
        await setDoc(userRef, {
          uid: adm.applicantUid,
          displayName: adm.studentName.trim().slice(0, FIELD_LIMITS.displayName),
          email: (adm.email || '').trim().toLowerCase().slice(0, FIELD_LIMITS.email),
          photoURL: '',
          role: 'student',
          studentId: assignedId,
          courseId,
          courseTitle: courseTitle.slice(0, FIELD_LIMITS.title),
          batchName: batchLabel.slice(0, 120),
          accountStatus: 'active',
          country: (adm.country || 'Bangladesh').slice(0, FIELD_LIMITS.country),
          phone: (adm.phone || '').slice(0, FIELD_LIMITS.phone),
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }

      const hasProgress = progressList.some(
        (p) => p.studentUid === adm.applicantUid && p.courseId === courseId
      );
      if (!hasProgress) {
        await addDoc(collection(db, 'progress'), {
          studentUid: adm.applicantUid,
          studentName: adm.studentName.trim().slice(0, FIELD_LIMITS.displayName),
          courseId,
          courseTitle: courseTitle.slice(0, FIELD_LIMITS.title),
          currentLesson: 'প্রথম পাঠ (পরিচিতি)',
          currentSurah: 'সূরা আল-ফাতিহা',
          completedLessons: 0,
          totalLessons: 24,
          attendanceCount: 0,
          tajweedScore: 0,
          memorizationPercent: 0,
          dailyPracticeCount: 0,
          teacherRemark: 'স্বাগতম! আপনার ভর্তি অনুমোদিত হয়েছে।',
          status: 'active',
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }

      const customNote = admNoteDraft[adm.id]?.trim();
      const safeAdminNote = customNote
        ? `${customNote} (শিক্ষার্থী আইডি: ${assignedId})`
        : `অভিনন্দন! আপনার ভর্তি অনুমোদিত হয়েছে। আপনার শিক্ষার্থী আইডি: ${assignedId}। অনলাইন ভর্তির সময় ব্যবহৃত ইমেইল ও পাসওয়ার্ড দিয়ে ড্যাশবোর্ডে লগইন করুন।`;

      await updateDoc(doc(db, 'admissions', adm.id), {
        status: 'approved',
        adminNote: safeAdminNote.slice(0, 400),
        updatedAt: serverTimestamp(),
      });

      setIssuedCredential({
        studentName: adm.studentName,
        studentId: assignedId,
        keepAdmissionPassword: true,
        courseTitle,
        phone: adm.phone || '',
        email: existingProfile?.email || adm.email || '',
        batchName: batchLabel,
      });

      await loadAdminData();
      notify(`অনুমোদিত! শিক্ষার্থী আইডি তৈরি হয়েছে: ${assignedId}`);
    } catch (err) {
      reportAdminError(err, `admissions/${adm.id}`, 'অনুমোদন ও শিক্ষার্থী আইডি তৈরি করতে সমস্যা হয়েছে।');
    } finally {
      setApprovingAdmId(null);
    }
  };

  const handleDeleteAdmission = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'admissions', id));
      setConfirmDeleteKey(null);
      await loadAdminData();
      notify('ভর্তি আবেদন মুছে ফেলা হয়েছে।');
    } catch (err) {
      reportAdminError(err, `admissions/${id}`, 'ভর্তি আবেদন মুছে ফেলা যায়নি।');
    }
  };

  // --- PROGRESS ---
  const resetProgressForm = () => {
    setEditingProgId(null);
    setProgSurah('সূরা আল-ফাতিহা');
    setProgLesson('কায়দা পাঠ ০১');
    setProgCompleted('0');
    setProgTotal('24');
    setProgAttendance('0');
    setProgTajweed('80');
    setProgMemo('20');
    setProgStatus('active');
    setProgRemark('');
  };

  const handleSaveProgress = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!progStudentUid.trim() || !progStudentName.trim()) {
      notify('অনুগ্রহ করে একজন শিক্ষার্থী নির্বাচন করুন।', 'err');
      return;
    }
    const matchedCourse = courses.find((c) => c.id === progCourseId);
    const payload = {
      studentUid: progStudentUid.trim().slice(0, 128),
      studentName: progStudentName.trim().slice(0, FIELD_LIMITS.displayName),
      courseId: matchedCourse?.id || 'course-noorani-qaida',
      courseTitle: (matchedCourse?.titleBn || 'কুরআন শিক্ষা').slice(0, FIELD_LIMITS.title),
      currentLesson: progLesson.trim().slice(0, 160),
      currentSurah: progSurah.trim().slice(0, 120),
      completedLessons: Math.min(500, Math.max(0, Number(progCompleted) || 0)),
      totalLessons: Math.min(500, Math.max(1, Number(progTotal) || 1)),
      attendanceCount: Math.min(1000, Math.max(0, Number(progAttendance) || 0)),
      tajweedScore: Math.min(100, Math.max(0, Number(progTajweed) || 0)),
      memorizationPercent: Math.min(100, Math.max(0, Number(progMemo) || 0)),
      teacherRemark: progRemark.trim().slice(0, FIELD_LIMITS.notes),
      status: progStatus,
      updatedAt: serverTimestamp(),
    };
    try {
      if (editingProgId) {
        await updateDoc(doc(db, 'progress', editingProgId), payload);
        notify('প্রোগ্রেস রেকর্ড হালনাগাদ হয়েছে।');
      } else {
        await addDoc(collection(db, 'progress'), {
          ...payload,
          dailyPracticeCount: 0,
          createdAt: serverTimestamp(),
        });
        notify('নতুন প্রোগ্রেস রেকর্ড সংরক্ষিত হয়েছে।');
      }
      resetProgressForm();
      await loadAdminData();
    } catch (err) {
      reportAdminError(err, 'progress', 'প্রোগ্রেস রেকর্ড সংরক্ষণ করা যায়নি। তথ্য যাচাই করে আবার চেষ্টা করুন।');
    }
  };

  const handleDeleteProgress = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'progress', id));
      setConfirmDeleteKey(null);
      await loadAdminData();
      notify('প্রোগ্রেস রেকর্ড মুছে ফেলা হয়েছে।');
    } catch (err) {
      reportAdminError(err, `progress/${id}`, 'প্রোগ্রেস রেকর্ড মুছে ফেলা যায়নি।');
    }
  };

  // --- SITE SETTINGS ---
  const handleSaveSiteSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    const fbNormalized = normalizeHttpsUrl(siteDraft.facebookUrl || '');
    if (fbNormalized === null) {
      notify('সঠিক Facebook পেজ লিংক দিন (যেমন: https://www.facebook.com/Easylearnquranbd)।', 'err');
      return;
    }
    const igNormalized = normalizeHttpsUrl(siteDraft.instagramUrl || '');
    if (igNormalized === null) {
      notify('সঠিক Instagram লিংক দিন (যেমন: https://www.instagram.com/easylearnquranbd)।', 'err');
      return;
    }
    const emailNormalized = (siteDraft.officialEmail || '').trim();
    if (emailNormalized && (!EMAIL_REGEX.test(emailNormalized) || /[?#&\r\n]/.test(emailNormalized))) {
      notify('সঠিক অফিশিয়াল ইমেইল ঠিকানা লিখুন।', 'err');
      return;
    }
    setLoading(true);
    try {
      await setDoc(doc(db, 'siteSettings', 'main'), {
        establishedBn: (siteDraft.establishedBn || '').slice(0, 60),
        establishedEn: (siteDraft.establishedEn || '').slice(0, 60),
        helplinePhone: (siteDraft.helplinePhone || '').slice(0, 40),
        whatsappNumber: (siteDraft.whatsappNumber || '').replace(/[^0-9]/g, '').slice(0, 30),
        officialEmail: emailNormalized.slice(0, 160),
        facebookUrl: fbNormalized,
        instagramUrl: igNormalized,
        supportHoursBn: (siteDraft.supportHoursBn || '').slice(0, 120),
        supportHoursEn: (siteDraft.supportHoursEn || '').slice(0, 120),
        operationsBn: (siteDraft.operationsBn || '').slice(0, 200),
        operationsEn: (siteDraft.operationsEn || '').slice(0, 200),
        heroBadgeBn: (siteDraft.heroBadgeBn || '').slice(0, 140),
        heroBadgeEn: (siteDraft.heroBadgeEn || '').slice(0, 140),
        heroTitle1Bn: (siteDraft.heroTitle1Bn || '').slice(0, 120),
        heroTitle2Bn: (siteDraft.heroTitle2Bn || '').slice(0, 120),
        heroTitle1En: (siteDraft.heroTitle1En || '').slice(0, 120),
        heroTitle2En: (siteDraft.heroTitle2En || '').slice(0, 120),
        heroSubtitleBn: (siteDraft.heroSubtitleBn || '').slice(0, 400),
        heroSubtitleEn: (siteDraft.heroSubtitleEn || '').slice(0, 400),
        stat1Value: (siteDraft.stat1Value || '').slice(0, 40),
        stat1LabelBn: (siteDraft.stat1LabelBn || '').slice(0, 60),
        stat1LabelEn: (siteDraft.stat1LabelEn || '').slice(0, 60),
        stat2Value: (siteDraft.stat2Value || '').slice(0, 40),
        stat2LabelBn: (siteDraft.stat2LabelBn || '').slice(0, 60),
        stat2LabelEn: (siteDraft.stat2LabelEn || '').slice(0, 60),
        stat3Value: (siteDraft.stat3Value || '').slice(0, 40),
        stat3LabelBn: (siteDraft.stat3LabelBn || '').slice(0, 60),
        stat3LabelEn: (siteDraft.stat3LabelEn || '').slice(0, 60),
        stat4Value: (siteDraft.stat4Value || '').slice(0, 40),
        stat4LabelBn: (siteDraft.stat4LabelBn || '').slice(0, 60),
        stat4LabelEn: (siteDraft.stat4LabelEn || '').slice(0, 60),
        aboutKickerBn: (siteDraft.aboutKickerBn || '').slice(0, 100),
        aboutKickerEn: (siteDraft.aboutKickerEn || '').slice(0, 100),
        aboutTitleBn: (siteDraft.aboutTitleBn || '').slice(0, 240),
        aboutTitleEn: (siteDraft.aboutTitleEn || '').slice(0, 240),
        aboutBodyBn: (siteDraft.aboutBodyBn || '').slice(0, 1200),
        aboutBodyEn: (siteDraft.aboutBodyEn || '').slice(0, 1200),
        footerNoteBn: (siteDraft.footerNoteBn || '').slice(0, 400),
        footerNoteEn: (siteDraft.footerNoteEn || '').slice(0, 400),
        copyrightBn: (siteDraft.copyrightBn || '').slice(0, 200),
        copyrightEn: (siteDraft.copyrightEn || '').slice(0, 200),
        founderNameBn: (siteDraft.founderNameBn || '').trim().slice(0, 120),
        founderNameEn: (siteDraft.founderNameEn || '').trim().slice(0, 120),
        founderTitleBn: (siteDraft.founderTitleBn || '').trim().slice(0, 160),
        founderTitleEn: (siteDraft.founderTitleEn || '').trim().slice(0, 160),
        founderInitialsBn: (siteDraft.founderInitialsBn || '').trim().slice(0, 12),
        founderInitialsEn: (siteDraft.founderInitialsEn || '').trim().slice(0, 12),
        updatedAt: serverTimestamp(),
      });
      await onRefreshPublicData();
      notify('সাইটের সকল সেটিংস ও হোমপেজ তথ্য সফলভাবে সংরক্ষিত হয়েছে!');
    } catch (err) {
      reportAdminError(err, 'siteSettings/main', 'সেটিংস সংরক্ষণ করতে সমস্যা হয়েছে।');
    } finally {
      setLoading(false);
    }
  };

  // --- COURSES ---
  const resetCourseForm = () => {
    setEditingCourse(null);
    setCourseTitleBn('');
    setCourseTitleEn('');
    setCourseDescBn('');
    setCourseDescEn('');
    setCourseCategory('noorani');
    setCourseDuration('৩ মাস');
    setCourseSchedule('আলোচনা সাপেক্ষে');
    setCourseFee('আলোচনা সাপেক্ষে');
    setCourseInstructor('অভিজ্ঞ হাফেজ / আলেম উস্তায');
    setCourseBatchType('all');
    setCourseFeatured(true);
  };

  const startEditCourse = (c: Course) => {
    setEditingCourse(c);
    setCourseTitleBn(c.titleBn);
    setCourseTitleEn(c.titleEn);
    setCourseDescBn(c.descriptionBn);
    setCourseDescEn(c.descriptionEn || '');
    setCourseCategory(c.category);
    setCourseDuration(c.duration);
    setCourseSchedule(c.schedule);
    setCourseFee(c.monthlyFee);
    setCourseInstructor(c.instructor);
    setCourseBatchType(c.batchType);
    setCourseFeatured(c.featured);
  };

  const handleSaveCourse = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!courseTitleBn.trim() || !courseDescBn.trim()) return;
    const payload = {
      titleBn: courseTitleBn.trim().slice(0, FIELD_LIMITS.title),
      titleEn: (courseTitleEn.trim() || courseTitleBn.trim()).slice(0, FIELD_LIMITS.title),
      descriptionBn: courseDescBn.trim().slice(0, FIELD_LIMITS.description),
      descriptionEn: (courseDescEn.trim() || courseDescBn.trim()).slice(0, FIELD_LIMITS.description),
      category: courseCategory,
      level: editingCourse?.level || 'beginner',
      duration: courseDuration.trim().slice(0, 80) || '৩ মাস',
      schedule: courseSchedule.trim().slice(0, 120) || 'আলোচনা সাপেক্ষে',
      monthlyFee: courseFee.trim().slice(0, 60) || 'আলোচনা সাপেক্ষে',
      instructor: courseInstructor.trim().slice(0, 120) || 'অভিজ্ঞ উস্তায',
      batchType: courseBatchType,
      seatsLeft: editingCourse?.seatsLeft ?? 10,
      featured: courseFeatured,
      updatedAt: serverTimestamp(),
    };
    try {
      if (editingCourse) {
        const ref = doc(db, 'courses', editingCourse.id);
        if (editingCourse.isStarter) {
          await persistStarterSafeBatch('courses', courses, editingCourse.id, payload, (item) => ({
            titleBn: item.titleBn,
            titleEn: item.titleEn,
            titleAr: item.titleAr || '',
            descriptionBn: item.descriptionBn,
            descriptionEn: item.descriptionEn || '',
            descriptionAr: item.descriptionAr || '',
            category: item.category,
            level: item.level,
            duration: item.duration,
            schedule: item.schedule,
            monthlyFee: item.monthlyFee,
            instructor: item.instructor,
            batchType: item.batchType,
            seatsLeft: item.seatsLeft,
            featured: item.featured,
          }));
        } else {
          await updateDoc(ref, payload);
        }
        notify('কোর্স সফলভাবে হালনাগাদ হয়েছে।');
      } else {
        await addDoc(collection(db, 'courses'), { ...payload, createdAt: serverTimestamp() });
        notify('নতুন কোর্স সফলভাবে যোগ হয়েছে।');
      }
      resetCourseForm();
      await onRefreshPublicData();
    } catch (err) {
      reportAdminError(err, 'courses', 'কোর্স সংরক্ষণ করতে সমস্যা হয়েছে।');
    }
  };

  const handleDeleteCourse = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'courses', id));
      setConfirmDeleteKey(null);
      await onRefreshPublicData();
      notify('কোর্স মুছে ফেলা হয়েছে।');
    } catch (err) {
      reportAdminError(err, `courses/${id}`, 'কোর্স মুছে ফেলা যায়নি।');
    }
  };

  // --- LIVE CLASSES ---
  const resetClassForm = () => {
    setEditingClass(null);
    setClsTitleBn('');
    setClsTitleEn('');
    setClsCourseId(courses[0]?.id || 'course-noorani-qaida');
    setClsInstructor('অভিজ্ঞ হাফেজ / আলেম উস্তায');
    setClsDay('sat');
    setClsTime('20:00');
    setClsDuration('45');
    setClsBatch('১-টু-১ ব্যক্তিগত ক্লাস');
    setClsSurah('সূরা আল-ফাতিহা (আয়াত ১–৭)');
    setClsTopic('মাখরাজ ও বিশুদ্ধ তিলাওয়াত অনুশীলন');
    setClsUrl('https://meet.google.com');
    setClsStatus('scheduled');
  };

  const startEditClass = (cls: LiveClass) => {
    setEditingClass(cls);
    setClsTitleBn(cls.titleBn);
    setClsTitleEn(cls.titleEn);
    setClsCourseId(cls.courseId);
    setClsInstructor(cls.instructor);
    setClsDay(cls.dayOfWeek);
    setClsTime(cls.timeBst);
    setClsDuration(String(cls.durationMinutes));
    setClsBatch(cls.batchName);
    setClsSurah(cls.surahRef);
    setClsTopic(cls.currentTopic);
    setClsUrl(cls.meetingUrl);
    setClsStatus(cls.status);
  };

  const handleSaveClass = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!clsTitleBn.trim()) return;
    const normalizedMeetingUrl = normalizeHttpsUrl(clsUrl);
    if (normalizedMeetingUrl === null) {
      notify('সঠিক মিটিং লিংক দিন (যেমন: https://meet.google.com/...)।', 'err');
      return;
    }
    const matchedCourse = courses.find((c) => c.id === clsCourseId);
    const payload = {
      titleBn: clsTitleBn.trim().slice(0, FIELD_LIMITS.title),
      titleEn: (clsTitleEn.trim() || clsTitleBn.trim()).slice(0, FIELD_LIMITS.title),
      courseId: matchedCourse?.id || 'course-noorani-qaida',
      courseTitle: (matchedCourse?.titleBn || 'কুরআন শিক্ষা').slice(0, FIELD_LIMITS.title),
      instructor: clsInstructor.trim().slice(0, 120) || 'অভিজ্ঞ উস্তায',
      dayOfWeek: clsDay,
      timeBst: clsTime.trim().slice(0, 20) || '20:00',
      durationMinutes: Math.min(240, Math.max(15, Number(clsDuration) || 45)),
      batchName: clsBatch.trim().slice(0, 120) || '১-টু-১ ব্যক্তিগত ক্লাস',
      meetingUrl: normalizedMeetingUrl.slice(0, FIELD_LIMITS.url),
      currentTopic: clsTopic.trim().slice(0, FIELD_LIMITS.topic),
      surahRef: clsSurah.trim().slice(0, FIELD_LIMITS.surahRef),
      status: clsStatus,
      updatedAt: serverTimestamp(),
    };
    try {
      if (editingClass) {
        const ref = doc(db, 'liveClasses', editingClass.id);
        if (editingClass.isStarter) {
          await persistStarterSafeBatch('liveClasses', liveClasses, editingClass.id, payload, (item) => ({
            titleBn: item.titleBn,
            titleEn: item.titleEn,
            courseId: item.courseId,
            courseTitle: item.courseTitle,
            instructor: item.instructor,
            dayOfWeek: item.dayOfWeek,
            timeBst: item.timeBst,
            durationMinutes: item.durationMinutes,
            batchName: item.batchName,
            meetingUrl: item.meetingUrl,
            currentTopic: item.currentTopic,
            surahRef: item.surahRef,
            status: item.status,
          }));
        } else {
          await updateDoc(ref, payload);
        }
        notify('লাইভ ক্লাস সফলভাবে হালনাগাদ হয়েছে।');
      } else {
        await addDoc(collection(db, 'liveClasses'), {
          ...payload,
          createdAt: serverTimestamp(),
        });
        notify('নতুন লাইভ ক্লাস যুক্ত হয়েছে।');
      }
      resetClassForm();
      await onRefreshPublicData();
    } catch (err) {
      reportAdminError(err, 'liveClasses', 'লাইভ ক্লাস সংরক্ষণ করা যায়নি।');
    }
  };

  const handleQuickClassStatus = async (cls: LiveClass, nextStatus: ClassStatus) => {
    try {
      const ref = doc(db, 'liveClasses', cls.id);
      if (cls.isStarter) {
        await persistStarterSafeBatch(
          'liveClasses',
          liveClasses,
          cls.id,
          { status: nextStatus, updatedAt: serverTimestamp() },
          (item) => ({
            titleBn: item.titleBn,
            titleEn: item.titleEn,
            courseId: item.courseId,
            courseTitle: item.courseTitle,
            instructor: item.instructor,
            dayOfWeek: item.dayOfWeek,
            timeBst: item.timeBst,
            durationMinutes: item.durationMinutes,
            batchName: item.batchName,
            meetingUrl: item.meetingUrl,
            currentTopic: item.currentTopic,
            surahRef: item.surahRef,
            status: item.status,
          })
        );
      } else {
        await updateDoc(ref, { status: nextStatus, updatedAt: serverTimestamp() });
      }
      await onRefreshPublicData();
      notify(`ক্লাসের অবস্থা হালনাগাদ হয়েছে: ${nextStatus === 'live' ? 'চলমান (Live)' : nextStatus === 'completed' ? 'সম্পন্ন' : 'নির্ধারিত'}`);
    } catch (err) {
      reportAdminError(err, `liveClasses/${cls.id}`, 'ক্লাসের অবস্থা পরিবর্তন করা যায়নি।');
    }
  };

  const handleDeleteClass = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'liveClasses', id));
      setConfirmDeleteKey(null);
      await onRefreshPublicData();
      notify('লাইভ ক্লাস মুছে ফেলা হয়েছে।');
    } catch (err) {
      reportAdminError(err, `liveClasses/${id}`, 'লাইভ ক্লাস মুছে ফেলা যায়নি।');
    }
  };

  // --- NOTICES ---
  const resetNoticeForm = () => {
    setEditingNotice(null);
    setNoticeTitleBn('');
    setNoticeTitleEn('');
    setNoticeContentBn('');
    setNoticeContentEn('');
    setNoticeCategory('general');
    setNoticeUrgent(true);
    setNoticeDateLabel(new Date().toLocaleDateString('bn-BD'));
  };

  const startEditNotice = (n: Notice) => {
    setEditingNotice(n);
    setNoticeTitleBn(n.titleBn);
    setNoticeTitleEn(n.titleEn);
    setNoticeContentBn(n.contentBn);
    setNoticeContentEn(n.contentEn || '');
    setNoticeCategory(n.category);
    setNoticeUrgent(n.isUrgent);
    setNoticeDateLabel(n.dateLabel);
  };

  const handleSaveNotice = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!noticeTitleBn.trim() || !noticeContentBn.trim()) return;
    const payload = {
      titleBn: noticeTitleBn.trim().slice(0, FIELD_LIMITS.noticeTitle),
      titleEn: (noticeTitleEn.trim() || noticeTitleBn.trim()).slice(0, FIELD_LIMITS.noticeTitle),
      contentBn: noticeContentBn.trim().slice(0, FIELD_LIMITS.noticeContent),
      contentEn: (noticeContentEn.trim() || noticeContentBn.trim()).slice(0, FIELD_LIMITS.noticeContent),
      category: noticeCategory,
      isUrgent: noticeUrgent,
      dateLabel: (noticeDateLabel.trim() || new Date().toLocaleDateString('bn-BD')).slice(0, 60),
      updatedAt: serverTimestamp(),
    };
    try {
      if (editingNotice) {
        const ref = doc(db, 'notices', editingNotice.id);
        if (editingNotice.isStarter) {
          await persistStarterSafeBatch('notices', notices, editingNotice.id, payload, (item) => ({
            titleBn: item.titleBn,
            titleEn: item.titleEn,
            titleAr: item.titleAr || '',
            contentBn: item.contentBn,
            contentEn: item.contentEn || '',
            category: item.category,
            isUrgent: item.isUrgent,
            dateLabel: item.dateLabel,
          }));
        } else {
          await updateDoc(ref, payload);
        }
        notify('নোটিশ সফলভাবে হালনাগাদ হয়েছে।');
      } else {
        await addDoc(collection(db, 'notices'), { ...payload, createdAt: serverTimestamp() });
        notify('নতুন নোটিশ প্রকাশিত হয়েছে।');
      }
      resetNoticeForm();
      await onRefreshPublicData();
    } catch (err) {
      reportAdminError(err, 'notices', 'নোটিশ সংরক্ষণ করা যায়নি।');
    }
  };

  const handleDeleteNotice = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'notices', id));
      setConfirmDeleteKey(null);
      await onRefreshPublicData();
      notify('নোটিশ মুছে ফেলা হয়েছে।');
    } catch (err) {
      reportAdminError(err, `notices/${id}`, 'নোটিশ মুছে ফেলা যায়নি।');
    }
  };

  // --- TEACHERS ---
  const resetTeacherForm = () => {
    setEditingTeacher(null);
    setTInitialsBn('');
    setTInitialsEn('');
    setTNameBn('');
    setTNameEn('');
    setTRoleBn('');
    setTRoleEn('');
    setTMetaBn('');
    setTMetaEn('');
    setTSpecBn('');
    setTSpecEn('');
    setTOrder(String(teachers.length + 1));
  };

  const startEditTeacher = (t: Teacher) => {
    setEditingTeacher(t);
    setTInitialsBn(t.initialsBn);
    setTInitialsEn(t.initialsEn);
    setTNameBn(t.nameBn);
    setTNameEn(t.nameEn);
    setTRoleBn(t.roleBn);
    setTRoleEn(t.roleEn);
    setTMetaBn(t.metaBn || '');
    setTMetaEn(t.metaEn || '');
    setTSpecBn(t.specialtyBn || '');
    setTSpecEn(t.specialtyEn || '');
    setTOrder(String(t.order));
  };

  const handleSaveTeacher = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!tNameBn.trim() || !tRoleBn.trim()) return;
    const payload = {
      initialsBn: (tInitialsBn.trim() || tNameBn.trim().slice(0, 2)).slice(0, 12),
      initialsEn: (tInitialsEn.trim() || (tNameEn || tNameBn).trim().slice(0, 2).toUpperCase()).slice(0, 12),
      nameBn: tNameBn.trim().slice(0, 120),
      nameEn: (tNameEn.trim() || tNameBn.trim()).slice(0, 120),
      roleBn: tRoleBn.trim().slice(0, 160),
      roleEn: (tRoleEn.trim() || tRoleBn.trim()).slice(0, 160),
      metaBn: tMetaBn.trim().slice(0, 160),
      metaEn: (tMetaEn.trim() || tMetaBn.trim()).slice(0, 160),
      specialtyBn: tSpecBn.trim().slice(0, 160),
      specialtyEn: (tSpecEn.trim() || tSpecBn.trim()).slice(0, 160),
      order: parseOrderValue(tOrder, 1),
      updatedAt: serverTimestamp(),
    };
    try {
      if (editingTeacher) {
        const ref = doc(db, 'teachers', editingTeacher.id);
        if (editingTeacher.isStarter) {
          await persistStarterSafeBatch('teachers', teachers, editingTeacher.id, payload, (item) => ({
            initialsBn: item.initialsBn,
            initialsEn: item.initialsEn,
            nameBn: item.nameBn,
            nameEn: item.nameEn,
            roleBn: item.roleBn,
            roleEn: item.roleEn,
            metaBn: item.metaBn || '',
            metaEn: item.metaEn || '',
            specialtyBn: item.specialtyBn || '',
            specialtyEn: item.specialtyEn || '',
            order: item.order,
          }));
        } else {
          await updateDoc(ref, payload);
        }
        notify('শিক্ষকের তথ্য হালনাগাদ হয়েছে।');
      } else {
        await addDoc(collection(db, 'teachers'), { ...payload, createdAt: serverTimestamp() });
        notify('নতুন শিক্ষক যুক্ত হয়েছে।');
      }
      resetTeacherForm();
      await onRefreshPublicData();
    } catch (err) {
      reportAdminError(err, 'teachers', 'শিক্ষকের তথ্য সংরক্ষণ করা যায়নি।');
    }
  };

  const handleDeleteTeacher = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'teachers', id));
      setConfirmDeleteKey(null);
      await onRefreshPublicData();
      notify('শিক্ষকের প্রোফাইল মুছে ফেলা হয়েছে।');
    } catch (err) {
      reportAdminError(err, `teachers/${id}`, 'শিক্ষকের প্রোফাইল মুছে ফেলা যায়নি।');
    }
  };

  // --- TESTIMONIALS ---
  const resetTestiForm = () => {
    setEditingTesti(null);
    setTmQuoteBn('');
    setTmQuoteEn('');
    setTmAuthorBn('');
    setTmAuthorEn('');
    setTmRoleBn('');
    setTmRoleEn('');
    setTmOrder(String(testimonials.length + 1));
  };

  const startEditTesti = (tm: Testimonial) => {
    setEditingTesti(tm);
    setTmQuoteBn(tm.quoteBn);
    setTmQuoteEn(tm.quoteEn);
    setTmAuthorBn(tm.authorBn);
    setTmAuthorEn(tm.authorEn);
    setTmRoleBn(tm.roleBn);
    setTmRoleEn(tm.roleEn);
    setTmOrder(String(tm.order));
  };

  const handleSaveTesti = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!tmQuoteBn.trim() || !tmAuthorBn.trim()) return;
    const payload = {
      quoteBn: tmQuoteBn.trim().slice(0, 800),
      quoteEn: (tmQuoteEn.trim() || tmQuoteBn.trim()).slice(0, 800),
      authorBn: tmAuthorBn.trim().slice(0, 120),
      authorEn: (tmAuthorEn.trim() || tmAuthorBn.trim()).slice(0, 120),
      roleBn: (tmRoleBn.trim() || 'অভিভাবক').slice(0, 160),
      roleEn: (tmRoleEn.trim() || tmRoleBn.trim() || 'Parent').slice(0, 160),
      order: parseOrderValue(tmOrder, 1),
      updatedAt: serverTimestamp(),
    };
    try {
      if (editingTesti) {
        const ref = doc(db, 'testimonials', editingTesti.id);
        if (editingTesti.isStarter) {
          await persistStarterSafeBatch('testimonials', testimonials, editingTesti.id, payload, (item) => ({
            quoteBn: item.quoteBn,
            quoteEn: item.quoteEn,
            authorBn: item.authorBn,
            authorEn: item.authorEn,
            roleBn: item.roleBn,
            roleEn: item.roleEn,
            order: item.order,
          }));
        } else {
          await updateDoc(ref, payload);
        }
        notify('মতামত হালনাগাদ হয়েছে।');
      } else {
        await addDoc(collection(db, 'testimonials'), {
          ...payload,
          createdAt: serverTimestamp(),
        });
        notify('নতুন মতামত যুক্ত হয়েছে।');
      }
      resetTestiForm();
      await onRefreshPublicData();
    } catch (err) {
      reportAdminError(err, 'testimonials', 'মতামত সংরক্ষণ করা যায়নি।');
    }
  };

  const handleDeleteTesti = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'testimonials', id));
      setConfirmDeleteKey(null);
      await onRefreshPublicData();
      notify('মতামত মুছে ফেলা হয়েছে।');
    } catch (err) {
      reportAdminError(err, `testimonials/${id}`, 'মতামত মুছে ফেলা যায়নি।');
    }
  };

  // --- FAQS ---
  const resetFaqForm = () => {
    setEditingFaq(null);
    setFaqQBn('');
    setFaqQEn('');
    setFaqABn('');
    setFaqAEn('');
    setFaqOrder(String(faqs.length + 1));
  };

  const startEditFaq = (f: FaqItem) => {
    setEditingFaq(f);
    setFaqQBn(f.questionBn);
    setFaqQEn(f.questionEn);
    setFaqABn(f.answerBn);
    setFaqAEn(f.answerEn);
    setFaqOrder(String(f.order));
  };

  const handleSaveFaq = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!faqQBn.trim() || !faqABn.trim()) return;
    const payload = {
      questionBn: faqQBn.trim().slice(0, 300),
      questionEn: (faqQEn.trim() || faqQBn.trim()).slice(0, 300),
      answerBn: faqABn.trim().slice(0, 1200),
      answerEn: (faqAEn.trim() || faqABn.trim()).slice(0, 1200),
      order: parseOrderValue(faqOrder, 1),
      updatedAt: serverTimestamp(),
    };
    try {
      if (editingFaq) {
        const ref = doc(db, 'faqs', editingFaq.id);
        if (editingFaq.isStarter) {
          await persistStarterSafeBatch('faqs', faqs, editingFaq.id, payload, (item) => ({
            questionBn: item.questionBn,
            questionEn: item.questionEn,
            answerBn: item.answerBn,
            answerEn: item.answerEn,
            order: item.order,
          }));
        } else {
          await updateDoc(ref, payload);
        }
        notify('প্রশ্নোত্তর হালনাগাদ হয়েছে।');
      } else {
        await addDoc(collection(db, 'faqs'), { ...payload, createdAt: serverTimestamp() });
        notify('নতুন প্রশ্নোত্তর যুক্ত হয়েছে।');
      }
      resetFaqForm();
      await onRefreshPublicData();
    } catch (err) {
      reportAdminError(err, 'faqs', 'প্রশ্নোত্তর সংরক্ষণ করা যায়নি।');
    }
  };

  const handleDeleteFaq = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'faqs', id));
      setConfirmDeleteKey(null);
      await onRefreshPublicData();
      notify('প্রশ্নোত্তর মুছে ফেলা হয়েছে।');
    } catch (err) {
      reportAdminError(err, `faqs/${id}`, 'প্রশ্নোত্তর মুছে ফেলা যায়নি।');
    }
  };

  // --- INQUIRIES ---
  const handleToggleInquiryStatus = async (inq: Inquiry) => {
    const next = inq.status === 'open' ? 'resolved' : 'open';
    try {
      await updateDoc(doc(db, 'inquiries', inq.id), { status: next });
      await loadAdminData();
      notify(next === 'resolved' ? 'বার্তাটি সমাধানকৃত হিসেবে চিহ্নিত হয়েছে।' : 'বার্তাটি পুনরায় খোলা হয়েছে।');
    } catch (err) {
      reportAdminError(err, `inquiries/${inq.id}`, 'বার্তার অবস্থা পরিবর্তন করা যায়নি।');
    }
  };

  const handleDeleteInquiry = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'inquiries', id));
      setConfirmDeleteKey(null);
      await loadAdminData();
      notify('বার্তা মুছে ফেলা হয়েছে।');
    } catch (err) {
      reportAdminError(err, `inquiries/${id}`, 'বার্তা মুছে ফেলা যায়নি।');
    }
  };

  // --- FEE PACKAGES (writeBatch preserves starter siblings) ---
  const resetPkgForm = () => {
    setEditingPkg(null);
    setPkgTitleBn('');
    setPkgTitleEn('');
    setPkgSubtitleBn('');
    setPkgSubtitleEn('');
    setPkgClassesBn('সপ্তাহে ৩ দিন');
    setPkgClassesEn('3 Days / Week');
    setPkgDurationBn('৩০–৪০ মিনিট');
    setPkgDurationEn('30–40 min');
    setPkgHadiyaBn('আলোচনা সাপেক্ষে');
    setPkgHadiyaEn('By Discussion');
    setPkgFeaturesBn('');
    setPkgFeaturesEn('');
    setPkgRecommended(false);
    setPkgOrder(String(packages.length + 1));
  };

  const startEditPkg = (p: FeePackage) => {
    setEditingPkg(p);
    setPkgTitleBn(p.titleBn);
    setPkgTitleEn(p.titleEn);
    setPkgSubtitleBn(p.subtitleBn || '');
    setPkgSubtitleEn(p.subtitleEn || '');
    setPkgClassesBn(p.classesPerWeekBn);
    setPkgClassesEn(p.classesPerWeekEn);
    setPkgDurationBn(p.durationBn);
    setPkgDurationEn(p.durationEn);
    setPkgHadiyaBn(p.hadiyaLabelBn);
    setPkgHadiyaEn(p.hadiyaLabelEn);
    setPkgFeaturesBn((p.featuresBn || []).join('\n'));
    setPkgFeaturesEn((p.featuresEn || []).join('\n'));
    setPkgRecommended(Boolean(p.recommended));
    setPkgOrder(String(p.order));
  };

  const handleSavePkg = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pkgTitleBn.trim()) return;
    const fBn = splitFeatureLines(pkgFeaturesBn);
    const fEn = splitFeatureLines(pkgFeaturesEn);
    const payload = {
      titleBn: pkgTitleBn.trim().slice(0, 140),
      titleEn: (pkgTitleEn.trim() || pkgTitleBn.trim()).slice(0, 140),
      subtitleBn: pkgSubtitleBn.trim().slice(0, 240),
      subtitleEn: pkgSubtitleEn.trim().slice(0, 240),
      classesPerWeekBn: (pkgClassesBn.trim() || 'আলোচনা সাপেক্ষে').slice(0, 80),
      classesPerWeekEn: (pkgClassesEn.trim() || 'Flexible').slice(0, 80),
      durationBn: (pkgDurationBn.trim() || '৩০–৪০ মিনিট').slice(0, 80),
      durationEn: (pkgDurationEn.trim() || '30–40 min').slice(0, 80),
      hadiyaLabelBn: (pkgHadiyaBn.trim() || 'আলোচনা সাপেক্ষে').slice(0, 80),
      hadiyaLabelEn: (pkgHadiyaEn.trim() || 'By Discussion').slice(0, 80),
      featuresBn: fBn,
      featuresEn: fEn.length > 0 ? fEn : fBn,
      recommended: pkgRecommended,
      order: parseOrderValue(pkgOrder, 1),
      updatedAt: serverTimestamp(),
    };
    try {
      if (editingPkg) {
        const ref = doc(db, 'packages', editingPkg.id);
        if (editingPkg.isStarter) {
          await persistStarterSafeBatch('packages', packages, editingPkg.id, payload, (item) => ({
            titleBn: item.titleBn,
            titleEn: item.titleEn,
            subtitleBn: item.subtitleBn || '',
            subtitleEn: item.subtitleEn || '',
            classesPerWeekBn: item.classesPerWeekBn,
            classesPerWeekEn: item.classesPerWeekEn,
            durationBn: item.durationBn,
            durationEn: item.durationEn,
            hadiyaLabelBn: item.hadiyaLabelBn,
            hadiyaLabelEn: item.hadiyaLabelEn,
            featuresBn: (item.featuresBn || []).slice(0, 12),
            featuresEn: (item.featuresEn || []).slice(0, 12),
            recommended: Boolean(item.recommended),
            order: item.order,
          }));
        } else {
          await updateDoc(ref, payload);
        }
        notify('প্যাকেজ হালনাগাদ হয়েছে।');
      } else {
        await addDoc(collection(db, 'packages'), { ...payload, createdAt: serverTimestamp() });
        notify('নতুন প্যাকেজ যুক্ত হয়েছে।');
      }
      resetPkgForm();
      await onRefreshPublicData();
    } catch (err) {
      reportAdminError(err, 'packages', 'প্যাকেজ সংরক্ষণ করা যায়নি।');
    }
  };

  const handleDeletePkg = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'packages', id));
      setConfirmDeleteKey(null);
      await onRefreshPublicData();
      notify('প্যাকেজ মুছে ফেলা হয়েছে।');
    } catch (err) {
      reportAdminError(err, `packages/${id}`, 'প্যাকেজ মুছে ফেলা যায়নি।');
    }
  };

  // --- ARTICLES / ISLAMIC RESOURCES ---
  const resetArticleForm = () => {
    setEditingArticle(null);
    setArtTitleBn('');
    setArtTitleEn('');
    setArtCategory('article');
    setArtExcerptBn('');
    setArtExcerptEn('');
    setArtBodyBn('');
    setArtBodyEn('');
    setArtAuthorBn('সহজ কুরআন শিক্ষা একাডেমিক প্যানেল');
    setArtAuthorEn('Academic Panel');
    setArtReadTimeBn('৪ মিনিট পাঠ');
    setArtReadTimeEn('4 min read');
    setArtDateLabel(new Date().toLocaleDateString('bn-BD'));
    setArtArabicVerse('');
    setArtFeatured(false);
    setArtOrder(String(articles.length + 1));
  };

  const startEditArticle = (a: Article) => {
    setEditingArticle(a);
    setArtTitleBn(a.titleBn);
    setArtTitleEn(a.titleEn);
    setArtCategory(a.category);
    setArtExcerptBn(a.excerptBn);
    setArtExcerptEn(a.excerptEn);
    setArtBodyBn(a.bodyBn);
    setArtBodyEn(a.bodyEn);
    setArtAuthorBn(a.authorBn || '');
    setArtAuthorEn(a.authorEn || '');
    setArtReadTimeBn(a.readTimeBn || '');
    setArtReadTimeEn(a.readTimeEn || '');
    setArtDateLabel(a.dateLabel);
    setArtArabicVerse(a.arabicVerse || '');
    setArtFeatured(Boolean(a.featured));
    setArtOrder(String(a.order));
  };

  const handleSaveArticle = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!artTitleBn.trim() || !artExcerptBn.trim() || !artBodyBn.trim()) return;
    const payload = {
      titleBn: artTitleBn.trim().slice(0, 200),
      titleEn: (artTitleEn.trim() || artTitleBn.trim()).slice(0, 200),
      category: artCategory,
      excerptBn: artExcerptBn.trim().slice(0, 400),
      excerptEn: (artExcerptEn.trim() || artExcerptBn.trim()).slice(0, 400),
      bodyBn: artBodyBn.trim().slice(0, 8000),
      bodyEn: (artBodyEn.trim() || artBodyBn.trim()).slice(0, 8000),
      authorBn: artAuthorBn.trim().slice(0, 120),
      authorEn: artAuthorEn.trim().slice(0, 120),
      readTimeBn: artReadTimeBn.trim().slice(0, 40),
      readTimeEn: artReadTimeEn.trim().slice(0, 40),
      dateLabel: (artDateLabel.trim() || new Date().toLocaleDateString('bn-BD')).slice(0, 60),
      arabicVerse: artArabicVerse.trim().slice(0, 600),
      featured: artFeatured,
      order: parseOrderValue(artOrder, 1),
      updatedAt: serverTimestamp(),
    };
    try {
      if (editingArticle) {
        const ref = doc(db, 'articles', editingArticle.id);
        if (editingArticle.isStarter) {
          await persistStarterSafeBatch('articles', articles, editingArticle.id, payload, (item) => ({
            titleBn: item.titleBn,
            titleEn: item.titleEn,
            category: item.category,
            excerptBn: item.excerptBn,
            excerptEn: item.excerptEn,
            bodyBn: item.bodyBn,
            bodyEn: item.bodyEn,
            authorBn: item.authorBn || '',
            authorEn: item.authorEn || '',
            readTimeBn: item.readTimeBn || '',
            readTimeEn: item.readTimeEn || '',
            dateLabel: item.dateLabel,
            arabicVerse: item.arabicVerse || '',
            featured: Boolean(item.featured),
            order: item.order,
          }));
        } else {
          await updateDoc(ref, payload);
        }
        notify('লেখা হালনাগাদ হয়েছে।');
      } else {
        await addDoc(collection(db, 'articles'), { ...payload, createdAt: serverTimestamp() });
        notify('নতুন ইসলামিক লেখা যুক্ত হয়েছে।');
      }
      resetArticleForm();
      await onRefreshPublicData();
    } catch (err) {
      reportAdminError(err, 'articles', 'লেখা সংরক্ষণ করা যায়নি।');
    }
  };

  const handleDeleteArticle = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'articles', id));
      setConfirmDeleteKey(null);
      await onRefreshPublicData();
      notify('লেখা মুছে ফেলা হয়েছে।');
    } catch (err) {
      reportAdminError(err, `articles/${id}`, 'লেখা মুছে ফেলা যায়নি।');
    }
  };

  // --- GALLERY ---
  const resetGalleryForm = () => {
    setEditingGallery(null);
    setGalTitleBn('');
    setGalTitleEn('');
    setGalCaptionBn('');
    setGalCaptionEn('');
    setGalMediaType('photo');
    setGalCategoryBn('একাডেমি');
    setGalCategoryEn('Academy');
    setGalImageUrl('/assets/og-banner.jpg');
    setGalVideoUrl('');
    setGalOrder(String(gallery.length + 1));
  };

  const startEditGallery = (g: GalleryItem) => {
    setEditingGallery(g);
    setGalTitleBn(g.titleBn);
    setGalTitleEn(g.titleEn);
    setGalCaptionBn(g.captionBn || '');
    setGalCaptionEn(g.captionEn || '');
    setGalMediaType(g.mediaType);
    setGalCategoryBn(g.categoryBn || '');
    setGalCategoryEn(g.categoryEn || '');
    setGalImageUrl(g.imageUrl);
    setGalVideoUrl(g.videoUrl || '');
    setGalOrder(String(g.order));
  };

  const handleSaveGallery = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!galTitleBn.trim()) return;
    const safeImg = normalizeSafeMediaUrl(galImageUrl);
    if (!safeImg) {
      notify('সঠিক ছবির URL দিন (https://... অথবা /assets/...).', 'err');
      return;
    }
    const safeVideo = galVideoUrl.trim() ? normalizeHttpsUrl(galVideoUrl) : '';
    if (galVideoUrl.trim() && safeVideo === null) {
      notify('সঠিক https:// ভিডিও লিংক দিন।', 'err');
      return;
    }
    const payload = {
      titleBn: galTitleBn.trim().slice(0, 160),
      titleEn: (galTitleEn.trim() || galTitleBn.trim()).slice(0, 160),
      captionBn: galCaptionBn.trim().slice(0, 400),
      captionEn: galCaptionEn.trim().slice(0, 400),
      mediaType: galMediaType,
      categoryBn: galCategoryBn.trim().slice(0, 80),
      categoryEn: galCategoryEn.trim().slice(0, 80),
      imageUrl: safeImg,
      videoUrl: galMediaType === 'video' ? (safeVideo || '') : '',
      order: parseOrderValue(galOrder, 1),
      updatedAt: serverTimestamp(),
    };
    try {
      if (editingGallery) {
        const ref = doc(db, 'gallery', editingGallery.id);
        if (editingGallery.isStarter) {
          await persistStarterSafeBatch('gallery', gallery, editingGallery.id, payload, (item) => ({
            titleBn: item.titleBn,
            titleEn: item.titleEn,
            captionBn: item.captionBn || '',
            captionEn: item.captionEn || '',
            mediaType: item.mediaType,
            categoryBn: item.categoryBn || '',
            categoryEn: item.categoryEn || '',
            imageUrl: item.imageUrl,
            videoUrl: item.videoUrl || '',
            order: item.order,
          }));
        } else {
          await updateDoc(ref, payload);
        }
        notify('গ্যালারি আইটেম হালনাগাদ হয়েছে।');
      } else {
        await addDoc(collection(db, 'gallery'), { ...payload, createdAt: serverTimestamp() });
        notify('নতুন গ্যালারি আইটেম যুক্ত হয়েছে।');
      }
      resetGalleryForm();
      await onRefreshPublicData();
    } catch (err) {
      reportAdminError(err, 'gallery', 'গ্যালারি সংরক্ষণ করা যায়নি।');
    }
  };

  const handleDeleteGallery = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'gallery', id));
      setConfirmDeleteKey(null);
      await onRefreshPublicData();
      notify('গ্যালারি আইটেম মুছে ফেলা হয়েছে।');
    } catch (err) {
      reportAdminError(err, `gallery/${id}`, 'গ্যালারি আইটেম মুছে ফেলা যায়নি।');
    }
  };

  // --- POLICIES (edit existing 5 policy documents; slug cannot change on update) ---
  const startEditPolicy = (p: PolicyDoc) => {
    setEditingPolicy(p);
    setPolTitleBn(p.titleBn);
    setPolTitleEn(p.titleEn);
    setPolSummaryBn(p.summaryBn || '');
    setPolSummaryEn(p.summaryEn || '');
    setPolBodyBn(p.bodyBn);
    setPolBodyEn(p.bodyEn);
    setPolUpdatedLabel(p.updatedLabel);
  };

  const handleSavePolicy = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingPolicy || !polTitleBn.trim() || !polBodyBn.trim()) return;
    const payload = {
      slug: editingPolicy.slug,
      titleBn: polTitleBn.trim().slice(0, 160),
      titleEn: (polTitleEn.trim() || polTitleBn.trim()).slice(0, 160),
      summaryBn: polSummaryBn.trim().slice(0, 400),
      summaryEn: polSummaryEn.trim().slice(0, 400),
      bodyBn: polBodyBn.trim().slice(0, 12000),
      bodyEn: (polBodyEn.trim() || polBodyBn.trim()).slice(0, 12000),
      updatedLabel: (polUpdatedLabel.trim() || 'সর্বশেষ হালনাগাদ').slice(0, 60),
      order: editingPolicy.order,
      updatedAt: serverTimestamp(),
    };
    try {
      const ref = doc(db, 'policies', editingPolicy.id);
      if (editingPolicy.isStarter) {
        await persistStarterSafeBatch('policies', policies, editingPolicy.id, payload, (item) => ({
          slug: item.slug,
          titleBn: item.titleBn,
          titleEn: item.titleEn,
          summaryBn: item.summaryBn || '',
          summaryEn: item.summaryEn || '',
          bodyBn: item.bodyBn,
          bodyEn: item.bodyEn,
          updatedLabel: item.updatedLabel,
          order: item.order,
        }));
      } else {
        await updateDoc(ref, payload);
      }
      setEditingPolicy(null);
      await onRefreshPublicData();
      notify('নীতিমালা হালনাগাদ হয়েছে।');
    } catch (err) {
      reportAdminError(err, 'policies', 'নীতিমালা সংরক্ষণ করা যায়নি।');
    }
  };

  // --- TRIAL BOOKINGS (publicly created, admin-only review) ---
  const handleUpdateTrial = async (tb: TrialBooking, status: TrialStatus) => {
    try {
      const nextTime = (trialTimeDraft[tb.id] ?? tb.preferredTime).trim().slice(0, 80) || tb.preferredTime;
      const nextNote = (trialNoteDraft[tb.id] ?? tb.adminNote ?? '').trim().slice(0, 400);
      await updateDoc(doc(db, 'trialBookings', tb.id), {
        status,
        preferredTime: nextTime,
        adminNote: nextNote,
        updatedAt: serverTimestamp(),
      });
      await loadAdminData();
      notify('ট্রায়াল বুকিং হালনাগাদ হয়েছে।');
    } catch (err) {
      reportAdminError(err, `trialBookings/${tb.id}`, 'ট্রায়াল বুকিং আপডেট করা যায়নি।');
    }
  };

  const handleDeleteTrial = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'trialBookings', id));
      setConfirmDeleteKey(null);
      await loadAdminData();
      notify('ট্রায়াল বুকিং মুছে ফেলা হয়েছে।');
    } catch (err) {
      reportAdminError(err, `trialBookings/${id}`, 'ট্রায়াল বুকিং মুছে ফেলা যায়নি।');
    }
  };

  // --- JOIN APPLICATIONS (teacher / volunteer / affiliate) ---
  const handleUpdateJoin = async (app: JoinApplication, status: JoinStatus) => {
    try {
      const nextNote = (joinNoteDraft[app.id] ?? app.adminNote ?? '').trim().slice(0, 400);
      await updateDoc(doc(db, 'joinApplications', app.id), {
        status,
        adminNote: nextNote,
        updatedAt: serverTimestamp(),
      });
      await loadAdminData();
      notify('আবেদনের অবস্থা হালনাগাদ হয়েছে।');
    } catch (err) {
      reportAdminError(err, `joinApplications/${app.id}`, 'আবেদন আপডেট করা যায়নি।');
    }
  };

  const handleDeleteJoin = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'joinApplications', id));
      setConfirmDeleteKey(null);
      await loadAdminData();
      notify('আবেদন মুছে ফেলা হয়েছে।');
    } catch (err) {
      reportAdminError(err, `joinApplications/${id}`, 'আবেদন মুছে ফেলা যায়নি।');
    }
  };

  const handleSignOut = async () => {
    await signOut(auth);
    onClose();
  };

  // Derived filtered lists
  const filteredStudents = useMemo(() => {
    const q = studentSearch.trim().toLowerCase();
    if (!q) return students;
    return students.filter(
      (s) =>
        s.displayName.toLowerCase().includes(q) ||
        (s.studentId || '').toLowerCase().includes(q) ||
        (s.country || '').toLowerCase().includes(q) ||
        (s.phone || '').toLowerCase().includes(q)
    );
  }, [students, studentSearch]);

  const filteredAdmissions = useMemo(() => {
    const q = admissionSearch.trim().toLowerCase();
    return admissions.filter((a) => {
      if (admissionFilter !== 'all' && a.status !== admissionFilter) return false;
      if (!q) return true;
      return (
        a.studentName.toLowerCase().includes(q) ||
        a.country.toLowerCase().includes(q) ||
        a.courseTitle.toLowerCase().includes(q) ||
        a.phone.toLowerCase().includes(q)
      );
    });
  }, [admissions, admissionFilter, admissionSearch]);

  const filteredInquiries = useMemo(() => {
    const q = inquirySearch.trim().toLowerCase();
    return inquiries.filter((i) => {
      if (inquiryFilter !== 'all' && i.status !== inquiryFilter) return false;
      if (!q) return true;
      return (
        i.name.toLowerCase().includes(q) ||
        i.email.toLowerCase().includes(q) ||
        (i.phone || '').toLowerCase().includes(q) ||
        (i.subject || '').toLowerCase().includes(q) ||
        i.message.toLowerCase().includes(q)
      );
    });
  }, [inquiries, inquiryFilter, inquirySearch]);

  const filteredTrials = useMemo(() => {
    const q = trialSearch.trim().toLowerCase();
    return trialBookings.filter((t) => {
      if (trialFilter !== 'all' && t.status !== trialFilter) return false;
      if (!q) return true;
      return (
        t.name.toLowerCase().includes(q) ||
        t.email.toLowerCase().includes(q) ||
        t.phone.toLowerCase().includes(q) ||
        t.courseTitle.toLowerCase().includes(q) ||
        t.country.toLowerCase().includes(q)
      );
    });
  }, [trialBookings, trialFilter, trialSearch]);

  const filteredJoins = useMemo(() => {
    const q = joinSearch.trim().toLowerCase();
    return joinApplications.filter((j) => {
      if (joinFilter !== 'all' && j.status !== joinFilter) return false;
      if (!q) return true;
      return (
        j.fullName.toLowerCase().includes(q) ||
        j.email.toLowerCase().includes(q) ||
        j.phone.toLowerCase().includes(q) ||
        j.qualification.toLowerCase().includes(q) ||
        j.country.toLowerCase().includes(q)
      );
    });
  }, [joinApplications, joinFilter, joinSearch]);

  const activeStudentsCount = students.filter((s) => s.accountStatus !== 'suspended').length;
  const suspendedStudentsCount = students.filter((s) => s.accountStatus === 'suspended').length;
  const pendingAdmissionsCount = admissions.filter((a) => a.status === 'pending').length;
  const openInquiriesCount = inquiries.filter((i) => i.status === 'open').length;
  const pendingTrialsCount = trialBookings.filter((t) => t.status === 'pending').length;
  const pendingJoinsCount = joinApplications.filter((j) => j.status === 'pending').length;

  const courseEnrollmentStats = useMemo(() => {
    const map = new Map<string, { students: number; pendingAdmissions: number }>();
    students.forEach((st) => {
      const key = (st.courseTitle || (isEn ? 'Unassigned' : 'অনির্ধারিত')).trim();
      const prev = map.get(key) || { students: 0, pendingAdmissions: 0 };
      map.set(key, { ...prev, students: prev.students + 1 });
    });
    admissions
      .filter((a) => a.status === 'pending')
      .forEach((adm) => {
        const key = (adm.courseTitle || (isEn ? 'General' : 'সাধারণ')).trim();
        const prev = map.get(key) || { students: 0, pendingAdmissions: 0 };
        map.set(key, { ...prev, pendingAdmissions: prev.pendingAdmissions + 1 });
      });
    return Array.from(map.entries())
      .map(([title, counts]) => ({ title, ...counts }))
      .sort((a, b) => b.students + b.pendingAdmissions - (a.students + a.pendingAdmissions))
      .slice(0, 6);
  }, [students, admissions, isEn]);

  const recentActivities = useMemo(() => {
    const toMs = (val: unknown): number => {
      if (!val || typeof val !== 'object') return 0;
      if ('toMillis' in val && typeof (val as { toMillis?: unknown }).toMillis === 'function') {
        return Number((val as { toMillis: () => number }).toMillis()) || 0;
      }
      if ('seconds' in val && typeof (val as { seconds?: unknown }).seconds === 'number') {
        return (val as { seconds: number }).seconds * 1000;
      }
      return 0;
    };

    const items: {
      id: string;
      tab: AdminTab;
      kindBn: string;
      kindEn: string;
      title: string;
      detail: string;
      status: string;
      ts: number;
    }[] = [];

    const getCreatedAt = (docObj: unknown): number => {
      if (!docObj || typeof docObj !== 'object' || !('createdAt' in docObj)) return 0;
      return toMs((docObj as { createdAt?: unknown }).createdAt);
    };

    admissions.slice(0, 6).forEach((a) => {
      items.push({
        id: `adm-${a.id}`,
        tab: 'admissions',
        kindBn: 'ভর্তি আবেদন',
        kindEn: 'Admission',
        title: a.studentName,
        detail: a.courseTitle,
        status: a.status,
        ts: getCreatedAt(a),
      });
    });
    trialBookings.slice(0, 6).forEach((t) => {
      items.push({
        id: `trial-${t.id}`,
        tab: 'trials',
        kindBn: 'ফ্রি ট্রায়াল',
        kindEn: 'Free Trial',
        title: t.name,
        detail: t.courseTitle,
        status: t.status,
        ts: getCreatedAt(t),
      });
    });
    joinApplications.slice(0, 4).forEach((j) => {
      items.push({
        id: `join-${j.id}`,
        tab: 'joins',
        kindBn: 'যুক্ত আবেদন',
        kindEn: 'Join Request',
        title: j.fullName,
        detail: j.qualification,
        status: j.status,
        ts: getCreatedAt(j),
      });
    });
    inquiries.slice(0, 4).forEach((i) => {
      items.push({
        id: `inq-${i.id}`,
        tab: 'inquiries',
        kindBn: 'বার্তা',
        kindEn: 'Message',
        title: i.name,
        detail: i.subject || i.message.slice(0, 48),
        status: i.status,
        ts: getCreatedAt(i),
      });
    });

    return items.sort((a, b) => b.ts - a.ts).slice(0, 8);
  }, [admissions, trialBookings, joinApplications, inquiries]);

  const navItems: {
    id: AdminTab;
    labelBn: string;
    labelEn: string;
    icon: React.FC<{ className?: string }>;
    badge?: number;
  }[] = [
    { id: 'overview', labelBn: 'ওভারভিউ', labelEn: 'Overview', icon: LayoutDashboard },
    { id: 'students', labelBn: 'শিক্ষার্থী ও আইডি', labelEn: 'Students & IDs', icon: UserPlus, badge: students.length },
    { id: 'admissions', labelBn: 'ভর্তি আবেদন', labelEn: 'Admissions', icon: GraduationCap, badge: pendingAdmissionsCount },
    { id: 'trials', labelBn: 'ফ্রি ট্রায়াল বুকিং', labelEn: 'Trial Bookings', icon: CalendarCheck, badge: pendingTrialsCount },
    { id: 'joins', labelBn: 'শিক্ষক/যুক্ত আবেদন', labelEn: 'Join Requests', icon: HeartHandshake, badge: pendingJoinsCount },
    { id: 'progress', labelBn: 'প্রোগ্রেস ও রেজাল্ট', labelEn: 'Progress', icon: Award },
    { id: 'site', labelBn: 'সাইট ও হোমপেজ', labelEn: 'Site Settings', icon: Settings },
    { id: 'courses', labelBn: 'কোর্সসমূহ', labelEn: 'Courses', icon: BookOpen },
    { id: 'packages', labelBn: 'ফি ও প্যাকেজ', labelEn: 'Fee Packages', icon: Layers },
    { id: 'classes', labelBn: 'লাইভ ক্লাস', labelEn: 'Live Classes', icon: Radio },
    { id: 'notices', labelBn: 'নোটিশ বোর্ড', labelEn: 'Notices', icon: Bell },
    { id: 'articles', labelBn: 'ব্লগ ও রিসোর্স', labelEn: 'Blog & Resources', icon: Newspaper },
    { id: 'gallery', labelBn: 'ছবি ও ভিডিও গ্যালারি', labelEn: 'Gallery', icon: ImageIcon },
    { id: 'teachers', labelBn: 'শিক্ষক প্যানেল', labelEn: 'Teachers', icon: Users },
    { id: 'testimonials', labelBn: 'অভিভাবক মতামত', labelEn: 'Testimonials', icon: MessageSquareQuote },
    { id: 'faqs', labelBn: 'সাধারণ জিজ্ঞাসা', labelEn: 'FAQs', icon: HelpCircle },
    { id: 'policies', labelBn: 'নীতিমালাসমূহ', labelEn: 'Policies', icon: FileText },
    { id: 'inquiries', labelBn: 'বার্তা ও যোগাযোগ', labelEn: 'Messages', icon: Inbox, badge: openInquiriesCount },
  ];

  const renderDeleteButton = (key: string, onConfirm: () => void) => {
    if (confirmDeleteKey === key) {
      return (
        <div className="inline-flex items-center gap-1.5">
          <button
            type="button"
            onClick={onConfirm}
            className="px-2.5 py-1 rounded-full bg-[#a80c24] text-white text-[12px] font-bold cursor-pointer"
          >
            {isEn ? 'Confirm' : 'নিশ্চিত'}
          </button>
          <button
            type="button"
            onClick={() => setConfirmDeleteKey(null)}
            className="px-2.5 py-1 rounded-full bg-slate-200 text-slate-700 text-[12px] font-semibold cursor-pointer"
          >
            {isEn ? 'Cancel' : 'না'}
          </button>
        </div>
      );
    }
    return (
      <button
        type="button"
        onClick={() => setConfirmDeleteKey(key)}
        className="p-2 rounded-lg text-[#a80c24] hover:bg-[#a80c24]/10 cursor-pointer"
        title={isEn ? 'Delete' : 'মুছুন'}
      >
        <Trash2 className="w-4 h-4" />
      </button>
    );
  };

  const inputCls =
    'w-full px-3.5 py-2 rounded-xl bg-white border border-slate-200 focus:border-[#064E3B] focus:ring-2 focus:ring-[#064E3B]/10 focus:outline-none text-[13.5px] text-[#25352E]';

  return (
    <div
      className="fixed inset-0 z-50 bg-[#0B3D2E]/85 backdrop-blur-sm flex items-center justify-center p-1 sm:p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[1380px] h-[96dvh] sm:h-[92vh] bg-[#F8FAF7] rounded-xl sm:rounded-2xl overflow-hidden shadow-2xl border border-[#D4AF37]/30 flex"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Desktop Emerald Sidebar */}
        <aside className="hidden lg:flex flex-col w-[278px] shrink-0 bg-gradient-to-b from-[#0B3D2E] via-[#064E3B] to-[#0B3D2E] text-white border-r border-[#D4AF37]/25">
          <div className="p-3.5 border-b border-white/10">
            <div className="bg-white rounded-xl px-2 py-1.5 shadow-sm">
              <AcademyLogo className="w-full h-auto" />
            </div>
            <div className="mt-3 flex items-center gap-2 text-[12px] text-[#E9D8A6] font-bold">
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span>{isEn ? 'Executive Admin Console' : 'মাস্টার এডমিন কনসোল'}</span>
            </div>
            <p className="text-[11.5px] text-white/75 truncate mt-0.5">{user.email}</p>
          </div>

          <nav className="flex-1 overflow-y-auto p-3 space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(item.id);
                    setConfirmDeleteKey(null);
                  }}
                  className={`w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl text-[13.5px] font-semibold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-gradient-to-r from-[#D4AF37] to-[#E9D8A6] text-[#0B3D2E] shadow-sm font-bold'
                      : 'text-white/85 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <span className="flex items-center gap-2.5 min-w-0">
                    <Icon className="w-4 h-4 shrink-0" />
                    <span className="truncate">{isEn ? item.labelEn : item.labelBn}</span>
                  </span>
                  {typeof item.badge === 'number' && item.badge > 0 && (
                    <span
                      className={`text-[11px] font-bold px-2 py-0.5 rounded-full tabular-nums ${
                        isActive ? 'bg-[#0B3D2E] text-[#E9D8A6]' : 'bg-[#a80c24] text-white'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          <div className="p-3 border-t border-white/10 space-y-2">
            {onSwitchToStudentView && (
              <button
                type="button"
                onClick={onSwitchToStudentView}
                className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-[12.5px] font-semibold cursor-pointer"
              >
                <GraduationCap className="w-4 h-4 text-[#f5cb4f]" />
                {isEn ? 'Student View' : 'শিক্ষার্থী ভিউ দেখুন'}
              </button>
            )}
            <button
              type="button"
              onClick={handleSignOut}
              className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl bg-[#a80c24]/85 hover:bg-[#a80c24] text-white text-[12.5px] font-bold cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              {isEn ? 'Sign Out' : 'লগআউট'}
            </button>
          </div>
        </aside>

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col min-w-0">
          {/* Top Bar */}
          <header className="bg-white border-b border-[#064E3B]/12 px-4 sm:px-6 py-3.5 flex items-center justify-between gap-3 shrink-0">
            <div className="min-w-0">
              <h2 className="text-[18px] sm:text-[21px] font-bold text-[#25352E] truncate">
                {(() => {
                  const found = navItems.find((n) => n.id === activeTab);
                  return found ? (isEn ? found.labelEn : found.labelBn) : 'Admin';
                })()}
              </h2>
              <p className="text-[12px] text-[#25352E]/65 truncate">
                {isEn
                  ? 'Changes save directly to Firestore and update the live site immediately'
                  : 'যেকোনো পরিবর্তন সংরক্ষণ করলেই মূল ওয়েবসাইটে সাথে সাথে আপডেট হবে'}
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={async () => {
                  await Promise.all([loadAdminData(), onRefreshPublicData()]);
                }}
                disabled={loading}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-[#EAF3EE] hover:bg-[#064E3B]/15 text-[#064E3B] text-[12.5px] font-bold cursor-pointer disabled:opacity-60"
                title={isEn ? 'Refresh live data' : 'তথ্য রিফ্রেশ করুন'}
              >
                <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
                <span className="hidden md:inline">{isEn ? 'Refresh' : 'রিফ্রেশ'}</span>
              </button>
              <button
                type="button"
                onClick={handleSeedAllData}
                disabled={loading}
                className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#E9D8A6] text-[#0B3D2E] text-[12.5px] font-bold cursor-pointer hover:brightness-95 disabled:opacity-60"
              >
                <Database className="w-3.5 h-3.5" />
                {isEn ? 'Seed All Defaults' : 'প্রাথমিক সব ডাটা লোড'}
              </button>
              {onSwitchToStudentView && (
                <button
                  type="button"
                  onClick={onSwitchToStudentView}
                  className="lg:hidden inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-[#064E3B] text-white text-[12px] font-bold cursor-pointer"
                  title={isEn ? 'Student View' : 'শিক্ষার্থী ভিউ'}
                >
                  <GraduationCap className="w-3.5 h-3.5 text-[#E9D8A6]" />
                  <span className="hidden sm:inline">{isEn ? 'Student View' : 'শিক্ষার্থী ভিউ'}</span>
                </button>
              )}
              <button
                type="button"
                onClick={handleSignOut}
                className="lg:hidden inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-[#a80c24] text-white text-[12px] font-bold cursor-pointer"
                title={isEn ? 'Sign Out' : 'লগআউট'}
              >
                <LogOut className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={onClose}
                className="p-2 rounded-full hover:bg-slate-100 text-[#25352E] cursor-pointer"
                aria-label="Close dashboard"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </header>

          {/* Mobile & Tablet Horizontal Tabs */}
          <div className="lg:hidden bg-[#0B3D2E] px-3 py-2 flex items-center gap-1.5 overflow-x-auto no-scrollbar shrink-0">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(item.id);
                    setConfirmDeleteKey(null);
                  }}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[12.5px] font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#D4AF37] text-[#0B3D2E] font-bold'
                      : 'text-white/85 hover:bg-white/10'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{isEn ? item.labelEn : item.labelBn}</span>
                </button>
              );
            })}
          </div>

          {/* Toast */}
          {toast && (
            <div
              className={`px-6 py-2.5 text-[13.5px] font-semibold flex items-center justify-between gap-2 shrink-0 ${
                toast.type === 'ok'
                  ? 'bg-[#064E3B] text-white'
                  : 'bg-[#a80c24] text-white'
              }`}
            >
              <span className="flex items-center gap-2">
                {toast.type === 'ok' ? (
                  <CheckCircle2 className="w-4 h-4 text-[#E9D8A6]" />
                ) : (
                  <XCircle className="w-4 h-4 text-[#E9D8A6]" />
                )}
                {toast.msg}
              </span>
              <button
                type="button"
                onClick={() => setToast(null)}
                className="text-white/80 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* Body Content */}
          <div className="flex-1 overflow-y-auto p-3.5 sm:p-5 lg:p-6 space-y-5 sm:space-y-6">
            {loadError && (
              <div className="rounded-xl bg-[#fdf2f3] border border-[#a80c24]/25 px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-[13px] text-[#a80c24]">
                <span className="flex items-center gap-2 font-medium">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  {loadError}
                </span>
                <button
                  type="button"
                  onClick={loadAdminData}
                  disabled={loading}
                  className="px-3.5 py-1.5 rounded-full bg-[#a80c24] text-white text-[12px] font-bold cursor-pointer disabled:opacity-60"
                >
                  {isEn ? 'Retry' : 'আবার চেষ্টা করুন'}
                </button>
              </div>
            )}

            {/* 1. OVERVIEW */}
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5 sm:gap-4">
                  {[
                    {
                      label: isEn ? 'Active Students' : 'সক্রিয় শিক্ষার্থী',
                      val: activeStudentsCount,
                      sub:
                        suspendedStudentsCount > 0
                          ? isEn
                            ? `${suspendedStudentsCount} suspended`
                            : `${suspendedStudentsCount} স্থগিত`
                          : undefined,
                      color: 'text-[#064E3B]',
                      icon: UserCheck,
                      tab: 'students' as AdminTab,
                    },
                    {
                      label: isEn ? 'Total Students' : 'মোট শিক্ষার্থী (আইডি)',
                      val: students.length,
                      color: 'text-[#0B3D2E]',
                      icon: Users,
                      tab: 'students' as AdminTab,
                    },
                    {
                      label: isEn ? 'Pending Admissions' : 'অপেক্ষমাণ ভর্তি আবেদন',
                      val: pendingAdmissionsCount,
                      color: 'text-[#a80c24]',
                      icon: GraduationCap,
                      tab: 'admissions' as AdminTab,
                    },
                    {
                      label: isEn ? 'Pending Free Trials' : 'অপেক্ষমাণ ট্রায়াল বুকিং',
                      val: pendingTrialsCount,
                      color: 'text-[#8c660e]',
                      icon: CalendarCheck,
                      tab: 'trials' as AdminTab,
                    },
                    {
                      label: isEn ? 'Open Messages' : 'অপঠিত / খোলা বার্তা',
                      val: openInquiriesCount,
                      color: 'text-[#a80c24]',
                      icon: Inbox,
                      tab: 'inquiries' as AdminTab,
                    },
                    {
                      label: isEn ? 'Join Requests' : 'শিক্ষক/সহযোগী আবেদন',
                      val: pendingJoinsCount,
                      color: 'text-[#8c660e]',
                      icon: HeartHandshake,
                      tab: 'joins' as AdminTab,
                    },
                    {
                      label: isEn ? 'Active Courses' : 'চলমান কোর্সসমূহ',
                      val: courses.length,
                      color: 'text-[#064E3B]',
                      icon: BookOpen,
                      tab: 'courses' as AdminTab,
                    },
                    {
                      label: isEn ? 'Teachers' : 'শিক্ষক প্যানেল',
                      val: teachers.length,
                      color: 'text-[#0B3D2E]',
                      icon: Users,
                      tab: 'teachers' as AdminTab,
                    },
                    {
                      label: isEn ? 'Live Classes' : 'লাইভ ক্লাস ও রুটিন',
                      val: liveClasses.length,
                      color: 'text-[#8c660e]',
                      icon: Radio,
                      tab: 'classes' as AdminTab,
                    },
                    {
                      label: isEn ? 'Published Notices' : 'প্রকাশিত নোটিশ',
                      val: notices.length,
                      color: 'text-[#064E3B]',
                      icon: Bell,
                      tab: 'notices' as AdminTab,
                    },
                    {
                      label: isEn ? 'Fee Packages' : 'ফি ও প্যাকেজ কার্ড',
                      val: packages.length,
                      color: 'text-[#064E3B]',
                      icon: Layers,
                      tab: 'packages' as AdminTab,
                    },
                    {
                      label: isEn ? 'Blog Articles' : 'ব্লগ ও রিসোর্স',
                      val: articles.length,
                      color: 'text-[#0B3D2E]',
                      icon: Newspaper,
                      tab: 'articles' as AdminTab,
                    },
                  ].map((card) => {
                    const Icon = card.icon;
                    return (
                      <button
                        key={card.label}
                        type="button"
                        onClick={() => setActiveTab(card.tab)}
                        className="text-left bg-white rounded-2xl p-4 sm:p-5 border border-[#064E3B]/10 border-t-[3px] border-t-[#D4AF37] hover:border-[#064E3B]/40 hover:shadow-md transition-all cursor-pointer"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[12.5px] font-semibold text-[#25352E]/70">
                            {card.label}
                          </span>
                          <Icon className={`w-4.5 h-4.5 shrink-0 ${card.color}`} />
                        </div>
                        <p className={`text-[28px] sm:text-[30px] font-bold tabular-nums mt-2 ${card.color}`}>
                          {card.val}
                        </p>
                        {card.sub && (
                          <p className="text-[11.5px] font-medium text-[#a80c24] mt-0.5">
                            {card.sub}
                          </p>
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Real Data Course Summary & Recent Activity */}
                <div className="grid lg:grid-cols-12 gap-4">
                  <div className="lg:col-span-5 bg-white rounded-2xl p-5 border border-[#064E3B]/10">
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <h3 className="text-[15.5px] font-bold text-[#25352E]">
                        {isEn ? 'Course Enrollment Summary' : 'কোর্সভিত্তিক শিক্ষার্থী সারসংক্ষেপ'}
                      </h3>
                      <button
                        type="button"
                        onClick={() => setActiveTab('courses')}
                        className="text-[12px] font-bold text-[#064E3B] hover:underline cursor-pointer"
                      >
                        {isEn ? 'Manage' : 'পরিচালনা'}
                      </button>
                    </div>
                    {courseEnrollmentStats.length === 0 ? (
                      <p className="text-[13px] text-[#25352E]/65 bg-[#EAF3EE]/60 rounded-xl px-3.5 py-4">
                        {isEn
                          ? 'No student enrollments or pending admissions recorded yet.'
                          : 'এখনো কোনো শিক্ষার্থী বা অপেক্ষমাণ ভর্তি রেকর্ড পাওয়া যায়নি।'}
                      </p>
                    ) : (
                      <div className="space-y-2.5">
                        {courseEnrollmentStats.map((row) => (
                          <div
                            key={row.title}
                            className="flex items-center justify-between gap-3 rounded-xl bg-[#F8FAF7] border border-[#064E3B]/8 px-3.5 py-2.5"
                          >
                            <span className="text-[13px] font-semibold text-[#25352E] truncate">
                              {row.title}
                            </span>
                            <span className="flex items-center gap-1.5 shrink-0 text-[11.5px] font-bold tabular-nums">
                              <span className="px-2 py-0.5 rounded-full bg-[#EAF3EE] text-[#064E3B]">
                                {row.students} {isEn ? 'enrolled' : 'জন'}
                              </span>
                              {row.pendingAdmissions > 0 && (
                                <span className="px-2 py-0.5 rounded-full bg-[#E9D8A6]/60 text-[#5c4308]">
                                  +{row.pendingAdmissions}
                                </span>
                              )}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="lg:col-span-7 bg-white rounded-2xl p-5 border border-[#064E3B]/10">
                    <h3 className="text-[15.5px] font-bold text-[#25352E] mb-3">
                      {isEn ? 'Recent Activity Queue' : 'সাম্প্রতিক কার্যক্রম'}
                    </h3>
                    {recentActivities.length === 0 ? (
                      <p className="text-[13px] text-[#25352E]/65 bg-[#EAF3EE]/60 rounded-xl px-3.5 py-4">
                        {isEn
                          ? 'No recent admissions, trials, join applications, or contact messages yet.'
                          : 'এখনো কোনো সাম্প্রতিক ভর্তি আবেদন, ফ্রি ট্রায়াল, শিক্ষক আবেদন বা বার্তা নেই।'}
                      </p>
                    ) : (
                      <div className="divide-y divide-[#064E3B]/8">
                        {recentActivities.map((item) => (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => setActiveTab(item.tab)}
                            className="w-full py-2.5 px-2 -mx-2 rounded-lg hover:bg-[#EAF3EE]/55 flex items-center justify-between gap-3 text-left cursor-pointer transition-colors"
                          >
                            <div className="min-w-0">
                              <p className="text-[13.5px] font-bold text-[#25352E] truncate">
                                {item.title}
                              </p>
                              <p className="text-[12px] text-[#25352E]/65 truncate">
                                {isEn ? item.kindEn : item.kindBn} · {item.detail}
                              </p>
                            </div>
                            <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#EAF3EE] text-[#064E3B] shrink-0 capitalize">
                              {item.status}
                            </span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Quick Actions */}
                <div className="bg-gradient-to-r from-[#0B3D2E] via-[#064E3B] to-[#0B3D2E] rounded-2xl p-6 text-white border border-[#D4AF37]/35">
                  <h3 className="text-[17px] font-bold text-[#E9D8A6] mb-1">
                    {isEn ? 'Quick Actions' : 'দ্রুত নিয়ন্ত্রণ প্যানেল (Quick Actions)'}
                  </h3>
                  <p className="text-[13px] text-white/85 mb-4">
                    {isEn
                      ? 'Create a student User ID, update homepage settings, publish notices, or review pending requests in one click.'
                      : 'এক ক্লিকে নতুন শিক্ষার্থী ইউজার আইডি তৈরি, ওয়েবসাইটের সকল লেখা পরিবর্তন অথবা কোর্স/নোটিশ পরিচালনা করুন।'}
                  </p>
                  <div className="flex flex-wrap gap-2.5">
                    <button
                      type="button"
                      onClick={() => setActiveTab('students')}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#D4AF37] hover:bg-[#E9D8A6] text-[#0B3D2E] text-[13px] font-bold cursor-pointer transition-colors"
                    >
                      <UserPlus className="w-4 h-4" />
                      {isEn ? 'Create Student ID' : 'নতুন শিক্ষার্থী আইডি তৈরি'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveTab('site')}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/15 hover:bg-white/25 text-white text-[13px] font-semibold cursor-pointer"
                    >
                      <Globe className="w-4 h-4 text-[#E9D8A6]" />
                      {isEn ? 'Site & Contact Settings' : 'হোমপেজ ও যোগাযোগ সেটিংস'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveTab('notices')}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/15 hover:bg-white/25 text-white text-[13px] font-semibold cursor-pointer"
                    >
                      <Bell className="w-4 h-4 text-[#E9D8A6]" />
                      {isEn ? 'Publish Notice' : 'নতুন নোটিশ প্রকাশ'}
                    </button>
                    <button
                      type="button"
                      onClick={handleSeedAllData}
                      disabled={loading}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#a80c24] hover:bg-[#8c0a1e] text-white text-[13px] font-bold cursor-pointer disabled:opacity-60"
                    >
                      <Database className="w-4 h-4" />
                      {isEn ? 'Seed Default Content' : 'সকল প্রাথমিক ডাটা লোড করুন'}
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* 2. STUDENTS & USER IDs */}
            {activeTab === 'students' && (
              <div className="space-y-6">
                <form
                  onSubmit={handleCreateStudent}
                  className="bg-white rounded-2xl p-6 border border-emerald-900/12 border-t-[4px] border-t-[#036635] space-y-4"
                >
                  <div>
                    <h3 className="text-[17px] font-bold text-[#102319] flex items-center gap-2">
                      <UserPlus className="w-5 h-5 text-[#036635]" />
                      নতুন শিক্ষার্থীর ইউজার আইডি ও পাসওয়ার্ড তৈরি করুন
                    </h3>
                    <p className="text-[12.5px] text-slate-500 mt-0.5">
                      তৈরির পর শিক্ষার্থী এই <strong>User ID</strong> ও <strong>Password</strong> দিয়ে লগইন প্যানেল থেকে সরাসরি ঢুকতে পারবেন। আপনার এডমিন সেশন লগআউট হবে না।
                    </p>
                  </div>

                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    <input
                      required
                      value={stName}
                      onChange={(e) => setStName(e.target.value)}
                      placeholder="শিক্ষার্থীর পূর্ণ নাম *"
                      className={inputCls}
                    />
                    <input
                      required
                      value={stUserId}
                      onChange={(e) => setStUserId(e.target.value)}
                      placeholder="ইউজার আইডি (যেমন: ELQBD-1001) *"
                      className={`${inputCls} uppercase font-semibold`}
                    />
                    <div className="relative">
                      <input
                        required
                        minLength={6}
                        type={showStPass ? 'text' : 'password'}
                        value={stPassword}
                        onChange={(e) => setStPassword(e.target.value)}
                        placeholder="পাসওয়ার্ড (কমপক্ষে ৬ অক্ষর) *"
                        className={`${inputCls} pr-10`}
                      />
                      <button
                        type="button"
                        onClick={() => setShowStPass((v) => !v)}
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-500 cursor-pointer p-1"
                      >
                        {showStPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                    <select
                      value={stCourseId}
                      onChange={(e) => setStCourseId(e.target.value)}
                      className={inputCls}
                    >
                      {courses.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.titleBn}
                        </option>
                      ))}
                    </select>
                    <input
                      value={stBatch}
                      onChange={(e) => setStBatch(e.target.value)}
                      placeholder="ব্যাচ নাম (যেমন: ১-টু-১ সন্ধ্যা ব্যাচ)"
                      className={inputCls}
                    />
                    <input
                      value={stCountry}
                      onChange={(e) => setStCountry(e.target.value)}
                      placeholder="দেশ (যেমন: UK / Italy / BD)"
                      className={inputCls}
                    />
                    <input
                      value={stPhone}
                      onChange={(e) => setStPhone(e.target.value)}
                      placeholder="মোবাইল / হোয়াটসঅ্যাপ নম্বর"
                      className={inputCls}
                    />
                    <label className="inline-flex items-center gap-2 text-[13px] font-semibold text-slate-700 px-2">
                      <input
                        type="checkbox"
                        checked={stCreateProgress}
                        onChange={(e) => setStCreateProgress(e.target.checked)}
                        className="w-4 h-4 accent-[#036635]"
                      />
                      প্রাথমিক প্রোগ্রেস কার্ড অটো তৈরি করুন
                    </label>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    <button
                      type="submit"
                      disabled={stSubmitting}
                      className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#036635] hover:bg-[#024523] text-white text-[14px] font-bold cursor-pointer disabled:opacity-60"
                    >
                      <Plus className="w-4 h-4" />
                      {stSubmitting ? 'তৈরি হচ্ছে...' : 'শিক্ষার্থী অ্যাকাউন্ট তৈরি করুন'}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setStUserId(
                          generateStudentId(students.map((s) => s.studentId || ''))
                        );
                      }}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#fdf6dc] border border-[#ebb834]/60 hover:bg-[#faeab6] text-[#102319] text-[13px] font-bold cursor-pointer"
                    >
                      <Sparkles className="w-4 h-4 text-[#a87708]" />
                      অটো আইডি বসান (ELQBD)
                    </button>
                  </div>
                </form>

                {/* Student List */}
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h4 className="font-bold text-[16px] text-[#102319]">
                      নিবন্ধিত শিক্ষার্থী তালিকা ({filteredStudents.length})
                    </h4>
                    <div className="relative w-full sm:w-72">
                      <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        value={studentSearch}
                        onChange={(e) => setStudentSearch(e.target.value)}
                        placeholder="নাম, আইডি বা দেশ খুঁজুন..."
                        className={`${inputCls} pl-9`}
                      />
                    </div>
                  </div>

                  {filteredStudents.length === 0 ? (
                    <div className="bg-white rounded-xl p-8 text-center text-slate-500 border border-emerald-900/10">
                      এখনো কোনো শিক্ষার্থী পাওয়া যায়নি।
                    </div>
                  ) : (
                    <div className="grid md:grid-cols-2 gap-3.5">
                      {filteredStudents.map((st) => (
                        <div
                          key={st.uid}
                          className="bg-white rounded-xl p-4 border border-emerald-900/12 flex flex-col gap-3"
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div className="min-w-0">
                              <div className="flex flex-wrap items-center gap-2">
                                <p className="font-bold text-[16px] text-[#102319]">
                                  {st.displayName}
                                </p>
                                <span
                                  className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${
                                    st.accountStatus === 'suspended'
                                      ? 'bg-[#a80c24]/15 text-[#a80c24]'
                                      : 'bg-[#036635]/12 text-[#036635]'
                                  }`}
                                >
                                  {st.accountStatus === 'suspended' ? 'স্থগিত' : 'সক্রিয়'}
                                </span>
                              </div>
                              {st.studentId && (
                                <button
                                  type="button"
                                  onClick={() => copyText(st.studentId || '', `st-${st.uid}`)}
                                  className="mt-1 inline-flex items-center gap-1.5 text-[12.5px] font-bold text-[#036635] bg-[#eef6f0] px-2.5 py-0.5 rounded-md cursor-pointer"
                                >
                                  ID: {st.studentId}
                                  {copiedId === `st-${st.uid}` ? (
                                    <Check className="w-3.5 h-3.5" />
                                  ) : (
                                    <Copy className="w-3.5 h-3.5" />
                                  )}
                                </button>
                              )}
                              <p className="text-[12.5px] text-slate-600 mt-1">
                                {st.courseTitle || 'কোর্স নির্ধারিত নয়'} · {st.batchName || '১-টু-১'}
                              </p>
                              <p className="text-[12px] text-slate-500">
                                {st.country || '—'} · {st.phone || st.email}
                              </p>
                            </div>
                          </div>

                          <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100">
                            <button
                              type="button"
                              onClick={() => {
                                setProgStudentUid(st.uid);
                                setProgStudentName(st.displayName);
                                if (st.courseId) setProgCourseId(st.courseId);
                                setActiveTab('progress');
                              }}
                              className="px-3 py-1.5 rounded-full bg-[#036635] text-white text-[12px] font-bold cursor-pointer"
                            >
                              প্রোগ্রেস দিন
                            </button>
                            <button
                              type="button"
                              onClick={() => handleToggleStudentStatus(st)}
                              className="px-3 py-1.5 rounded-full border border-slate-200 text-[12px] font-semibold cursor-pointer hover:border-[#036635]"
                            >
                              {st.accountStatus === 'suspended' ? 'সক্রিয় করুন' : 'স্থগিত করুন'}
                            </button>
                            {renderDeleteButton(`student-${st.uid}`, () =>
                              handleDeleteStudentRecord(st.uid)
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* 3. ADMISSIONS */}
            {activeTab === 'admissions' && (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {(['all', 'pending', 'approved', 'rejected'] as const).map((status) => (
                      <button
                        key={status}
                        type="button"
                        onClick={() => setAdmissionFilter(status)}
                        className={`px-3 py-1.5 rounded-full text-[12.5px] font-bold cursor-pointer ${
                          admissionFilter === status
                            ? 'bg-[#036635] text-white'
                            : 'bg-white text-slate-600 border border-slate-200'
                        }`}
                      >
                        {status === 'all'
                          ? 'সব'
                          : status === 'pending'
                          ? 'অপেক্ষমাণ'
                          : status === 'approved'
                          ? 'অনুমোদিত'
                          : 'বাতিল'}
                      </button>
                    ))}
                  </div>
                  <div className="relative w-full sm:w-64">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      value={admissionSearch}
                      onChange={(e) => setAdmissionSearch(e.target.value)}
                      placeholder="আবেদনকারী খুঁজুন..."
                      className={`${inputCls} pl-9`}
                    />
                  </div>
                </div>

                {filteredAdmissions.length === 0 ? (
                  <div className="bg-white rounded-xl p-8 text-center text-slate-500 border border-emerald-900/10">
                    কোনো ভর্তি আবেদন পাওয়া যায়নি।
                  </div>
                ) : (
                  filteredAdmissions.map((adm) => (
                    <div
                      key={adm.id}
                      className="bg-white rounded-2xl p-5 border border-emerald-900/12 space-y-3"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <p className="font-bold text-[17px] text-[#102319]">
                              {adm.studentName}
                            </p>
                            <span
                              className={`text-[11.5px] font-bold px-2.5 py-0.5 rounded-full ${
                                adm.status === 'approved'
                                  ? 'bg-[#036635]/12 text-[#036635]'
                                  : adm.status === 'rejected'
                                  ? 'bg-[#a80c24]/12 text-[#a80c24]'
                                  : 'bg-[#ebb834]/25 text-[#6b4f06]'
                              }`}
                            >
                              {adm.status === 'approved'
                                ? 'অনুমোদিত'
                                : adm.status === 'rejected'
                                ? 'বাতিল'
                                : 'অপেক্ষমাণ'}
                            </span>
                            {(() => {
                              const matchedStudent = students.find(
                                (s) => s.uid === adm.applicantUid && s.studentId
                              );
                              return matchedStudent?.studentId ? (
                                <span className="text-[11.5px] font-bold px-2.5 py-0.5 rounded-full bg-[#eef6f0] border border-[#036635]/20 text-[#036635]">
                                  ID: {matchedStudent.studentId}
                                </span>
                              ) : null;
                            })()}
                          </div>
                          <p className="text-[13.5px] font-semibold text-[#036635]">
                            {adm.courseTitle} · {adm.preferredTime}
                          </p>
                          <p className="text-[12.5px] text-slate-600">
                            বয়স: {adm.age} · দেশ: {adm.country} · ফোন: {adm.phone} · {adm.email}
                          </p>
                          {adm.notes && (
                            <p className="text-[12.5px] text-slate-500 bg-slate-50 rounded-lg px-3 py-1.5 mt-1">
                              মন্তব্য: {adm.notes}
                            </p>
                          )}
                        </div>
                        {renderDeleteButton(`adm-${adm.id}`, () => handleDeleteAdmission(adm.id))}
                      </div>

                      <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100">
                        <input
                          value={admNoteDraft[adm.id] ?? adm.adminNote ?? ''}
                          onChange={(e) =>
                            setAdmNoteDraft((prev) => ({ ...prev, [adm.id]: e.target.value }))
                          }
                          placeholder="এডমিন নোট লিখুন (ঐচ্ছিক)"
                          className="flex-1 min-w-[200px] px-3 py-1.5 rounded-full border border-slate-200 text-[12.5px]"
                        />
                        <button
                          type="button"
                          disabled={approvingAdmId === adm.id}
                          onClick={() => handleApproveAndProvision(adm)}
                          className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-gradient-to-r from-[#024d27] to-[#036635] hover:from-[#01391c] hover:to-[#024d27] text-white text-[12.5px] font-bold shadow-xs cursor-pointer disabled:opacity-60"
                        >
                          <Sparkles className="w-3.5 h-3.5 text-[#f5cb4f]" />
                          {approvingAdmId === adm.id
                            ? 'আইডি তৈরি হচ্ছে...'
                            : 'অনুমোদন ও ELQBD আইডি তৈরি'}
                        </button>
                        <button
                          type="button"
                          onClick={() => handleAdmissionDecision(adm, 'approved')}
                          className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full border border-[#036635]/30 text-[#036635] hover:bg-[#036635]/8 text-[12px] font-bold cursor-pointer"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" /> শুধু অনুমোদন
                        </button>
                        <button
                          type="button"
                          onClick={() => handleAdmissionDecision(adm, 'rejected')}
                          className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-[#a80c24] text-white text-[12px] font-bold cursor-pointer"
                        >
                          <XCircle className="w-3.5 h-3.5" /> বাতিল
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setStName(adm.studentName);
                            setStCountry(adm.country);
                            setStPhone(adm.phone);
                            setStCourseId(adm.courseId);
                            setStUserId(
                              generateStudentId(students.map((s) => s.studentId || ''))
                            );
                            setStPassword('');
                            setActiveTab('students');
                          }}
                          className="px-3.5 py-1.5 rounded-full bg-[#ebb834] text-[#102319] text-[12px] font-bold cursor-pointer"
                        >
                          কাস্টম আইডি
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setProgStudentUid(adm.applicantUid);
                            setProgStudentName(adm.studentName);
                            setProgCourseId(adm.courseId);
                            setActiveTab('progress');
                          }}
                          className="px-3.5 py-1.5 rounded-full border border-emerald-900/20 text-[12px] font-semibold cursor-pointer"
                        >
                          প্রোগ্রেস দিন
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}

            {/* 4. PROGRESS */}
            {activeTab === 'progress' && (
              <div className="space-y-6">
                <form
                  onSubmit={handleSaveProgress}
                  className="bg-white rounded-2xl p-6 border border-emerald-900/12 border-t-[4px] border-t-[#ebb834] space-y-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-[17px] font-bold text-[#102319]">
                      {editingProgId ? 'প্রোগ্রেস রেকর্ড সম্পাদনা করুন' : 'নতুন প্রোগ্রেস ও রেজাল্ট এন্ট্রি'}
                    </h3>
                    {editingProgId && (
                      <button
                        type="button"
                        onClick={resetProgressForm}
                        className="text-[12.5px] font-bold text-[#a80c24] cursor-pointer"
                      >
                        বাতিল করুন
                      </button>
                    )}
                  </div>

                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    <select
                      value={progStudentUid}
                      onChange={(e) => {
                        const uid = e.target.value;
                        setProgStudentUid(uid);
                        const match = students.find((s) => s.uid === uid);
                        if (match) {
                          setProgStudentName(match.displayName);
                          if (match.courseId) setProgCourseId(match.courseId);
                        }
                      }}
                      className={inputCls}
                    >
                      <option value="">-- শিক্ষার্থী নির্বাচন করুন --</option>
                      {students.map((s) => (
                        <option key={s.uid} value={s.uid}>
                          {s.displayName} {s.studentId ? `(${s.studentId})` : ''}
                        </option>
                      ))}
                      {progStudentUid && !students.some((s) => s.uid === progStudentUid) && (
                        <option value={progStudentUid}>{progStudentName || progStudentUid}</option>
                      )}
                    </select>
                    <input
                      required
                      value={progStudentName}
                      onChange={(e) => setProgStudentName(e.target.value)}
                      placeholder="শিক্ষার্থীর নাম *"
                      className={inputCls}
                    />
                    <select
                      value={progCourseId}
                      onChange={(e) => setProgCourseId(e.target.value)}
                      className={inputCls}
                    >
                      {courses.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.titleBn}
                        </option>
                      ))}
                    </select>
                    <input
                      value={progSurah}
                      onChange={(e) => setProgSurah(e.target.value)}
                      placeholder="বর্তমান সূরা"
                      className={inputCls}
                    />
                    <input
                      value={progLesson}
                      onChange={(e) => setProgLesson(e.target.value)}
                      placeholder="বর্তমান পাঠ / সবক"
                      className={inputCls}
                    />
                    <select
                      value={progStatus}
                      onChange={(e) =>
                        setProgStatus(e.target.value as 'active' | 'completed' | 'paused')
                      }
                      className={inputCls}
                    >
                      <option value="active">চলমান</option>
                      <option value="completed">সম্পন্ন</option>
                      <option value="paused">বিরতি</option>
                    </select>
                    <div>
                      <label className="text-[11.5px] font-semibold text-slate-500">সম্পন্ন পাঠ (০–৫০০)</label>
                      <input type="number" min={0} max={500} value={progCompleted} onChange={(e) => setProgCompleted(e.target.value)} className={inputCls} />
                    </div>
                    <div>
                      <label className="text-[11.5px] font-semibold text-slate-500">মোট পাঠ (১–৫০০)</label>
                      <input type="number" min={1} max={500} value={progTotal} onChange={(e) => setProgTotal(e.target.value)} className={inputCls} />
                    </div>
                    <div>
                      <label className="text-[11.5px] font-semibold text-slate-500">উপস্থিতি (০–১০০০)</label>
                      <input type="number" min={0} max={1000} value={progAttendance} onChange={(e) => setProgAttendance(e.target.value)} className={inputCls} />
                    </div>
                    <div>
                      <label className="text-[11.5px] font-semibold text-slate-500">তাজবীদ স্কোর (%)</label>
                      <input type="number" min={0} max={100} value={progTajweed} onChange={(e) => setProgTajweed(e.target.value)} className={inputCls} />
                    </div>
                    <div>
                      <label className="text-[11.5px] font-semibold text-slate-500">হিফজ / মুখস্থ (%)</label>
                      <input type="number" min={0} max={100} value={progMemo} onChange={(e) => setProgMemo(e.target.value)} className={inputCls} />
                    </div>
                  </div>
                  <textarea
                    rows={2}
                    value={progRemark}
                    onChange={(e) => setProgRemark(e.target.value)}
                    placeholder="উস্তাযের মন্তব্য..."
                    className={inputCls}
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#036635] text-white text-[14px] font-bold cursor-pointer"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    {editingProgId ? 'আপডেট সংরক্ষণ করুন' : 'প্রোগ্রেস সংরক্ষণ করুন'}
                  </button>
                </form>

                <div className="grid md:grid-cols-2 gap-3.5">
                  {progressList.map((item) => (
                    <div
                      key={item.id}
                      className="bg-white rounded-xl p-4 border border-emerald-900/12 flex flex-col gap-2"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="font-bold text-[#102319]">{item.studentName}</p>
                          <p className="text-[12.5px] text-[#036635] font-semibold">
                            {item.courseTitle} · {item.currentSurah}
                          </p>
                          <p className="text-[12px] text-slate-600 mt-1">
                            পাঠ: {item.completedLessons}/{item.totalLessons} · তাজবীদ: {item.tajweedScore}% · হিফজ: {item.memorizationPercent}% · উপস্থিতি: {item.attendanceCount}
                          </p>
                        </div>
                        <div className="flex items-center">
                          <button
                            type="button"
                            onClick={() => {
                              setEditingProgId(item.id);
                              setProgStudentUid(item.studentUid);
                              setProgStudentName(item.studentName);
                              setProgCourseId(item.courseId);
                              setProgSurah(item.currentSurah);
                              setProgLesson(item.currentLesson);
                              setProgCompleted(String(item.completedLessons));
                              setProgTotal(String(item.totalLessons));
                              setProgAttendance(String(item.attendanceCount));
                              setProgTajweed(String(item.tajweedScore));
                              setProgMemo(String(item.memorizationPercent));
                              setProgStatus(item.status);
                              setProgRemark(item.teacherRemark || '');
                            }}
                            className="p-2 rounded-lg text-[#036635] hover:bg-[#036635]/10 cursor-pointer"
                          >
                            <Edit3 className="w-4 h-4" />
                          </button>
                          {renderDeleteButton(`prog-${item.id}`, () => handleDeleteProgress(item.id))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 5. SITE SETTINGS */}
            {activeTab === 'site' && (
              <form
                onSubmit={handleSaveSiteSettings}
                className="bg-white rounded-2xl p-6 border border-emerald-900/12 border-t-[4px] border-t-[#ebb834] space-y-6"
              >
                <div className="space-y-3">
                  <h3 className="text-[16px] font-bold text-[#024523] border-b border-slate-100 pb-2">
                    ১. ব্র্যান্ড ও যোগাযোগ তথ্য (হেডার, যোগাযোগ ও ফুটার)
                  </h3>
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    <div>
                      <label className="text-[12px] font-semibold text-slate-600">প্রতিষ্ঠাকাল (বাংলা)</label>
                      <input value={siteDraft.establishedBn || ''} onChange={(e) => setSiteDraft({ ...siteDraft, establishedBn: e.target.value })} className={inputCls} />
                    </div>
                    <div>
                      <label className="text-[12px] font-semibold text-slate-600">Established (EN)</label>
                      <input value={siteDraft.establishedEn || ''} onChange={(e) => setSiteDraft({ ...siteDraft, establishedEn: e.target.value })} className={inputCls} />
                    </div>
                    <div>
                      <label className="text-[12px] font-semibold text-slate-600">হেল্পলাইন নম্বর</label>
                      <input value={siteDraft.helplinePhone || ''} onChange={(e) => setSiteDraft({ ...siteDraft, helplinePhone: e.target.value })} className={inputCls} />
                    </div>
                    <div>
                      <label className="text-[12px] font-semibold text-slate-600">WhatsApp নম্বর (শুধু সংখ্যা)</label>
                      <input value={siteDraft.whatsappNumber || ''} onChange={(e) => setSiteDraft({ ...siteDraft, whatsappNumber: e.target.value })} className={inputCls} />
                    </div>
                    <div>
                      <label className="text-[12px] font-semibold text-slate-600">অফিশিয়াল ইমেইল</label>
                      <input value={siteDraft.officialEmail || ''} onChange={(e) => setSiteDraft({ ...siteDraft, officialEmail: e.target.value })} className={inputCls} />
                    </div>
                    <div>
                      <label className="text-[12px] font-semibold text-slate-600">Facebook পেজ লিংক</label>
                      <input type="text" inputMode="url" placeholder="https://www.facebook.com/Easylearnquranbd" value={siteDraft.facebookUrl || ''} onChange={(e) => setSiteDraft({ ...siteDraft, facebookUrl: e.target.value })} className={inputCls} />
                    </div>
                    <div>
                      <label className="text-[12px] font-semibold text-slate-600">Instagram লিংক</label>
                      <input type="text" inputMode="url" placeholder="https://www.instagram.com/easylearnquranbd" value={siteDraft.instagramUrl || ''} onChange={(e) => setSiteDraft({ ...siteDraft, instagramUrl: e.target.value })} className={inputCls} />
                    </div>
                    <div>
                      <label className="text-[12px] font-semibold text-slate-600">সাপোর্ট সময় (বাংলা)</label>
                      <input value={siteDraft.supportHoursBn || ''} onChange={(e) => setSiteDraft({ ...siteDraft, supportHoursBn: e.target.value })} className={inputCls} />
                    </div>
                    <div>
                      <label className="text-[12px] font-semibold text-slate-600">Support Hours (EN)</label>
                      <input value={siteDraft.supportHoursEn || ''} onChange={(e) => setSiteDraft({ ...siteDraft, supportHoursEn: e.target.value })} className={inputCls} />
                    </div>
                    <div>
                      <label className="text-[12px] font-semibold text-slate-600">কার্যক্রম অবস্থান (বাংলা)</label>
                      <input value={siteDraft.operationsBn || ''} onChange={(e) => setSiteDraft({ ...siteDraft, operationsBn: e.target.value })} className={inputCls} />
                    </div>
                    <div>
                      <label className="text-[12px] font-semibold text-slate-600">Operations (EN)</label>
                      <input value={siteDraft.operationsEn || ''} onChange={(e) => setSiteDraft({ ...siteDraft, operationsEn: e.target.value })} className={inputCls} />
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <h3 className="text-[16px] font-bold text-[#024523] border-b border-slate-100 pb-2">
                    ২. হিরো ব্যানার (প্রথম স্লাইড)
                  </h3>
                  <div className="grid sm:grid-cols-2 gap-3">
                    <div>
                      <label className="text-[12px] font-semibold text-slate-600">ব্যাজ লেখা (বাংলা)</label>
                      <input value={siteDraft.heroBadgeBn || ''} onChange={(e) => setSiteDraft({ ...siteDraft, heroBadgeBn: e.target.value })} className={inputCls} />
                    </div>
                    <div>
                      <label className="text-[12px] font-semibold text-slate-600">Badge (EN)</label>
                      <input value={siteDraft.heroBadgeEn || ''} onChange={(e) => setSiteDraft({ ...siteDraft, heroBadgeEn: e.target.value })} className={inputCls} />
                    </div>
                    <div>
                      <label className="text-[12px] font-semibold text-slate-600">শিরোনাম অংশ ১ (বাংলা)</label>
                      <input value={siteDraft.heroTitle1Bn || ''} onChange={(e) => setSiteDraft({ ...siteDraft, heroTitle1Bn: e.target.value })} className={inputCls} />
                    </div>
                    <div>
                      <label className="text-[12px] font-semibold text-slate-600">শিরোনাম অংশ ২ - গোল্ডেন (বাংলা)</label>
                      <input value={siteDraft.heroTitle2Bn || ''} onChange={(e) => setSiteDraft({ ...siteDraft, heroTitle2Bn: e.target.value })} className={inputCls} />
                    </div>
                    <div>
                      <label className="text-[12px] font-semibold text-slate-600">Headline Part 1 (EN)</label>
                      <input value={siteDraft.heroTitle1En || ''} onChange={(e) => setSiteDraft({ ...siteDraft, heroTitle1En: e.target.value })} className={inputCls} />
                    </div>
                    <div>
                      <label className="text-[12px] font-semibold text-slate-600">Headline Part 2 (EN)</label>
                      <input value={siteDraft.heroTitle2En || ''} onChange={(e) => setSiteDraft({ ...siteDraft, heroTitle2En: e.target.value })} className={inputCls} />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="text-[12px] font-semibold text-slate-600">সাবটাইটেল (বাংলা)</label>
                      <textarea rows={2} value={siteDraft.heroSubtitleBn || ''} onChange={(e) => setSiteDraft({ ...siteDraft, heroSubtitleBn: e.target.value })} className={inputCls} />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="text-[12px] font-semibold text-slate-600">Subtitle (EN)</label>
                      <textarea rows={2} value={siteDraft.heroSubtitleEn || ''} onChange={(e) => setSiteDraft({ ...siteDraft, heroSubtitleEn: e.target.value })} className={inputCls} />
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <h3 className="text-[16px] font-bold text-[#024523] border-b border-slate-100 pb-2">
                    ৩. ৪টি পরিসংখ্যান (KPI) কার্ড
                  </h3>
                  <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
                    {[1, 2, 3, 4].map((num) => (
                      <div key={num} className="p-3 rounded-xl bg-[#f5f9f6] border border-emerald-900/10 space-y-2">
                        <p className="text-[12px] font-bold text-[#036635]">কার্ড {num}</p>
                        <input
                          value={String(siteDraft[`stat${num}Value` as keyof SiteSettings] || '')}
                          onChange={(e) => setSiteDraft({ ...siteDraft, [`stat${num}Value`]: e.target.value })}
                          placeholder="মান (যেমন: ২৫+ দেশ)"
                          className={inputCls}
                        />
                        <input
                          value={String(siteDraft[`stat${num}LabelBn` as keyof SiteSettings] || '')}
                          onChange={(e) => setSiteDraft({ ...siteDraft, [`stat${num}LabelBn`]: e.target.value })}
                          placeholder="লেবেল (বাংলা)"
                          className={inputCls}
                        />
                        <input
                          value={String(siteDraft[`stat${num}LabelEn` as keyof SiteSettings] || '')}
                          onChange={(e) => setSiteDraft({ ...siteDraft, [`stat${num}LabelEn`]: e.target.value })}
                          placeholder="Label (EN)"
                          className={inputCls}
                        />
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-3">
                  <h3 className="text-[16px] font-bold text-[#024523] border-b border-slate-100 pb-2">
                    ৪. পরিচিতি (About) ও ফুটার সেকশন
                  </h3>
                  <div className="grid sm:grid-cols-2 gap-3">
                    <div>
                      <label className="text-[12px] font-semibold text-slate-600">পরিচিতি কিকার (বাংলা)</label>
                      <input value={siteDraft.aboutKickerBn || ''} onChange={(e) => setSiteDraft({ ...siteDraft, aboutKickerBn: e.target.value })} className={inputCls} />
                    </div>
                    <div>
                      <label className="text-[12px] font-semibold text-slate-600">About Kicker (EN)</label>
                      <input value={siteDraft.aboutKickerEn || ''} onChange={(e) => setSiteDraft({ ...siteDraft, aboutKickerEn: e.target.value })} className={inputCls} />
                    </div>
                    <div>
                      <label className="text-[12px] font-semibold text-slate-600">পরিচিতি শিরোনাম (বাংলা)</label>
                      <input value={siteDraft.aboutTitleBn || ''} onChange={(e) => setSiteDraft({ ...siteDraft, aboutTitleBn: e.target.value })} className={inputCls} />
                    </div>
                    <div>
                      <label className="text-[12px] font-semibold text-slate-600">About Title (EN)</label>
                      <input value={siteDraft.aboutTitleEn || ''} onChange={(e) => setSiteDraft({ ...siteDraft, aboutTitleEn: e.target.value })} className={inputCls} />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="text-[12px] font-semibold text-slate-600">পরিচিতি বিবরণ (বাংলা)</label>
                      <textarea rows={3} value={siteDraft.aboutBodyBn || ''} onChange={(e) => setSiteDraft({ ...siteDraft, aboutBodyBn: e.target.value })} className={inputCls} />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="text-[12px] font-semibold text-slate-600">About Body (EN)</label>
                      <textarea rows={3} value={siteDraft.aboutBodyEn || ''} onChange={(e) => setSiteDraft({ ...siteDraft, aboutBodyEn: e.target.value })} className={inputCls} />
                    </div>
                    <div>
                      <label className="text-[12px] font-semibold text-slate-600">ফুটার নোট (বাংলা)</label>
                      <input value={siteDraft.footerNoteBn || ''} onChange={(e) => setSiteDraft({ ...siteDraft, footerNoteBn: e.target.value })} className={inputCls} />
                    </div>
                    <div>
                      <label className="text-[12px] font-semibold text-slate-600">Footer Note (EN)</label>
                      <input value={siteDraft.footerNoteEn || ''} onChange={(e) => setSiteDraft({ ...siteDraft, footerNoteEn: e.target.value })} className={inputCls} />
                    </div>
                    <div>
                      <label className="text-[12px] font-semibold text-slate-600">কপিরাইট (বাংলা)</label>
                      <input value={siteDraft.copyrightBn || ''} onChange={(e) => setSiteDraft({ ...siteDraft, copyrightBn: e.target.value })} className={inputCls} />
                    </div>
                    <div>
                      <label className="text-[12px] font-semibold text-slate-600">Copyright (EN)</label>
                      <input value={siteDraft.copyrightEn || ''} onChange={(e) => setSiteDraft({ ...siteDraft, copyrightEn: e.target.value })} className={inputCls} />
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="border-b border-slate-100 pb-2">
                    <h3 className="text-[16px] font-bold text-[#024523]">
                      ৫. প্রতিষ্ঠাতা ও পরিচালক (শিক্ষক প্যানেলের শুরুতে বিশেষ কার্ড)
                    </h3>
                    <p className="text-[12px] text-slate-500 mt-0.5">
                      নাম বসিয়ে সংরক্ষণ করলেই শিক্ষক প্যানেলের শুরুতে মর্যাদাপূর্ণ বিশেষ কার্ডটি দেখাবে। নাম খালি রাখলে কার্ডটি লুকানো থাকবে।
                    </p>
                  </div>
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    <div>
                      <label className="text-[12px] font-semibold text-slate-600">নাম (বাংলা)</label>
                      <input
                        maxLength={120}
                        placeholder="যেমন: হাফেজ মাওলানা ..."
                        value={siteDraft.founderNameBn || ''}
                        onChange={(e) => setSiteDraft({ ...siteDraft, founderNameBn: e.target.value })}
                        className={inputCls}
                      />
                    </div>
                    <div>
                      <label className="text-[12px] font-semibold text-slate-600">Name (English)</label>
                      <input
                        maxLength={120}
                        placeholder="e.g. Hafiz Mawlana ..."
                        value={siteDraft.founderNameEn || ''}
                        onChange={(e) => setSiteDraft({ ...siteDraft, founderNameEn: e.target.value })}
                        className={inputCls}
                      />
                    </div>
                    <div>
                      <label className="text-[12px] font-semibold text-slate-600">আদ্যক্ষর (বাংলা, ঐচ্ছিক)</label>
                      <input
                        maxLength={12}
                        placeholder="যেমন: হা"
                        value={siteDraft.founderInitialsBn || ''}
                        onChange={(e) => setSiteDraft({ ...siteDraft, founderInitialsBn: e.target.value })}
                        className={inputCls}
                      />
                    </div>
                    <div>
                      <label className="text-[12px] font-semibold text-slate-600">পদবি (বাংলা)</label>
                      <input
                        maxLength={160}
                        placeholder="প্রতিষ্ঠাতা ও পরিচালক"
                        value={siteDraft.founderTitleBn || ''}
                        onChange={(e) => setSiteDraft({ ...siteDraft, founderTitleBn: e.target.value })}
                        className={inputCls}
                      />
                    </div>
                    <div>
                      <label className="text-[12px] font-semibold text-slate-600">Title / Designation (EN)</label>
                      <input
                        maxLength={160}
                        placeholder="Founder & Director"
                        value={siteDraft.founderTitleEn || ''}
                        onChange={(e) => setSiteDraft({ ...siteDraft, founderTitleEn: e.target.value })}
                        className={inputCls}
                      />
                    </div>
                    <div>
                      <label className="text-[12px] font-semibold text-slate-600">Initials (EN, optional)</label>
                      <input
                        maxLength={12}
                        placeholder="e.g. HM"
                        value={siteDraft.founderInitialsEn || ''}
                        onChange={(e) => setSiteDraft({ ...siteDraft, founderInitialsEn: e.target.value })}
                        className={inputCls}
                      />
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-gradient-to-r from-[#024d27] to-[#036635] text-white font-bold text-[14.5px] shadow-sm cursor-pointer disabled:opacity-60"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#f5cb4f]" />
                  সকল সেটিংস সংরক্ষণ করুন
                </button>
              </form>
            )}

            {/* 6. COURSES */}
            {activeTab === 'courses' && (
              <div className="space-y-6">
                <form
                  onSubmit={handleSaveCourse}
                  className="bg-white rounded-2xl p-6 border border-emerald-900/12 space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="text-[17px] font-bold text-[#102319]">
                      {editingCourse ? 'কোর্স সম্পাদনা করুন' : 'নতুন কোর্স যুক্ত করুন'}
                    </h3>
                    {editingCourse && (
                      <button type="button" onClick={resetCourseForm} className="text-[12.5px] font-bold text-[#a80c24] cursor-pointer">
                        বাতিল করুন
                      </button>
                    )}
                  </div>
                  <div className="grid sm:grid-cols-2 gap-3">
                    <input required value={courseTitleBn} onChange={(e) => setCourseTitleBn(e.target.value)} placeholder="কোর্সের নাম (বাংলা) *" className={inputCls} />
                    <input value={courseTitleEn} onChange={(e) => setCourseTitleEn(e.target.value)} placeholder="Course Title (English)" className={inputCls} />
                    <select value={courseCategory} onChange={(e) => setCourseCategory(e.target.value as CourseCategory)} className={inputCls}>
                      <option value="noorani">নূরানী ও কায়দা</option>
                      <option value="nazera">নাজেরা</option>
                      <option value="tajweed">তাজবীদ</option>
                      <option value="hifz">হিফজুল কুরআন</option>
                      <option value="masail">মাসায়েল ও বোনদের ব্যাচ</option>
                    </select>
                    <select value={courseBatchType} onChange={(e) => setCourseBatchType(e.target.value as BatchType)} className={inputCls}>
                      <option value="all">সকল বয়স</option>
                      <option value="kids">শিশু-কিশোর</option>
                      <option value="male">ছেলে / ভাইদের ব্যাচ</option>
                      <option value="female">মেয়ে / বোনদের ব্যাচ</option>
                    </select>
                    <input value={courseDuration} onChange={(e) => setCourseDuration(e.target.value)} placeholder="মেয়াদ (যেমন: ৩ মাস)" className={inputCls} />
                    <input value={courseFee} onChange={(e) => setCourseFee(e.target.value)} placeholder="মাসিক হাদিয়া" className={inputCls} />
                    <input value={courseSchedule} onChange={(e) => setCourseSchedule(e.target.value)} placeholder="সময়সূচি" className={inputCls} />
                    <input value={courseInstructor} onChange={(e) => setCourseInstructor(e.target.value)} placeholder="শিক্ষক / মুয়াল্লিমা" className={inputCls} />
                  </div>
                  <textarea required rows={2} value={courseDescBn} onChange={(e) => setCourseDescBn(e.target.value)} placeholder="কোর্সের বিবরণ (বাংলা) *" className={inputCls} />
                  <textarea rows={2} value={courseDescEn} onChange={(e) => setCourseDescEn(e.target.value)} placeholder="Course Description (English)" className={inputCls} />
                  <label className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-slate-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={courseFeatured}
                      onChange={(e) => setCourseFeatured(e.target.checked)}
                      className="w-4 h-4 accent-[#036635]"
                    />
                    জনপ্রিয় / ফিচার্ড কোর্স হিসেবে দেখান
                  </label>
                  <div>
                    <button type="submit" className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#036635] text-white text-[14px] font-bold cursor-pointer">
                      <CheckCircle2 className="w-4 h-4" />
                      {editingCourse ? 'কোর্স আপডেট করুন' : 'কোর্স প্রকাশ করুন'}
                    </button>
                  </div>
                </form>

                <div className="grid md:grid-cols-2 gap-3.5">
                  {courses.map((c) => (
                    <div key={c.id} className="bg-white rounded-xl p-4 border border-emerald-900/12 flex items-start justify-between gap-3">
                      <div>
                        <p className="font-bold text-[#102319]">{c.titleBn}</p>
                        <p className="text-[12.5px] text-slate-500 mt-0.5">
                          {c.duration} · {c.batchType} · {c.instructor}
                        </p>
                      </div>
                      <div className="flex items-center shrink-0">
                        <button type="button" onClick={() => startEditCourse(c)} className="p-2 rounded-lg text-[#036635] hover:bg-[#036635]/10 cursor-pointer">
                          <Edit3 className="w-4 h-4" />
                        </button>
                        {!c.isStarter && renderDeleteButton(`course-${c.id}`, () => handleDeleteCourse(c.id))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 7. LIVE CLASSES */}
            {activeTab === 'classes' && (
              <div className="space-y-6">
                <form
                  onSubmit={handleSaveClass}
                  className="bg-white rounded-2xl p-6 border border-emerald-900/12 space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="text-[17px] font-bold text-[#102319]">
                      {editingClass ? 'লাইভ ক্লাস সম্পাদনা' : 'নতুন লাইভ ক্লাস যুক্ত করুন'}
                    </h3>
                    {editingClass && (
                      <button type="button" onClick={resetClassForm} className="text-[12.5px] font-bold text-[#a80c24] cursor-pointer">
                        বাতিল করুন
                      </button>
                    )}
                  </div>
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    <input required value={clsTitleBn} onChange={(e) => setClsTitleBn(e.target.value)} placeholder="ক্লাসের শিরোনাম (বাংলা) *" className={inputCls} />
                    <input value={clsTitleEn} onChange={(e) => setClsTitleEn(e.target.value)} placeholder="Class Title (English)" className={inputCls} />
                    <select value={clsCourseId} onChange={(e) => setClsCourseId(e.target.value)} className={inputCls}>
                      {courses.map((c) => (
                        <option key={c.id} value={c.id}>{c.titleBn}</option>
                      ))}
                    </select>
                    <input value={clsInstructor} onChange={(e) => setClsInstructor(e.target.value)} placeholder="শিক্ষক" className={inputCls} />
                    <select value={clsDay} onChange={(e) => setClsDay(e.target.value as DayOfWeek)} className={inputCls}>
                      {(['sat', 'sun', 'mon', 'tue', 'wed', 'thu', 'fri'] as DayOfWeek[]).map((d) => (
                        <option key={d} value={d}>{DAY_LABELS[d].bn}</option>
                      ))}
                    </select>
                    <input value={clsTime} onChange={(e) => setClsTime(e.target.value)} placeholder="সময় BST (যেমন: 20:00)" className={inputCls} />
                    <input type="number" min={15} max={240} value={clsDuration} onChange={(e) => setClsDuration(e.target.value)} placeholder="সময়কাল (মিনিট)" className={inputCls} />
                    <input value={clsBatch} onChange={(e) => setClsBatch(e.target.value)} placeholder="ব্যাচ নাম" className={inputCls} />
                    <input value={clsSurah} onChange={(e) => setClsSurah(e.target.value)} placeholder="সূরা রেফারেন্স" className={inputCls} />
                    <input value={clsTopic} onChange={(e) => setClsTopic(e.target.value)} placeholder="আলোচ্য বিষয়" className={inputCls} />
                    <input value={clsUrl} onChange={(e) => setClsUrl(e.target.value)} placeholder="মিটিং লিংক (Google Meet / Zoom)" className={inputCls} />
                    <select value={clsStatus} onChange={(e) => setClsStatus(e.target.value as ClassStatus)} className={inputCls}>
                      <option value="scheduled">নির্ধারিত (Scheduled)</option>
                      <option value="live">চলমান (Live)</option>
                      <option value="completed">সম্পন্ন (Completed)</option>
                    </select>
                  </div>
                  <button type="submit" className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#036635] text-white text-[14px] font-bold cursor-pointer">
                    <CheckCircle2 className="w-4 h-4" />
                    {editingClass ? 'ক্লাস আপডেট করুন' : 'লাইভ ক্লাস যুক্ত করুন'}
                  </button>
                </form>

                <div className="space-y-3">
                  {liveClasses.map((cls) => (
                    <div key={cls.id} className="bg-white rounded-xl p-4 border border-emerald-900/12 flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <p className="font-bold text-[#102319]">{cls.titleBn}</p>
                          <span
                            className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${
                              cls.status === 'live'
                                ? 'bg-[#a80c24] text-white'
                                : cls.status === 'completed'
                                ? 'bg-slate-200 text-slate-700'
                                : 'bg-[#036635]/12 text-[#036635]'
                            }`}
                          >
                            {cls.status === 'live' ? 'চলমান (Live)' : cls.status === 'completed' ? 'সম্পন্ন' : 'নির্ধারিত'}
                          </span>
                        </div>
                        <p className="text-[12.5px] text-slate-500">
                          {DAY_LABELS[cls.dayOfWeek].bn} · {cls.timeBst} BST · {cls.instructor}
                        </p>
                      </div>
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            handleQuickClassStatus(cls, cls.status === 'live' ? 'scheduled' : 'live')
                          }
                          className={`px-3 py-1.5 rounded-full text-[12px] font-bold cursor-pointer ${
                            cls.status === 'live'
                              ? 'bg-[#a80c24] text-white'
                              : 'bg-[#036635]/10 text-[#036635]'
                          }`}
                        >
                          {cls.status === 'live' ? 'লাইভ বন্ধ করুন' : 'লাইভ শুরু করুন'}
                        </button>
                        {cls.status !== 'completed' && (
                          <button
                            type="button"
                            onClick={() => handleQuickClassStatus(cls, 'completed')}
                            className="px-3 py-1.5 rounded-full border border-slate-200 text-slate-700 hover:border-[#036635] text-[12px] font-semibold cursor-pointer"
                          >
                            সম্পন্ন
                          </button>
                        )}
                        <button type="button" onClick={() => startEditClass(cls)} className="p-2 rounded-lg text-[#036635] hover:bg-[#036635]/10 cursor-pointer">
                          <Edit3 className="w-4 h-4" />
                        </button>
                        {!cls.isStarter && renderDeleteButton(`cls-${cls.id}`, () => handleDeleteClass(cls.id))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 8. NOTICES */}
            {activeTab === 'notices' && (
              <div className="space-y-6">
                <form
                  onSubmit={handleSaveNotice}
                  className="bg-white rounded-2xl p-6 border border-emerald-900/12 space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="text-[17px] font-bold text-[#102319]">
                      {editingNotice ? 'নোটিশ সম্পাদনা' : 'নতুন নোটিশ প্রকাশ করুন'}
                    </h3>
                    {editingNotice && (
                      <button type="button" onClick={resetNoticeForm} className="text-[12.5px] font-bold text-[#a80c24] cursor-pointer">
                        বাতিল করুন
                      </button>
                    )}
                  </div>
                  <div className="grid sm:grid-cols-2 gap-3">
                    <input required value={noticeTitleBn} onChange={(e) => setNoticeTitleBn(e.target.value)} placeholder="নোটিশের শিরোনাম (বাংলা) *" className={inputCls} />
                    <input value={noticeTitleEn} onChange={(e) => setNoticeTitleEn(e.target.value)} placeholder="Notice Title (English)" className={inputCls} />
                    <select value={noticeCategory} onChange={(e) => setNoticeCategory(e.target.value as NoticeCategory)} className={inputCls}>
                      <option value="urgent">জরুরি ঘোষণা</option>
                      <option value="admission">ভর্তি সংক্রান্ত</option>
                      <option value="routine">রুটিন ও সময়সূচি</option>
                      <option value="exam">পরীক্ষা ও মূল্যায়ন</option>
                      <option value="general">সাধারণ নোটিশ</option>
                    </select>
                    <input value={noticeDateLabel} onChange={(e) => setNoticeDateLabel(e.target.value)} placeholder="তারিখ লেবেল" className={inputCls} />
                  </div>
                  <textarea required rows={3} value={noticeContentBn} onChange={(e) => setNoticeContentBn(e.target.value)} placeholder="বিস্তারিত নোটিশ (বাংলা) *" className={inputCls} />
                  <textarea rows={2} value={noticeContentEn} onChange={(e) => setNoticeContentEn(e.target.value)} placeholder="Notice Content (English)" className={inputCls} />
                  <label className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-slate-700">
                    <input type="checkbox" checked={noticeUrgent} onChange={(e) => setNoticeUrgent(e.target.checked)} className="w-4 h-4 accent-[#a80c24]" />
                    উপরের জরুরি টিকার বারে (Ticker) দেখান
                  </label>
                  <div>
                    <button type="submit" className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#a80c24] text-white text-[14px] font-bold cursor-pointer">
                      <Bell className="w-4 h-4" />
                      {editingNotice ? 'নোটিশ আপডেট করুন' : 'নোটিশ প্রকাশ করুন'}
                    </button>
                  </div>
                </form>

                <div className="space-y-3">
                  {notices.map((n) => (
                    <div key={n.id} className="bg-white rounded-xl p-4 border border-emerald-900/12 flex items-start justify-between gap-3">
                      <div>
                        <p className="font-bold text-[#102319]">{n.titleBn}</p>
                        <p className="text-[12px] text-slate-500 mt-0.5">
                          {n.dateLabel} · {n.category} {n.isUrgent ? '· টিকারে সক্রিয়' : ''}
                        </p>
                      </div>
                      <div className="flex items-center shrink-0">
                        <button type="button" onClick={() => startEditNotice(n)} className="p-2 rounded-lg text-[#036635] hover:bg-[#036635]/10 cursor-pointer">
                          <Edit3 className="w-4 h-4" />
                        </button>
                        {!n.isStarter && renderDeleteButton(`notice-${n.id}`, () => handleDeleteNotice(n.id))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 9. TEACHERS */}
            {activeTab === 'teachers' && (
              <div className="space-y-6">
                <form
                  onSubmit={handleSaveTeacher}
                  className="bg-white rounded-2xl p-6 border border-emerald-900/12 space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="text-[17px] font-bold text-[#102319]">
                      {editingTeacher ? 'শিক্ষক তথ্য সম্পাদনা' : 'নতুন শিক্ষক যুক্ত করুন'}
                    </h3>
                    {editingTeacher && (
                      <button type="button" onClick={resetTeacherForm} className="text-[12.5px] font-bold text-[#a80c24] cursor-pointer">
                        বাতিল করুন
                      </button>
                    )}
                  </div>
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    <input required value={tNameBn} onChange={(e) => setTNameBn(e.target.value)} placeholder="নাম (বাংলা) *" className={inputCls} />
                    <input value={tNameEn} onChange={(e) => setTNameEn(e.target.value)} placeholder="Name (English)" className={inputCls} />
                    <input type="number" min={0} value={tOrder} onChange={(e) => setTOrder(e.target.value)} placeholder="ক্রম (Order)" className={inputCls} />
                    <input value={tInitialsBn} onChange={(e) => setTInitialsBn(e.target.value)} placeholder="সংক্ষিপ্ত (যেমন: হা)" className={inputCls} />
                    <input value={tInitialsEn} onChange={(e) => setTInitialsEn(e.target.value)} placeholder="Initials (e.g. HA)" className={inputCls} />
                    <input required value={tRoleBn} onChange={(e) => setTRoleBn(e.target.value)} placeholder="পদবি (বাংলা) *" className={inputCls} />
                    <input value={tRoleEn} onChange={(e) => setTRoleEn(e.target.value)} placeholder="Role (English)" className={inputCls} />
                    <input value={tMetaBn} onChange={(e) => setTMetaBn(e.target.value)} placeholder="অভিজ্ঞতা (বাংলা)" className={inputCls} />
                    <input value={tMetaEn} onChange={(e) => setTMetaEn(e.target.value)} placeholder="Experience (EN)" className={inputCls} />
                    <input value={tSpecBn} onChange={(e) => setTSpecBn(e.target.value)} placeholder="বিশেষজ্ঞতা (বাংলা)" className={inputCls} />
                    <input value={tSpecEn} onChange={(e) => setTSpecEn(e.target.value)} placeholder="Specialty (EN)" className={inputCls} />
                  </div>
                  <button type="submit" className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#036635] text-white text-[14px] font-bold cursor-pointer">
                    <CheckCircle2 className="w-4 h-4" />
                    {editingTeacher ? 'আপডেট করুন' : 'শিক্ষক যুক্ত করুন'}
                  </button>
                </form>

                <div className="grid md:grid-cols-2 gap-3.5">
                  {teachers.map((t) => (
                    <div key={t.id} className="bg-white rounded-xl p-4 border border-emerald-900/12 flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="w-11 h-11 rounded-full bg-[#036635] text-[#f5cb4f] font-bold flex items-center justify-center shrink-0">
                          {t.initialsBn}
                        </div>
                        <div>
                          <p className="font-bold text-[#102319]">{t.nameBn}</p>
                          <p className="text-[12.5px] text-[#036635]">{t.roleBn}</p>
                        </div>
                      </div>
                      <div className="flex items-center shrink-0">
                        <button type="button" onClick={() => startEditTeacher(t)} className="p-2 rounded-lg text-[#036635] hover:bg-[#036635]/10 cursor-pointer">
                          <Edit3 className="w-4 h-4" />
                        </button>
                        {!t.isStarter && renderDeleteButton(`teacher-${t.id}`, () => handleDeleteTeacher(t.id))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 10. TESTIMONIALS */}
            {activeTab === 'testimonials' && (
              <div className="space-y-6">
                <form
                  onSubmit={handleSaveTesti}
                  className="bg-white rounded-2xl p-6 border border-emerald-900/12 space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="text-[17px] font-bold text-[#102319]">
                      {editingTesti ? 'মতামত সম্পাদনা' : 'নতুন মতামত যুক্ত করুন'}
                    </h3>
                    {editingTesti && (
                      <button type="button" onClick={resetTestiForm} className="text-[12.5px] font-bold text-[#a80c24] cursor-pointer">
                        বাতিল করুন
                      </button>
                    )}
                  </div>
                  <div className="grid sm:grid-cols-2 gap-3">
                    <input required value={tmAuthorBn} onChange={(e) => setTmAuthorBn(e.target.value)} placeholder="নাম (বাংলা) *" className={inputCls} />
                    <input value={tmAuthorEn} onChange={(e) => setTmAuthorEn(e.target.value)} placeholder="Author Name (EN)" className={inputCls} />
                    <input value={tmRoleBn} onChange={(e) => setTmRoleBn(e.target.value)} placeholder="পরিচয় / শহর (বাংলা)" className={inputCls} />
                    <input value={tmRoleEn} onChange={(e) => setTmRoleEn(e.target.value)} placeholder="Role / City (EN)" className={inputCls} />
                  </div>
                  <textarea required rows={2} value={tmQuoteBn} onChange={(e) => setTmQuoteBn(e.target.value)} placeholder="মতামত (বাংলা) *" className={inputCls} />
                  <textarea rows={2} value={tmQuoteEn} onChange={(e) => setTmQuoteEn(e.target.value)} placeholder="Quote (English)" className={inputCls} />
                  <div className="flex items-center gap-3">
                    <input type="number" min={0} value={tmOrder} onChange={(e) => setTmOrder(e.target.value)} placeholder="ক্রম" className={`${inputCls} w-28`} />
                    <button type="submit" className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#036635] text-white text-[14px] font-bold cursor-pointer">
                      <CheckCircle2 className="w-4 h-4" />
                      {editingTesti ? 'আপডেট করুন' : 'মতামত যুক্ত করুন'}
                    </button>
                  </div>
                </form>

                <div className="grid md:grid-cols-2 gap-3.5">
                  {testimonials.map((tm) => (
                    <div key={tm.id} className="bg-white rounded-xl p-4 border border-emerald-900/12 flex items-start justify-between gap-3">
                      <div>
                        <p className="text-[13px] text-slate-600 line-clamp-2">“{tm.quoteBn}”</p>
                        <p className="font-bold text-[#102319] mt-2 text-[13.5px]">{tm.authorBn}</p>
                        <p className="text-[12px] text-[#036635]">{tm.roleBn}</p>
                      </div>
                      <div className="flex items-center shrink-0">
                        <button type="button" onClick={() => startEditTesti(tm)} className="p-2 rounded-lg text-[#036635] hover:bg-[#036635]/10 cursor-pointer">
                          <Edit3 className="w-4 h-4" />
                        </button>
                        {!tm.isStarter && renderDeleteButton(`tm-${tm.id}`, () => handleDeleteTesti(tm.id))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 11. FAQs */}
            {activeTab === 'faqs' && (
              <div className="space-y-6">
                <form
                  onSubmit={handleSaveFaq}
                  className="bg-white rounded-2xl p-6 border border-emerald-900/12 space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="text-[17px] font-bold text-[#102319]">
                      {editingFaq ? 'প্রশ্নোত্তর সম্পাদনা' : 'নতুন প্রশ্নোত্তর (FAQ) যুক্ত করুন'}
                    </h3>
                    {editingFaq && (
                      <button type="button" onClick={resetFaqForm} className="text-[12.5px] font-bold text-[#a80c24] cursor-pointer">
                        বাতিল করুন
                      </button>
                    )}
                  </div>
                  <div className="grid sm:grid-cols-2 gap-3">
                    <input required value={faqQBn} onChange={(e) => setFaqQBn(e.target.value)} placeholder="প্রশ্ন (বাংলা) *" className={inputCls} />
                    <input value={faqQEn} onChange={(e) => setFaqQEn(e.target.value)} placeholder="Question (English)" className={inputCls} />
                  </div>
                  <textarea required rows={2} value={faqABn} onChange={(e) => setFaqABn(e.target.value)} placeholder="উত্তর (বাংলা) *" className={inputCls} />
                  <textarea rows={2} value={faqAEn} onChange={(e) => setFaqAEn(e.target.value)} placeholder="Answer (English)" className={inputCls} />
                  <div className="flex items-center gap-3">
                    <input type="number" min={0} value={faqOrder} onChange={(e) => setFaqOrder(e.target.value)} placeholder="ক্রম" className={`${inputCls} w-28`} />
                    <button type="submit" className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#036635] text-white text-[14px] font-bold cursor-pointer">
                      <CheckCircle2 className="w-4 h-4" />
                      {editingFaq ? 'আপডেট করুন' : 'প্রশ্নোত্তর যুক্ত করুন'}
                    </button>
                  </div>
                </form>

                <div className="space-y-3">
                  {faqs.map((fq) => (
                    <div key={fq.id} className="bg-white rounded-xl p-4 border border-emerald-900/12 flex items-start justify-between gap-3">
                      <div>
                        <p className="font-bold text-[#102319]">{fq.questionBn}</p>
                        <p className="text-[12.5px] text-slate-600 mt-1 line-clamp-2">{fq.answerBn}</p>
                      </div>
                      <div className="flex items-center shrink-0">
                        <button type="button" onClick={() => startEditFaq(fq)} className="p-2 rounded-lg text-[#036635] hover:bg-[#036635]/10 cursor-pointer">
                          <Edit3 className="w-4 h-4" />
                        </button>
                        {!fq.isStarter && renderDeleteButton(`faq-${fq.id}`, () => handleDeleteFaq(fq.id))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 12. INQUIRIES / MESSAGES */}
            {activeTab === 'inquiries' && (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2.5">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {(['all', 'open', 'resolved'] as const).map((status) => (
                      <button
                        key={status}
                        type="button"
                        onClick={() => setInquiryFilter(status)}
                        className={`px-3.5 py-1.5 rounded-full text-[12.5px] font-bold cursor-pointer ${
                          inquiryFilter === status
                            ? 'bg-[#064E3B] text-white'
                            : 'bg-white text-[#25352E] border border-slate-200'
                        }`}
                      >
                        {status === 'all'
                          ? isEn ? 'All' : 'সব'
                          : status === 'open'
                          ? isEn ? 'Open' : 'নতুন / খোলা'
                          : isEn ? 'Resolved' : 'সমাধানকৃত'}
                      </button>
                    ))}
                  </div>
                  <div className="relative w-full sm:w-64">
                    <Search className="w-3.5 h-3.5 text-[#064E3B] absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      value={inquirySearch}
                      onChange={(e) => setInquirySearch(e.target.value)}
                      placeholder={isEn ? 'Search messages...' : 'বার্তা খুঁজুন...'}
                      className="w-full pl-8 pr-3 py-1.5 rounded-full bg-white border border-slate-200 focus:border-[#064E3B] focus:outline-none text-[12.5px]"
                    />
                  </div>
                </div>

                {filteredInquiries.length === 0 ? (
                  <div className="bg-white rounded-xl p-8 text-center text-slate-500 border border-emerald-900/10">
                    কোনো যোগাযোগ বার্তা পাওয়া যায়নি।
                  </div>
                ) : (
                  filteredInquiries.map((inq) => (
                    <div key={inq.id} className="bg-white rounded-2xl p-5 border border-emerald-900/12 space-y-3">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <div className="flex items-center gap-2">
                            <p className="font-bold text-[16px] text-[#102319]">{inq.name}</p>
                            <span
                              className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                                inq.status === 'resolved'
                                  ? 'bg-[#036635]/12 text-[#036635]'
                                  : 'bg-[#ebb834]/30 text-[#6b4f06]'
                              }`}
                            >
                              {inq.status === 'resolved' ? 'সমাধানকৃত' : 'খোলা'}
                            </span>
                          </div>
                          <p className="text-[12.5px] text-slate-500 mt-0.5">
                            {inq.email} {inq.phone ? `· ${inq.phone}` : ''}
                          </p>
                          <p className="text-[14px] text-slate-700 mt-2 leading-relaxed">
                            {inq.message}
                          </p>
                        </div>
                        {renderDeleteButton(`inq-${inq.id}`, () => handleDeleteInquiry(inq.id))}
                      </div>
                      <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100">
                        <button
                          type="button"
                          onClick={() => handleToggleInquiryStatus(inq)}
                          className="px-3.5 py-1.5 rounded-full bg-[#036635] text-white text-[12px] font-bold cursor-pointer"
                        >
                          {inq.status === 'resolved' ? 'পুনরায় খুলুন' : 'সমাধানকৃত চিহ্নিত করুন'}
                        </button>
                        <a
                          href={`mailto:${inq.email.replace(/[\r\n?#&\s]/g, '')}`}
                          className="px-3.5 py-1.5 rounded-full border border-emerald-900/20 text-[12px] font-semibold text-[#102319]"
                        >
                          ইমেইল উত্তর
                        </a>
                        {inq.phone && inq.phone.replace(/[^0-9]/g, '').length >= 6 && (
                          <a
                            href={`https://wa.me/${inq.phone.replace(/[^0-9]/g, '')}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-3.5 py-1.5 rounded-full bg-[#1b8f4c] text-white text-[12px] font-bold"
                          >
                            WhatsApp
                          </a>
                        )}
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}

            {/* ==================== FEE PACKAGES ==================== */}
            {activeTab === 'packages' && (
              <div className="grid xl:grid-cols-12 gap-5 items-start">
                <form
                  onSubmit={handleSavePkg}
                  className="xl:col-span-5 bg-white rounded-2xl p-5 border border-emerald-900/12 border-t-[4px] border-t-[#ebb834] space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="text-[16px] font-bold text-[#102319]">
                      {editingPkg ? 'প্যাকেজ সম্পাদনা' : 'নতুন প্যাকেজ যুক্ত করুন'}
                    </h3>
                    {editingPkg && (
                      <button
                        type="button"
                        onClick={resetPkgForm}
                        className="text-[12px] font-semibold text-[#a80c24] cursor-pointer"
                      >
                        বাতিল
                      </button>
                    )}
                  </div>
                  <input required maxLength={140} value={pkgTitleBn} onChange={(e) => setPkgTitleBn(e.target.value)} placeholder="শিরোনাম (বাংলা) *" className={inputCls} />
                  <input maxLength={140} value={pkgTitleEn} onChange={(e) => setPkgTitleEn(e.target.value)} placeholder="Title (English)" className={inputCls} />
                  <input maxLength={240} value={pkgSubtitleBn} onChange={(e) => setPkgSubtitleBn(e.target.value)} placeholder="সাবটাইটেল (বাংলা)" className={inputCls} />
                  <input maxLength={240} value={pkgSubtitleEn} onChange={(e) => setPkgSubtitleEn(e.target.value)} placeholder="Subtitle (English)" className={inputCls} />
                  <div className="grid grid-cols-2 gap-2.5">
                    <input maxLength={80} value={pkgClassesBn} onChange={(e) => setPkgClassesBn(e.target.value)} placeholder="সপ্তাহে ক্লাস (বাংলা)" className={inputCls} />
                    <input maxLength={80} value={pkgClassesEn} onChange={(e) => setPkgClassesEn(e.target.value)} placeholder="Classes/wk (EN)" className={inputCls} />
                    <input maxLength={80} value={pkgDurationBn} onChange={(e) => setPkgDurationBn(e.target.value)} placeholder="সময়কাল (বাংলা)" className={inputCls} />
                    <input maxLength={80} value={pkgDurationEn} onChange={(e) => setPkgDurationEn(e.target.value)} placeholder="Duration (EN)" className={inputCls} />
                    <input maxLength={80} value={pkgHadiyaBn} onChange={(e) => setPkgHadiyaBn(e.target.value)} placeholder="হাদিয়া লেবেল (বাংলা)" className={inputCls} />
                    <input maxLength={80} value={pkgHadiyaEn} onChange={(e) => setPkgHadiyaEn(e.target.value)} placeholder="Hadiya label (EN)" className={inputCls} />
                  </div>
                  <textarea rows={3} value={pkgFeaturesBn} onChange={(e) => setPkgFeaturesBn(e.target.value)} placeholder="বৈশিষ্ট্যসমূহ বাংলায় (প্রতি লাইনে একটি, সর্বোচ্চ ১২টি)" className={inputCls} />
                  <textarea rows={3} value={pkgFeaturesEn} onChange={(e) => setPkgFeaturesEn(e.target.value)} placeholder="Features in English (one per line, max 12)" className={inputCls} />
                  <div className="flex items-center justify-between gap-3">
                    <label className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#102319] cursor-pointer">
                      <input type="checkbox" checked={pkgRecommended} onChange={(e) => setPkgRecommended(e.target.checked)} className="rounded accent-[#036635]" />
                      জনপ্রিয় / Recommended
                    </label>
                    <input type="number" min={0} max={500} value={pkgOrder} onChange={(e) => setPkgOrder(e.target.value)} placeholder="ক্রম" className="w-24 px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-[13px]" />
                  </div>
                  <button type="submit" className="w-full py-2.5 rounded-full bg-[#036635] hover:bg-[#024523] text-white font-bold text-[13.5px] cursor-pointer">
                    {editingPkg ? 'পরিবর্তন সংরক্ষণ করুন' : 'প্যাকেজ যুক্ত করুন'}
                  </button>
                </form>

                <div className="xl:col-span-7 space-y-3">
                  {packages.map((pkg) => (
                    <div key={pkg.id} className="bg-white rounded-2xl p-4 border border-emerald-900/12 flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <h4 className="font-bold text-[15.5px] text-[#102319]">{pkg.titleBn}</h4>
                          {pkg.recommended && (
                            <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-[#ebb834]/30 text-[#6b4f06]">
                              জনপ্রিয়
                            </span>
                          )}
                          <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-[#036635]/10 text-[#036635]">
                            {pkg.hadiyaLabelBn}
                          </span>
                        </div>
                        <p className="text-[12.5px] text-slate-500 mt-0.5">
                          {pkg.classesPerWeekBn} · {pkg.durationBn} · {pkg.featuresBn.length}টি সুবিধা
                        </p>
                      </div>
                      <div className="flex items-center gap-1 shrink-0">
                        <button type="button" onClick={() => startEditPkg(pkg)} className="p-2 rounded-lg text-[#036635] hover:bg-[#eef6f0] cursor-pointer" title="সম্পাদনা">
                          <Edit3 className="w-4 h-4" />
                        </button>
                        {renderDeleteButton(`pkg-${pkg.id}`, () => handleDeletePkg(pkg.id))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ==================== BLOG & ISLAMIC RESOURCES ==================== */}
            {activeTab === 'articles' && (
              <div className="grid xl:grid-cols-12 gap-5 items-start">
                <form
                  onSubmit={handleSaveArticle}
                  className="xl:col-span-5 bg-white rounded-2xl p-5 border border-emerald-900/12 border-t-[4px] border-t-[#036635] space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="text-[16px] font-bold text-[#102319]">
                      {editingArticle ? 'লেখা সম্পাদনা' : 'নতুন ব্লগ/রিসোর্স যুক্ত করুন'}
                    </h3>
                    {editingArticle && (
                      <button type="button" onClick={resetArticleForm} className="text-[12px] font-semibold text-[#a80c24] cursor-pointer">
                        বাতিল
                      </button>
                    )}
                  </div>
                  <input required maxLength={200} value={artTitleBn} onChange={(e) => setArtTitleBn(e.target.value)} placeholder="শিরোনাম (বাংলা) *" className={inputCls} />
                  <input maxLength={200} value={artTitleEn} onChange={(e) => setArtTitleEn(e.target.value)} placeholder="Title (English)" className={inputCls} />
                  <div className="grid grid-cols-2 gap-2.5">
                    <select value={artCategory} onChange={(e) => setArtCategory(e.target.value as ArticleCategory)} className={inputCls}>
                      <option value="tajweed">তাজবীদ গাইড</option>
                      <option value="article">প্রবন্ধ ও গাইড</option>
                      <option value="dua">দোয়া ও আমল</option>
                      <option value="masail">হিফজ ও মাসায়েল</option>
                    </select>
                    <input maxLength={60} value={artDateLabel} onChange={(e) => setArtDateLabel(e.target.value)} placeholder="তারিখ লেবেল" className={inputCls} />
                  </div>
                  <input maxLength={600} value={artArabicVerse} onChange={(e) => setArtArabicVerse(e.target.value)} placeholder="আরবি আয়াত/দোয়া (ঐচ্ছিক)" dir="rtl" className={`${inputCls} font-arabic text-[16px]`} />
                  <textarea required rows={2} maxLength={400} value={artExcerptBn} onChange={(e) => setArtExcerptBn(e.target.value)} placeholder="সংক্ষিপ্ত সারসংক্ষেপ (বাংলা) *" className={inputCls} />
                  <textarea rows={2} maxLength={400} value={artExcerptEn} onChange={(e) => setArtExcerptEn(e.target.value)} placeholder="Short excerpt (English)" className={inputCls} />
                  <textarea required rows={4} maxLength={8000} value={artBodyBn} onChange={(e) => setArtBodyBn(e.target.value)} placeholder="মূল লেখা (বাংলা) *" className={inputCls} />
                  <textarea rows={3} maxLength={8000} value={artBodyEn} onChange={(e) => setArtBodyEn(e.target.value)} placeholder="Full body (English)" className={inputCls} />
                  <div className="grid grid-cols-2 gap-2.5">
                    <input maxLength={120} value={artAuthorBn} onChange={(e) => setArtAuthorBn(e.target.value)} placeholder="লেখক (বাংলা)" className={inputCls} />
                    <input maxLength={120} value={artAuthorEn} onChange={(e) => setArtAuthorEn(e.target.value)} placeholder="Author (EN)" className={inputCls} />
                    <input maxLength={40} value={artReadTimeBn} onChange={(e) => setArtReadTimeBn(e.target.value)} placeholder="পড়ার সময় (বাংলা)" className={inputCls} />
                    <input maxLength={40} value={artReadTimeEn} onChange={(e) => setArtReadTimeEn(e.target.value)} placeholder="Read time (EN)" className={inputCls} />
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <label className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#102319] cursor-pointer">
                      <input type="checkbox" checked={artFeatured} onChange={(e) => setArtFeatured(e.target.checked)} className="rounded accent-[#036635]" />
                      ফিচার্ড লেখা
                    </label>
                    <input type="number" min={0} max={500} value={artOrder} onChange={(e) => setArtOrder(e.target.value)} placeholder="ক্রম" className="w-24 px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-[13px]" />
                  </div>
                  <button type="submit" className="w-full py-2.5 rounded-full bg-[#036635] hover:bg-[#024523] text-white font-bold text-[13.5px] cursor-pointer">
                    {editingArticle ? 'লেখা হালনাগাদ করুন' : 'লেখা প্রকাশ করুন'}
                  </button>
                </form>

                <div className="xl:col-span-7 space-y-3">
                  {articles.map((art) => (
                    <div key={art.id} className="bg-white rounded-2xl p-4 border border-emerald-900/12 flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-[11.5px] font-bold text-[#a80c24]">{art.category.toUpperCase()} · {art.dateLabel}</p>
                        <h4 className="font-bold text-[15.5px] text-[#102319] mt-0.5">{art.titleBn}</h4>
                        <p className="text-[12.5px] text-slate-600 line-clamp-2 mt-1">{art.excerptBn}</p>
                      </div>
                      <div className="flex items-center gap-1 shrink-0">
                        <button type="button" onClick={() => startEditArticle(art)} className="p-2 rounded-lg text-[#036635] hover:bg-[#eef6f0] cursor-pointer" title="সম্পাদনা">
                          <Edit3 className="w-4 h-4" />
                        </button>
                        {renderDeleteButton(`art-${art.id}`, () => handleDeleteArticle(art.id))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ==================== GALLERY ==================== */}
            {activeTab === 'gallery' && (
              <div className="grid xl:grid-cols-12 gap-5 items-start">
                <form
                  onSubmit={handleSaveGallery}
                  className="xl:col-span-5 bg-white rounded-2xl p-5 border border-emerald-900/12 border-t-[4px] border-t-[#ebb834] space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="text-[16px] font-bold text-[#102319]">
                      {editingGallery ? 'গ্যালারি সম্পাদনা' : 'নতুন ছবি/ভিডিও যুক্ত করুন'}
                    </h3>
                    {editingGallery && (
                      <button type="button" onClick={resetGalleryForm} className="text-[12px] font-semibold text-[#a80c24] cursor-pointer">
                        বাতিল
                      </button>
                    )}
                  </div>
                  <input required maxLength={160} value={galTitleBn} onChange={(e) => setGalTitleBn(e.target.value)} placeholder="শিরোনাম (বাংলা) *" className={inputCls} />
                  <input maxLength={160} value={galTitleEn} onChange={(e) => setGalTitleEn(e.target.value)} placeholder="Title (English)" className={inputCls} />
                  <div className="grid grid-cols-2 gap-2.5">
                    <select value={galMediaType} onChange={(e) => setGalMediaType(e.target.value as GalleryMediaType)} className={inputCls}>
                      <option value="photo">ছবি (Photo)</option>
                      <option value="video">ভিডিও (Video)</option>
                    </select>
                    <input type="number" min={0} max={500} value={galOrder} onChange={(e) => setGalOrder(e.target.value)} placeholder="ক্রম" className={inputCls} />
                    <input maxLength={80} value={galCategoryBn} onChange={(e) => setGalCategoryBn(e.target.value)} placeholder="ক্যাটাগরি (বাংলা)" className={inputCls} />
                    <input maxLength={80} value={galCategoryEn} onChange={(e) => setGalCategoryEn(e.target.value)} placeholder="Category (EN)" className={inputCls} />
                  </div>
                  <input required maxLength={500} value={galImageUrl} onChange={(e) => setGalImageUrl(e.target.value)} placeholder="ছবির URL (https://... বা /assets/...)" className={inputCls} />
                  {galMediaType === 'video' && (
                    <input maxLength={500} value={galVideoUrl} onChange={(e) => setGalVideoUrl(e.target.value)} placeholder="ভিডিও লিংক (https://...)" className={inputCls} />
                  )}
                  <textarea rows={2} maxLength={400} value={galCaptionBn} onChange={(e) => setGalCaptionBn(e.target.value)} placeholder="ক্যাপশন (বাংলা)" className={inputCls} />
                  <textarea rows={2} maxLength={400} value={galCaptionEn} onChange={(e) => setGalCaptionEn(e.target.value)} placeholder="Caption (English)" className={inputCls} />
                  <button type="submit" className="w-full py-2.5 rounded-full bg-[#036635] hover:bg-[#024523] text-white font-bold text-[13.5px] cursor-pointer">
                    {editingGallery ? 'হালনাগাদ করুন' : 'গ্যালারিতে যুক্ত করুন'}
                  </button>
                </form>

                <div className="xl:col-span-7 grid sm:grid-cols-2 gap-3.5">
                  {gallery.map((g) => (
                    <div key={g.id} className="bg-white rounded-2xl overflow-hidden border border-emerald-900/12 flex flex-col">
                      <img src={normalizeSafeMediaUrl(g.imageUrl) || '/assets/og-banner.jpg'} alt={g.titleBn} loading="lazy" decoding="async" referrerPolicy="no-referrer" className="w-full h-36 object-cover bg-slate-100" />
                      <div className="p-3.5 flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="text-[11px] font-bold text-[#036635]">
                            {g.mediaType === 'video' ? 'ভিডিও' : 'ছবি'} · {g.categoryBn || 'একাডেমি'}
                          </p>
                          <h4 className="font-bold text-[14px] text-[#102319] truncate">{g.titleBn}</h4>
                        </div>
                        <div className="flex items-center gap-0.5 shrink-0">
                          <button type="button" onClick={() => startEditGallery(g)} className="p-1.5 rounded-lg text-[#036635] hover:bg-[#eef6f0] cursor-pointer">
                            <Edit3 className="w-4 h-4" />
                          </button>
                          {renderDeleteButton(`gal-${g.id}`, () => handleDeleteGallery(g.id))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ==================== OFFICIAL POLICIES ==================== */}
            {activeTab === 'policies' && (
              <div className="grid xl:grid-cols-12 gap-5 items-start">
                <div className="xl:col-span-4 space-y-2.5">
                  {policies.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => startEditPolicy(p)}
                      className={`w-full text-left p-4 rounded-2xl border transition-colors cursor-pointer ${
                        editingPolicy?.id === p.id
                          ? 'bg-[#036635] text-white border-[#036635]'
                          : 'bg-white text-[#102319] border-emerald-900/12 hover:bg-[#f2f7f3]'
                      }`}
                    >
                      <p className="font-bold text-[14.5px]">{p.titleBn}</p>
                      <p className={`text-[12px] mt-0.5 ${editingPolicy?.id === p.id ? 'text-white/80' : 'text-slate-500'}`}>
                        {p.updatedLabel}
                      </p>
                    </button>
                  ))}
                </div>

                <div className="xl:col-span-8">
                  {!editingPolicy ? (
                    <div className="bg-white rounded-2xl p-8 border border-emerald-900/12 text-center text-slate-600 text-[14px]">
                      বাম পাশের তালিকা থেকে যেকোনো একটি নীতিমালা নির্বাচন করে সম্পাদনা করুন।
                    </div>
                  ) : (
                    <form
                      onSubmit={handleSavePolicy}
                      className="bg-white rounded-2xl p-5 border border-emerald-900/12 border-t-[4px] border-t-[#036635] space-y-3"
                    >
                      <div className="flex items-center justify-between">
                        <h3 className="text-[16px] font-bold text-[#102319]">
                          সম্পাদনা: {editingPolicy.titleBn} ({editingPolicy.slug})
                        </h3>
                        <button type="button" onClick={() => setEditingPolicy(null)} className="text-[12px] font-semibold text-[#a80c24] cursor-pointer">
                          বন্ধ করুন
                        </button>
                      </div>
                      <div className="grid sm:grid-cols-2 gap-2.5">
                        <input required maxLength={160} value={polTitleBn} onChange={(e) => setPolTitleBn(e.target.value)} placeholder="শিরোনাম (বাংলা) *" className={inputCls} />
                        <input maxLength={160} value={polTitleEn} onChange={(e) => setPolTitleEn(e.target.value)} placeholder="Title (English)" className={inputCls} />
                      </div>
                      <input required maxLength={60} value={polUpdatedLabel} onChange={(e) => setPolUpdatedLabel(e.target.value)} placeholder="সর্বশেষ হালনাগাদ লেবেল" className={inputCls} />
                      <textarea rows={2} maxLength={400} value={polSummaryBn} onChange={(e) => setPolSummaryBn(e.target.value)} placeholder="সংক্ষিপ্ত সারসংক্ষেপ (বাংলা)" className={inputCls} />
                      <textarea rows={2} maxLength={400} value={polSummaryEn} onChange={(e) => setPolSummaryEn(e.target.value)} placeholder="Short summary (English)" className={inputCls} />
                      <textarea required rows={6} maxLength={12000} value={polBodyBn} onChange={(e) => setPolBodyBn(e.target.value)} placeholder="বিস্তারিত নীতিমালা (বাংলা) *" className={inputCls} />
                      <textarea rows={6} maxLength={12000} value={polBodyEn} onChange={(e) => setPolBodyEn(e.target.value)} placeholder="Full policy text (English)" className={inputCls} />
                      <button type="submit" className="px-7 py-2.5 rounded-full bg-[#036635] hover:bg-[#024523] text-white font-bold text-[13.5px] cursor-pointer">
                        নীতিমালা সংরক্ষণ করুন
                      </button>
                    </form>
                  )}
                </div>
              </div>
            )}

            {/* ==================== FREE TRIAL BOOKINGS ==================== */}
            {activeTab === 'trials' && (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2.5">
                  <div className="flex flex-wrap gap-1.5">
                    {(['all', 'pending', 'scheduled', 'completed', 'cancelled'] as const).map((st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => setTrialFilter(st)}
                        className={`px-3.5 py-1.5 rounded-full text-[12.5px] font-bold cursor-pointer ${
                          trialFilter === st
                            ? 'bg-[#064E3B] text-white'
                            : 'bg-white border border-slate-200 text-[#25352E]'
                        }`}
                      >
                        {st === 'all'
                          ? isEn ? 'All' : 'সকল'
                          : st === 'pending'
                          ? isEn ? 'Pending' : 'অপেক্ষমাণ'
                          : st === 'scheduled'
                          ? isEn ? 'Scheduled' : 'নির্ধারিত'
                          : st === 'completed'
                          ? isEn ? 'Completed' : 'সম্পন্ন'
                          : isEn ? 'Cancelled' : 'বাতিল'}
                      </button>
                    ))}
                  </div>
                  <div className="relative w-full sm:w-64">
                    <Search className="w-3.5 h-3.5 text-[#064E3B] absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      value={trialSearch}
                      onChange={(e) => setTrialSearch(e.target.value)}
                      placeholder={isEn ? 'Search trials...' : 'ট্রায়াল খুঁজুন...'}
                      className="w-full pl-8 pr-3 py-1.5 rounded-full bg-white border border-slate-200 focus:border-[#064E3B] focus:outline-none text-[12.5px]"
                    />
                  </div>
                </div>

                {filteredTrials.length === 0 ? (
                  <div className="bg-white rounded-2xl p-8 border border-emerald-900/12 text-center text-slate-600 text-[14px]">
                    এই তালিকায় কোনো ফ্রি ট্রায়াল বুকিং নেই।
                  </div>
                ) : (
                  filteredTrials.map((tb) => {
                    const waDigits = tb.phone.replace(/[^0-9]/g, '');
                    return (
                      <div key={tb.id} className="bg-white rounded-2xl p-5 border border-emerald-900/12 space-y-3">
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <p className="font-bold text-[16px] text-[#102319]">{tb.name}</p>
                              <span
                                className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                                  tb.status === 'completed'
                                    ? 'bg-[#036635]/12 text-[#036635]'
                                    : tb.status === 'scheduled'
                                    ? 'bg-[#024523]/12 text-[#024523]'
                                    : tb.status === 'cancelled'
                                    ? 'bg-[#a80c24]/12 text-[#a80c24]'
                                    : 'bg-[#ebb834]/30 text-[#6b4f06]'
                                }`}
                              >
                                {tb.status === 'pending'
                                  ? 'অপেক্ষমাণ'
                                  : tb.status === 'scheduled'
                                  ? 'নির্ধারিত'
                                  : tb.status === 'completed'
                                  ? 'সম্পন্ন'
                                  : 'বাতিল'}
                              </span>
                              <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#eef6f0] text-[#024523]">
                                {tb.genderBatch === 'kids' ? 'শিশু-কিশোর' : tb.genderBatch === 'female' ? 'বোনদের ব্যাচ' : 'ভাইদের ব্যাচ'}
                              </span>
                            </div>
                            <p className="text-[12.5px] text-slate-600 mt-1">
                              {tb.courseTitle} · বয়স: {tb.age} · {tb.country} · {tb.email} · {tb.phone}
                            </p>
                            {tb.notes && (
                              <p className="text-[13px] text-slate-700 mt-1.5 bg-[#f5f7f5] rounded-lg px-3 py-2">{tb.notes}</p>
                            )}
                          </div>
                          {renderDeleteButton(`trial-${tb.id}`, () => handleDeleteTrial(tb.id))}
                        </div>
                        <div className="grid sm:grid-cols-2 gap-2.5">
                          <input
                            value={trialTimeDraft[tb.id] ?? tb.preferredTime}
                            onChange={(e) => setTrialTimeDraft((p) => ({ ...p, [tb.id]: e.target.value }))}
                            placeholder="নির্ধারিত সময়"
                            className={inputCls}
                          />
                          <input
                            value={trialNoteDraft[tb.id] ?? tb.adminNote ?? ''}
                            onChange={(e) => setTrialNoteDraft((p) => ({ ...p, [tb.id]: e.target.value }))}
                            placeholder="অ্যাডমিন নোট"
                            className={inputCls}
                          />
                        </div>
                        <div className="flex flex-wrap items-center gap-2 pt-1">
                          <button type="button" onClick={() => handleUpdateTrial(tb, 'scheduled')} className="px-3.5 py-1.5 rounded-full bg-[#036635] text-white text-[12px] font-bold cursor-pointer">
                            শিডিউল করুন
                          </button>
                          <button type="button" onClick={() => handleUpdateTrial(tb, 'completed')} className="px-3.5 py-1.5 rounded-full bg-[#024523] text-white text-[12px] font-bold cursor-pointer">
                            সম্পন্ন
                          </button>
                          <button type="button" onClick={() => handleUpdateTrial(tb, 'cancelled')} className="px-3.5 py-1.5 rounded-full bg-[#a80c24]/10 text-[#a80c24] text-[12px] font-bold cursor-pointer">
                            বাতিল
                          </button>
                          {waDigits.length >= 6 && (
                            <a href={`https://wa.me/${waDigits}`} target="_blank" rel="noopener noreferrer" className="px-3.5 py-1.5 rounded-full bg-[#1b8f4c] text-white text-[12px] font-bold">
                              WhatsApp
                            </a>
                          )}
                          <a href={`mailto:${tb.email.replace(/[\r\n?#&\s]/g, '')}`} className="px-3.5 py-1.5 rounded-full border border-emerald-900/20 text-[12px] font-semibold text-[#102319]">
                            ইমেইল
                          </a>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            )}

            {/* ==================== JOIN US APPLICATIONS ==================== */}
            {activeTab === 'joins' && (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2.5">
                  <div className="flex flex-wrap gap-1.5">
                    {(['all', 'pending', 'reviewed', 'accepted', 'rejected'] as const).map((st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => setJoinFilter(st)}
                        className={`px-3.5 py-1.5 rounded-full text-[12.5px] font-bold cursor-pointer ${
                          joinFilter === st
                            ? 'bg-[#064E3B] text-white'
                            : 'bg-white border border-slate-200 text-[#25352E]'
                        }`}
                      >
                        {st === 'all'
                          ? isEn ? 'All' : 'সকল'
                          : st === 'pending'
                          ? isEn ? 'Pending' : 'অপেক্ষমাণ'
                          : st === 'reviewed'
                          ? isEn ? 'Reviewed' : 'পর্যালোচিত'
                          : st === 'accepted'
                          ? isEn ? 'Accepted' : 'গৃহীত'
                          : isEn ? 'Rejected' : 'প্রত্যাখ্যাত'}
                      </button>
                    ))}
                  </div>
                  <div className="relative w-full sm:w-64">
                    <Search className="w-3.5 h-3.5 text-[#064E3B] absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      value={joinSearch}
                      onChange={(e) => setJoinSearch(e.target.value)}
                      placeholder={isEn ? 'Search applications...' : 'আবেদন খুঁজুন...'}
                      className="w-full pl-8 pr-3 py-1.5 rounded-full bg-white border border-slate-200 focus:border-[#064E3B] focus:outline-none text-[12.5px]"
                    />
                  </div>
                </div>

                {filteredJoins.length === 0 ? (
                  <div className="bg-white rounded-2xl p-8 border border-emerald-900/12 text-center text-slate-600 text-[14px]">
                    এই তালিকায় কোনো শিক্ষক বা সহযোগীর আবেদন নেই।
                  </div>
                ) : (
                  filteredJoins.map((app) => {
                    const waDigits = app.phone.replace(/[^0-9]/g, '');
                    return (
                      <div key={app.id} className="bg-white rounded-2xl p-5 border border-emerald-900/12 space-y-3">
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <p className="font-bold text-[16px] text-[#102319]">{app.fullName}</p>
                              <span
                                className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                                  app.status === 'accepted'
                                    ? 'bg-[#036635]/12 text-[#036635]'
                                    : app.status === 'rejected'
                                    ? 'bg-[#a80c24]/12 text-[#a80c24]'
                                    : 'bg-[#ebb834]/30 text-[#6b4f06]'
                                }`}
                              >
                                {app.status === 'pending'
                                  ? 'অপেক্ষমাণ'
                                  : app.status === 'reviewed'
                                  ? 'পর্যালোচিত'
                                  : app.status === 'accepted'
                                  ? 'গৃহীত'
                                  : 'প্রত্যাখ্যাত'}
                              </span>
                              <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#eef6f0] text-[#024523]">
                                {app.roleType === 'male-teacher'
                                  ? 'উস্তায (শিক্ষক)'
                                  : app.roleType === 'female-teacher'
                                  ? 'মুয়াল্লিমা (শিক্ষিকা)'
                                  : app.roleType === 'volunteer'
                                  ? 'স্বেচ্ছাসেবক'
                                  : 'সহযোগী / পার্টনার'}
                              </span>
                            </div>
                            <p className="text-[12.5px] text-slate-600 mt-1">
                              {app.country} · {app.email} · {app.phone}
                            </p>
                            <p className="text-[13px] text-slate-700 mt-1">
                              <strong>যোগ্যতা:</strong> {app.qualification} · <strong>অভিজ্ঞতা:</strong> {app.experience} · <strong>সময়:</strong> {app.preferredHours}
                            </p>
                            {app.message && (
                              <p className="text-[13px] text-slate-700 mt-1.5 bg-[#f5f7f5] rounded-lg px-3 py-2">{app.message}</p>
                            )}
                          </div>
                          {renderDeleteButton(`join-${app.id}`, () => handleDeleteJoin(app.id))}
                        </div>
                        <input
                          value={joinNoteDraft[app.id] ?? app.adminNote ?? ''}
                          onChange={(e) => setJoinNoteDraft((p) => ({ ...p, [app.id]: e.target.value }))}
                          placeholder="অ্যাডমিন নোট"
                          className={inputCls}
                        />
                        <div className="flex flex-wrap items-center gap-2 pt-1">
                          <button type="button" onClick={() => handleUpdateJoin(app, 'reviewed')} className="px-3.5 py-1.5 rounded-full bg-[#ebb834] text-[#102319] text-[12px] font-bold cursor-pointer">
                            পর্যালোচিত
                          </button>
                          <button type="button" onClick={() => handleUpdateJoin(app, 'accepted')} className="px-3.5 py-1.5 rounded-full bg-[#036635] text-white text-[12px] font-bold cursor-pointer">
                            গ্রহণ করুন
                          </button>
                          <button type="button" onClick={() => handleUpdateJoin(app, 'rejected')} className="px-3.5 py-1.5 rounded-full bg-[#a80c24]/10 text-[#a80c24] text-[12px] font-bold cursor-pointer">
                            প্রত্যাখ্যান
                          </button>
                          {waDigits.length >= 6 && (
                            <a href={`https://wa.me/${waDigits}`} target="_blank" rel="noopener noreferrer" className="px-3.5 py-1.5 rounded-full bg-[#1b8f4c] text-white text-[12px] font-bold">
                              WhatsApp
                            </a>
                          )}
                          <a href={`mailto:${app.email.replace(/[\r\n?#&\s]/g, '')}`} className="px-3.5 py-1.5 rounded-full border border-emerald-900/20 text-[12px] font-semibold text-[#102319]">
                            ইমেইল
                          </a>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Auto-Generated Student Credential Dispatch Modal (WhatsApp / Email / Copy) */}
      {issuedCredential &&
        (() => {
          const portalUrl =
            typeof window !== 'undefined' ? window.location.origin : '';
          const isKeepPass = Boolean(issuedCredential.keepAdmissionPassword);
          const messageBody = isKeepPass
            ? [
                `আসসালামু আলাইকুম ${issuedCredential.studentName},`,
                `অভিনন্দন! "সহজ কুরআন শিক্ষা বাংলাদেশ"-এ আপনার ভর্তি সফলভাবে অনুমোদিত হয়েছে।`,
                ``,
                `আপনার শিক্ষার্থী তথ্য:`,
                `• ওয়েবসাইট: ${portalUrl}`,
                `• কোর্স: ${issuedCredential.courseTitle} (${issuedCredential.batchName})`,
                `• শিক্ষার্থী আইডি (Student ID): ${issuedCredential.studentId}`,
                `• লগইন ইমেইল: ${issuedCredential.email || 'ভর্তির সময় ব্যবহৃত ইমেইল'}`,
                `• পাসওয়ার্ড: অনলাইন ভর্তির সময় আপনার দেওয়া পাসওয়ার্ডটিই থাকবে।`,
                ``,
                `লগইন করার নিয়ম: ওয়েবসাইটে গিয়ে "লগইন" → "শিক্ষার্থী লগইন" ট্যাবে আপনার ইমেইল ও পাসওয়ার্ড দিয়ে প্রবেশ করুন।`,
                `প্রয়োজনে হেল্পলাইন ও হোয়াটসঅ্যাপ: ${siteSettings.helplinePhone || '+8801518-494454'}`,
                ``,
                `— সহজ কুরআন শিক্ষা বাংলাদেশ`,
                `Easy Learn Quran Bangladesh`,
              ].join('\n')
            : [
                `আসসালামু আলাইকুম ${issuedCredential.studentName},`,
                `অভিনন্দন! "সহজ কুরআন শিক্ষা বাংলাদেশ"-এ আপনার ভর্তি সফলভাবে অনুমোদিত হয়েছে।`,
                ``,
                `আপনার শিক্ষার্থী প্যানেলের লগইন তথ্য:`,
                `• ওয়েবসাইট: ${portalUrl}`,
                `• কোর্স: ${issuedCredential.courseTitle} (${issuedCredential.batchName})`,
                `• ইউজার আইডি (User ID): ${issuedCredential.studentId}`,
                `• পাসওয়ার্ড (Password): ${issuedCredential.tempPassword || ''}`,
                ``,
                `লগইন করার নিয়ম: ওয়েবসাইটে গিয়ে "লগইন" → "শিক্ষার্থী লগইন" ট্যাবে আপনার User ID ও Password দিয়ে প্রবেশ করুন।`,
                `প্রয়োজনে হেল্পলাইন ও হোয়াটসঅ্যাপ: ${siteSettings.helplinePhone || '+8801518-494454'}`,
                ``,
                `— সহজ কুরআন শিক্ষা বাংলাদেশ`,
                `Easy Learn Quran Bangladesh`,
              ].join('\n');

          const waUrl = buildWhatsAppCredentialUrl(
            issuedCredential.phone,
            messageBody
          );
          const mailUrl = buildMailtoCredentialUrl(
            issuedCredential.email,
            `ভর্তি অনুমোদন ও শিক্ষার্থী আইডি — ${issuedCredential.studentId} | সহজ কুরআন শিক্ষা বাংলাদেশ`,
            messageBody
          );

          return (
            <div
              className="fixed inset-0 z-[60] bg-[#01170b]/80 backdrop-blur-sm flex items-center justify-center p-4"
              onClick={() => setIssuedCredential(null)}
            >
              <div
                className="animate-modal-in w-full max-w-lg max-h-[92dvh] overflow-y-auto bg-white rounded-2xl border border-[#ebb834]/50 shadow-2xl"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="bg-gradient-to-r from-[#013118] via-[#036635] to-[#013118] text-white px-6 py-4 flex items-center justify-between gap-3 border-b-2 border-[#ebb834]">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-xl bg-[#ebb834] text-[#013118] flex items-center justify-center shrink-0">
                      <KeyRound className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-[17px] font-bold">
                        {isKeepPass
                          ? 'ভর্তি অনুমোদিত ও শিক্ষার্থী আইডি তৈরি!'
                          : 'শিক্ষার্থী অ্যাকাউন্ট তৈরি হয়েছে!'}
                      </h3>
                      <p className="text-[12px] text-[#f5cb4f]">
                        {issuedCredential.studentName} · {issuedCredential.courseTitle}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIssuedCredential(null)}
                    className="p-1.5 rounded-full hover:bg-white/15 cursor-pointer"
                    aria-label="Close"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="p-6 space-y-4">
                  <div className="grid sm:grid-cols-2 gap-3">
                    <div className="rounded-xl bg-[#f2faf4] border border-emerald-900/15 p-3.5">
                      <p className="text-[11.5px] font-bold text-slate-500">
                        শিক্ষার্থী আইডি (Serial / User ID)
                      </p>
                      <div className="flex items-center justify-between gap-2 mt-1">
                        <span className="text-[17px] font-bold text-[#024523] tracking-wide">
                          {issuedCredential.studentId}
                        </span>
                        <button
                          type="button"
                          onClick={() => copyText(issuedCredential.studentId, 'modal-id')}
                          className="p-1.5 rounded-lg bg-white border border-emerald-900/15 text-[#036635] cursor-pointer"
                          title="কপি করুন"
                        >
                          {copiedId === 'modal-id' ? (
                            <Check className="w-4 h-4" />
                          ) : (
                            <Copy className="w-4 h-4" />
                          )}
                        </button>
                      </div>
                    </div>

                    {isKeepPass ? (
                      <div className="rounded-xl bg-[#fdf8e8] border border-[#ebb834]/45 p-3.5">
                        <p className="text-[11.5px] font-bold text-slate-600">
                          পাসওয়ার্ড (Password)
                        </p>
                        <p className="text-[13.5px] font-bold text-[#102319] mt-1 leading-snug">
                          ভর্তির সময় শিক্ষার্থীর দেওয়া পাসওয়ার্ডটিই থাকবে
                        </p>
                      </div>
                    ) : (
                      <div className="rounded-xl bg-[#fdf8e8] border border-[#ebb834]/45 p-3.5">
                        <p className="text-[11.5px] font-bold text-slate-600">
                          নির্ধারিত পাসওয়ার্ড (Password)
                        </p>
                        <div className="flex items-center justify-between gap-2 mt-1">
                          <span className="text-[17px] font-bold text-[#102319] font-mono">
                            {issuedCredential.tempPassword}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              copyText(issuedCredential.tempPassword || '', 'modal-pass')
                            }
                            className="p-1.5 rounded-lg bg-white border border-[#ebb834]/40 text-[#8f6708] cursor-pointer"
                            title="কপি করুন"
                          >
                            {copiedId === 'modal-pass' ? (
                              <Check className="w-4 h-4" />
                            ) : (
                              <Copy className="w-4 h-4" />
                            )}
                          </button>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="rounded-xl bg-slate-50 border border-slate-200 p-3 text-[12.5px] text-slate-600 leading-relaxed whitespace-pre-wrap max-h-40 overflow-y-auto">
                    {messageBody}
                  </div>

                  {!isKeepPass && (
                    <p className="text-[12px] font-medium text-[#a80c24] bg-[#fdf2f3] border border-[#a80c24]/20 rounded-xl px-3.5 py-2">
                      নিরাপত্তার জন্য এই পাসওয়ার্ডটি ডাটাবেজে সংরক্ষণ করা হয়নি—পপ-আপ বন্ধ করার আগেই নিচের বাটন থেকে শিক্ষার্থীর WhatsApp বা ইমেইলে পাঠিয়ে দিন।
                    </p>
                  )}

                  <div className="grid sm:grid-cols-2 gap-2.5">
                    {waUrl ? (
                      <a
                        href={waUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-[#1b8f4c] hover:bg-[#14743d] text-white text-[13.5px] font-bold shadow-sm transition-colors"
                      >
                        <MessageCircle className="w-4 h-4" />
                        WhatsApp-এ পাঠান
                      </a>
                    ) : (
                      <div className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-slate-100 text-slate-400 text-[13px] font-semibold">
                        <MessageCircle className="w-4 h-4" />
                        ফোন নম্বর নেই
                      </div>
                    )}

                    {mailUrl ? (
                      <a
                        href={mailUrl}
                        className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-[#036635] hover:bg-[#024523] text-white text-[13.5px] font-bold shadow-sm transition-colors"
                      >
                        <Mail className="w-4 h-4" />
                        ইমেইলে পাঠান
                      </a>
                    ) : (
                      <div className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-slate-100 text-slate-400 text-[13px] font-semibold">
                        <Mail className="w-4 h-4" />
                        ইমেইল নেই
                      </div>
                    )}
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => copyText(messageBody, 'modal-all')}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-emerald-900/20 text-[#102319] hover:border-[#036635] text-[13px] font-bold cursor-pointer"
                    >
                      {copiedId === 'modal-all' ? (
                        <>
                          <Check className="w-4 h-4 text-[#036635]" /> কপি হয়েছে
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4 text-[#036635]" /> সম্পূর্ণ মেসেজ কপি
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => setIssuedCredential(null)}
                      className="px-5 py-2 rounded-full bg-[#ebb834] hover:bg-[#d6a222] text-[#102319] text-[13px] font-bold cursor-pointer"
                    >
                      সম্পন্ন
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })()}
    </div>
  );
};
