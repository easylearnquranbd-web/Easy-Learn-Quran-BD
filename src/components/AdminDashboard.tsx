import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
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
  Award,
  Bell,
  BookOpen,
  Check,
  CheckCircle2,
  Copy,
  Database,
  Edit3,
  Eye,
  EyeOff,
  Globe,
  GraduationCap,
  HelpCircle,
  Inbox,
  KeyRound,
  LayoutDashboard,
  LogOut,
  Mail,
  MessageCircle,
  MessageSquareQuote,
  Plus,
  Radio,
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
  generateTemporaryPassword,
} from '../firebase';
import { AcademyLogo } from './AcademyLogo';
import {
  DAY_LABELS,
  DEFAULT_SITE_SETTINGS,
  STARTER_COURSES,
  STARTER_FAQS,
  STARTER_LIVE_CLASSES,
  STARTER_NOTICES,
  STARTER_TEACHERS,
  STARTER_TESTIMONIALS,
} from '../data/starterContent';
import {
  FIELD_LIMITS,
  type Admission,
  type AdmissionStatus,
  type BatchType,
  type ClassStatus,
  type Course,
  type CourseCategory,
  type DayOfWeek,
  type FaqItem,
  type Inquiry,
  type Language,
  type LiveClass,
  type Notice,
  type NoticeCategory,
  type SiteSettings,
  type StudentProgress,
  type Teacher,
  type Testimonial,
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
  siteSettings: SiteSettings;
  onRefreshPublicData: () => Promise<void>;
  onSwitchToStudentView?: () => void;
  onClose: () => void;
}

type AdminTab =
  | 'overview'
  | 'students'
  | 'admissions'
  | 'progress'
  | 'site'
  | 'courses'
  | 'classes'
  | 'notices'
  | 'teachers'
  | 'testimonials'
  | 'faqs'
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

  // Search / filters
  const [studentSearch, setStudentSearch] = useState('');
  const [admissionSearch, setAdmissionSearch] = useState('');
  const [admissionFilter, setAdmissionFilter] = useState<'all' | AdmissionStatus>('all');
  const [inquiryFilter, setInquiryFilter] = useState<'all' | 'open' | 'resolved'>('all');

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

  // --- Auto-Issued Credential Modal (kept strictly in memory, never saved in Firestore) ---
  const [issuedCredential, setIssuedCredential] = useState<{
    studentName: string;
    studentId: string;
    tempPassword: string;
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

  const copyText = (text: string, key: string) => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    setCopiedId(key);
    window.setTimeout(() => setCopiedId(null), 1800);
  };

  const loadAdminData = async () => {
    setLoading(true);
    try {
      const [usersSnap, admSnap, progSnap, inqSnap] = await Promise.all([
        getDocs(query(collection(db, 'users'), limit(100))),
        getDocs(query(collection(db, 'admissions'), limit(100))),
        getDocs(query(collection(db, 'progress'), limit(100))),
        getDocs(query(collection(db, 'inquiries'), limit(100))),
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
    } catch (err) {
      console.error('Admin data fetch error:', err);
      notify(
        isEn
          ? 'Could not load some admin records. Verify your Admin session is verified.'
          : 'কিছু অ্যাডমিন ডাটা লোড হয়নি। অনুগ্রহ করে আপনার অ্যাডমিন ইমেইল ভেরিফাই করা আছে কি না যাচাই করুন।',
        'err'
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadAdminData();
  }, [user.uid]);

  // One-click full starter seed (Courses, Classes, Notices, Teachers, Testimonials, FAQs, Site Settings)
  const handleSeedAllData = async () => {
    setLoading(true);
    try {
      const batch = writeBatch(db);

      STARTER_COURSES.forEach((c) => {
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

      batch.set(doc(db, 'siteSettings', 'main'), {
        ...DEFAULT_SITE_SETTINGS,
        updatedAt: serverTimestamp(),
      });

      batch.set(doc(db, 'meta', 'init'), {
        seeded: true,
        seededBy: user.uid,
        updatedAt: serverTimestamp(),
      });

      await batch.commit();
      await onRefreshPublicData();
      notify('সকল প্রাথমিক কোর্স, ক্লাস, নোটিশ, শিক্ষক, মতামত, FAQ ও সাইট সেটিংস সফলভাবে লোড হয়েছে!');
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
   * Approves an admission AND automatically creates a Student Auth User ID + strong temporary
   * password (using the secondary Firebase App so Admin stays logged in), provisions Firestore
   * profile + initial progress, and opens a 1-click WhatsApp / Email dispatch modal.
   * Plaintext temporary password is kept ONLY in memory and NEVER stored in Firestore.
   */
  const handleApproveAndProvision = async (adm: Admission) => {
    setApprovingAdmId(adm.id);
    const tempPassword = generateTemporaryPassword(10);
    const chosenCourse = courses.find((c) => c.id === adm.courseId);
    const courseTitle = chosenCourse?.titleBn || adm.courseTitle || 'কুরআন শিক্ষা';
    const batchLabel =
      adm.genderBatch === 'female'
        ? '১-টু-১ বোনদের ব্যাচ'
        : adm.genderBatch === 'kids'
        ? '১-টু-১ শিশু-কিশোর ব্যাচ'
        : '১-টু-১ ভাইদের ব্যাচ';

    try {
      let provisioned: { uid: string; email: string; normalizedId: string } | null = null;
      let lastErr: unknown = null;
      for (let attempt = 0; attempt < 3; attempt++) {
        const candidateId = generateStudentId();
        try {
          provisioned = await createStudentAuthAccount(
            candidateId,
            tempPassword,
            adm.studentName
          );
          break;
        } catch (err) {
          const code =
            typeof err === 'object' && err !== null && 'code' in err
              ? String((err as { code?: unknown }).code || '')
              : '';
          if (code === 'auth/email-already-in-use') {
            lastErr = err;
            continue;
          }
          throw err;
        }
      }

      if (!provisioned) {
        throw lastErr || new Error('ইউনিক ইউজার আইডি তৈরি করা যায়নি। পুনরায় চেষ্টা করুন।');
      }

      await setDoc(doc(db, 'users', provisioned.uid), {
        uid: provisioned.uid,
        displayName: adm.studentName.trim().slice(0, FIELD_LIMITS.displayName),
        email: provisioned.email,
        photoURL: '',
        role: 'student',
        studentId: provisioned.normalizedId,
        courseId: chosenCourse?.id || adm.courseId || 'course-noorani-qaida',
        courseTitle: courseTitle.slice(0, FIELD_LIMITS.title),
        batchName: batchLabel.slice(0, 120),
        accountStatus: 'active',
        country: (adm.country || 'Bangladesh').slice(0, FIELD_LIMITS.country),
        phone: (adm.phone || '').slice(0, FIELD_LIMITS.phone),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });

      await addDoc(collection(db, 'progress'), {
        studentUid: provisioned.uid,
        studentName: adm.studentName.trim().slice(0, FIELD_LIMITS.displayName),
        courseId: chosenCourse?.id || adm.courseId || 'course-noorani-qaida',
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

      const customNote = admNoteDraft[adm.id]?.trim();
      const safeAdminNote = customNote
        ? `${customNote} (User ID: ${provisioned.normalizedId})`
        : `অভিনন্দন! আপনার ভর্তি অনুমোদিত হয়েছে। শিক্ষার্থী ইউজার আইডি: ${provisioned.normalizedId}। লগইন তথ্য WhatsApp/ইমেইলে পাঠানো হচ্ছে।`;

      await updateDoc(doc(db, 'admissions', adm.id), {
        status: 'approved',
        adminNote: safeAdminNote.slice(0, 400),
        updatedAt: serverTimestamp(),
      });

      setIssuedCredential({
        studentName: adm.studentName,
        studentId: provisioned.normalizedId,
        tempPassword,
        courseTitle,
        phone: adm.phone || '',
        email: adm.email || '',
        batchName: batchLabel,
      });

      await loadAdminData();
      notify(`অনুমোদিত! অটো ইউজার আইডি তৈরি হয়েছে: ${provisioned.normalizedId}`);
    } catch (err) {
      const code =
        typeof err === 'object' && err !== null && 'code' in err
          ? String((err as { code?: unknown }).code || '')
          : '';
      if (code === 'auth/operation-not-allowed') {
        notify(
          'Firebase Console-এ Email/Password এখনো চালু করা হয়নি। Authentication → Sign-in method থেকে এটি চালু করুন।',
          'err'
        );
      } else {
        notify(
          err instanceof Error
            ? err.message
            : 'অনুমোদন ও অটো আইডি তৈরি করতে সমস্যা হয়েছে।',
          'err'
        );
      }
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
    setLoading(true);
    try {
      await setDoc(doc(db, 'siteSettings', 'main'), {
        establishedBn: (siteDraft.establishedBn || '').slice(0, 60),
        establishedEn: (siteDraft.establishedEn || '').slice(0, 60),
        helplinePhone: (siteDraft.helplinePhone || '').slice(0, 40),
        whatsappNumber: (siteDraft.whatsappNumber || '').replace(/[^0-9]/g, '').slice(0, 30),
        officialEmail: (siteDraft.officialEmail || '').trim().slice(0, 160),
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
          await setDoc(ref, { ...payload, createdAt: serverTimestamp() });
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
          await setDoc(ref, { ...payload, createdAt: serverTimestamp() });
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
        await setDoc(ref, {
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
          status: nextStatus,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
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
          await setDoc(ref, { ...payload, createdAt: serverTimestamp() });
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
          await setDoc(ref, { ...payload, createdAt: serverTimestamp() });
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
          await setDoc(ref, { ...payload, createdAt: serverTimestamp() });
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
          await setDoc(ref, { ...payload, createdAt: serverTimestamp() });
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
    if (inquiryFilter === 'all') return inquiries;
    return inquiries.filter((i) => i.status === inquiryFilter);
  }, [inquiries, inquiryFilter]);

  const pendingAdmissionsCount = admissions.filter((a) => a.status === 'pending').length;
  const openInquiriesCount = inquiries.filter((i) => i.status === 'open').length;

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
    { id: 'progress', labelBn: 'প্রোগ্রেস ও রেজাল্ট', labelEn: 'Progress', icon: Award },
    { id: 'site', labelBn: 'সাইট ও হোমপেজ', labelEn: 'Site Settings', icon: Settings },
    { id: 'courses', labelBn: 'কোর্সসমূহ', labelEn: 'Courses', icon: BookOpen },
    { id: 'classes', labelBn: 'লাইভ ক্লাস', labelEn: 'Live Classes', icon: Radio },
    { id: 'notices', labelBn: 'নোটিশ বোর্ড', labelEn: 'Notices', icon: Bell },
    { id: 'teachers', labelBn: 'শিক্ষক প্যানেল', labelEn: 'Teachers', icon: Users },
    { id: 'testimonials', labelBn: 'অভিভাবক মতামত', labelEn: 'Testimonials', icon: MessageSquareQuote },
    { id: 'faqs', labelBn: 'সাধারণ জিজ্ঞাসা', labelEn: 'FAQs', icon: HelpCircle },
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
    'w-full px-3.5 py-2 rounded-xl bg-white border border-slate-200 focus:border-[#036635] focus:ring-2 focus:ring-[#036635]/10 focus:outline-none text-[13.5px]';

  return (
    <div
      className="fixed inset-0 z-50 bg-[#011f10]/85 backdrop-blur-sm flex items-center justify-center p-1 sm:p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[1380px] h-[96dvh] sm:h-[92vh] bg-[#f4f7f4] rounded-xl sm:rounded-2xl overflow-hidden shadow-2xl border border-[#ebb834]/30 flex"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Desktop Emerald Sidebar */}
        <aside className="hidden lg:flex flex-col w-[265px] shrink-0 bg-gradient-to-b from-[#012e17] via-[#024523] to-[#012512] text-white border-r border-[#ebb834]/25">
          <div className="p-4 border-b border-white/10">
            <div className="bg-white rounded-xl px-2.5 py-2 shadow-sm">
              <AcademyLogo className="w-full h-auto" />
            </div>
            <div className="mt-3 flex items-center gap-2 text-[12px] text-[#f5cb4f] font-bold">
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span>{isEn ? 'Executive Admin Console' : 'মাস্টার এডমিন কনসোল'}</span>
            </div>
            <p className="text-[11.5px] text-white/70 truncate mt-0.5">{user.email}</p>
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
                      ? 'bg-gradient-to-r from-[#ebb834] to-[#d9a220] text-[#0b2015] shadow-sm font-bold'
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
                        isActive ? 'bg-[#013118] text-[#f5cb4f]' : 'bg-[#a80c24] text-white'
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
          <header className="bg-white border-b border-emerald-900/12 px-4 sm:px-6 py-3.5 flex items-center justify-between gap-3 shrink-0">
            <div className="min-w-0">
              <h2 className="text-[18px] sm:text-[21px] font-bold text-[#102319] truncate">
                {(() => {
                  const found = navItems.find((n) => n.id === activeTab);
                  return found ? (isEn ? found.labelEn : found.labelBn) : 'Admin';
                })()}
              </h2>
              <p className="text-[12px] text-slate-500 truncate">
                {isEn
                  ? 'Changes save directly to Firestore and update the live site immediately'
                  : 'যেকোনো পরিবর্তন সংরক্ষণ করলেই মূল ওয়েবসাইটে সাথে সাথে আপডেট হবে'}
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleSeedAllData}
                disabled={loading}
                className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-gradient-to-r from-[#ebb834] to-[#dfa621] text-[#102319] text-[12.5px] font-bold cursor-pointer hover:brightness-95 disabled:opacity-60"
              >
                <Database className="w-3.5 h-3.5" />
                {isEn ? 'Seed All Defaults' : 'প্রাথমিক সব ডাটা লোড'}
              </button>
              {onSwitchToStudentView && (
                <button
                  type="button"
                  onClick={onSwitchToStudentView}
                  className="lg:hidden inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-[#036635] text-white text-[12px] font-bold cursor-pointer"
                  title={isEn ? 'Student View' : 'শিক্ষার্থী ভিউ'}
                >
                  <GraduationCap className="w-3.5 h-3.5 text-[#f5cb4f]" />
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
                className="p-2 rounded-full hover:bg-slate-100 text-slate-700 cursor-pointer"
                aria-label="Close dashboard"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </header>

          {/* Mobile & Tablet Horizontal Tabs */}
          <div className="lg:hidden bg-[#024523] px-3 py-2 flex items-center gap-1.5 overflow-x-auto no-scrollbar shrink-0">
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
                      ? 'bg-[#ebb834] text-[#0b2015] font-bold'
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
                  ? 'bg-[#036635] text-white'
                  : 'bg-[#a80c24] text-white'
              }`}
            >
              <span className="flex items-center gap-2">
                {toast.type === 'ok' ? (
                  <CheckCircle2 className="w-4 h-4 text-[#f5cb4f]" />
                ) : (
                  <XCircle className="w-4 h-4 text-[#f5cb4f]" />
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
            {/* 1. OVERVIEW */}
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {[
                    { label: 'মোট শিক্ষার্থী (আইডি)', val: students.length, color: 'text-[#036635]', icon: Users, tab: 'students' as AdminTab },
                    { label: 'অপেক্ষমাণ ভর্তি আবেদন', val: pendingAdmissionsCount, color: 'text-[#a80c24]', icon: GraduationCap, tab: 'admissions' as AdminTab },
                    { label: 'চলমান কোর্সসমূহ', val: courses.length, color: 'text-[#024523]', icon: BookOpen, tab: 'courses' as AdminTab },
                    { label: 'লাইভ ক্লাস ও রুটিন', val: liveClasses.length, color: 'text-[#b57d07]', icon: Radio, tab: 'classes' as AdminTab },
                    { label: 'প্রকাশিত নোটিশ', val: notices.length, color: 'text-[#036635]', icon: Bell, tab: 'notices' as AdminTab },
                    { label: 'শিক্ষক প্যানেল', val: teachers.length, color: 'text-[#024523]', icon: UserCheck, tab: 'teachers' as AdminTab },
                    { label: 'সাধারণ জিজ্ঞাসা (FAQ)', val: faqs.length, color: 'text-[#b57d07]', icon: HelpCircle, tab: 'faqs' as AdminTab },
                    { label: 'অপঠিত / খোলা বার্তা', val: openInquiriesCount, color: 'text-[#a80c24]', icon: Inbox, tab: 'inquiries' as AdminTab },
                  ].map((card) => {
                    const Icon = card.icon;
                    return (
                      <button
                        key={card.label}
                        type="button"
                        onClick={() => setActiveTab(card.tab)}
                        className="text-left bg-white rounded-2xl p-5 border border-emerald-900/10 border-t-[3px] border-t-[#ebb834] hover:border-[#036635]/40 hover:shadow-md transition-all cursor-pointer"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[12.5px] font-semibold text-slate-500">
                            {card.label}
                          </span>
                          <Icon className={`w-4.5 h-4.5 ${card.color}`} />
                        </div>
                        <p className={`text-[30px] font-bold tabular-nums mt-2 ${card.color}`}>
                          {card.val}
                        </p>
                      </button>
                    );
                  })}
                </div>

                {/* Quick Actions */}
                <div className="bg-gradient-to-r from-[#013118] via-[#03592e] to-[#013118] rounded-2xl p-6 text-white border border-[#ebb834]/35">
                  <h3 className="text-[17px] font-bold text-[#f5cb4f] mb-1">
                    দ্রুত নিয়ন্ত্রণ প্যানেল (Quick Actions)
                  </h3>
                  <p className="text-[13px] text-white/80 mb-4">
                    এক ক্লিকে নতুন শিক্ষার্থী ইউজার আইডি তৈরি, ওয়েবসাইটের সকল লেখা পরিবর্তন অথবা কোর্স/নোটিশ পরিচালনা করুন।
                  </p>
                  <div className="flex flex-wrap gap-2.5">
                    <button
                      type="button"
                      onClick={() => setActiveTab('students')}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#ebb834] text-[#0c2015] text-[13px] font-bold cursor-pointer"
                    >
                      <UserPlus className="w-4 h-4" />
                      নতুন শিক্ষার্থী আইডি তৈরি
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveTab('site')}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/15 hover:bg-white/25 text-white text-[13px] font-semibold cursor-pointer"
                    >
                      <Globe className="w-4 h-4 text-[#f5cb4f]" />
                      হোমপেজ ও যোগাযোগ সেটিংস
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveTab('notices')}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/15 hover:bg-white/25 text-white text-[13px] font-semibold cursor-pointer"
                    >
                      <Bell className="w-4 h-4 text-[#f5cb4f]" />
                      নতুন নোটিশ প্রকাশ
                    </button>
                    <button
                      type="button"
                      onClick={handleSeedAllData}
                      disabled={loading}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#a80c24] hover:bg-[#8c0a1e] text-white text-[13px] font-bold cursor-pointer"
                    >
                      <Database className="w-4 h-4" />
                      সকল প্রাথমিক ডাটা লোড করুন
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
                      placeholder="ইউজার আইডি (যেমন: ELQ-1001) *"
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
                        setStUserId(generateStudentId());
                        setStPassword(generateTemporaryPassword(10));
                        setShowStPass(true);
                      }}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#fdf6dc] border border-[#ebb834]/60 hover:bg-[#faeab6] text-[#102319] text-[13px] font-bold cursor-pointer"
                    >
                      <Sparkles className="w-4 h-4 text-[#a87708]" />
                      অটো আইডি ও পাসওয়ার্ড বসান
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
                            : 'অনুমোদন ও অটো আইডি তৈরি'}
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
                            setStUserId(generateStudentId());
                            setStPassword(generateTemporaryPassword(10));
                            setShowStPass(true);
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
                  <button type="submit" className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#036635] text-white text-[14px] font-bold cursor-pointer">
                    <CheckCircle2 className="w-4 h-4" />
                    {editingCourse ? 'কোর্স আপডেট করুন' : 'কোর্স প্রকাশ করুন'}
                  </button>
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
                        <p className="font-bold text-[#102319]">{cls.titleBn}</p>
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
                <div className="flex items-center gap-1.5">
                  {(['all', 'open', 'resolved'] as const).map((status) => (
                    <button
                      key={status}
                      type="button"
                      onClick={() => setInquiryFilter(status)}
                      className={`px-3.5 py-1.5 rounded-full text-[12.5px] font-bold cursor-pointer ${
                        inquiryFilter === status
                          ? 'bg-[#036635] text-white'
                          : 'bg-white text-slate-600 border border-slate-200'
                      }`}
                    >
                      {status === 'all' ? 'সব' : status === 'open' ? 'নতুন / খোলা' : 'সমাধানকৃত'}
                    </button>
                  ))}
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
                          href={`mailto:${inq.email}`}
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
          </div>
        </div>
      </div>

      {/* Auto-Generated Student Credential Dispatch Modal (WhatsApp / Email / Copy) */}
      {issuedCredential &&
        (() => {
          const portalUrl =
            typeof window !== 'undefined' ? window.location.origin : '';
          const messageBody = [
            `আসসালামু আলাইকুম ${issuedCredential.studentName},`,
            `অভিনন্দন! "সহজ কুরআন শিক্ষা বাংলাদেশ"-এ আপনার ভর্তি সফলভাবে অনুমোদিত হয়েছে।`,
            ``,
            `আপনার শিক্ষার্থী প্যানেলের লগইন তথ্য:`,
            `• ওয়েবসাইট: ${portalUrl}`,
            `• কোর্স: ${issuedCredential.courseTitle} (${issuedCredential.batchName})`,
            `• ইউজার আইডি (User ID): ${issuedCredential.studentId}`,
            `• পাসওয়ার্ড (Password): ${issuedCredential.tempPassword}`,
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
            `ভর্তি অনুমোদন ও লগইন তথ্য — ${issuedCredential.studentId} | সহজ কুরআন শিক্ষা বাংলাদেশ`,
            messageBody
          );

          return (
            <div
              className="fixed inset-0 z-[60] bg-[#01170b]/80 backdrop-blur-sm flex items-center justify-center p-4"
              onClick={() => setIssuedCredential(null)}
            >
              <div
                className="animate-modal-in w-full max-w-lg bg-white rounded-2xl border border-[#ebb834]/50 shadow-2xl overflow-hidden"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="bg-gradient-to-r from-[#013118] via-[#036635] to-[#013118] text-white px-6 py-4 flex items-center justify-between gap-3 border-b-2 border-[#ebb834]">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-xl bg-[#ebb834] text-[#013118] flex items-center justify-center shrink-0">
                      <KeyRound className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-[17px] font-bold">
                        লগইন তথ্য অটো তৈরি হয়েছে!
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
                        ইউজার আইডি (User ID)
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

                    <div className="rounded-xl bg-[#fdf8e8] border border-[#ebb834]/45 p-3.5">
                      <p className="text-[11.5px] font-bold text-slate-600">
                        অস্থায়ী পাসওয়ার্ড (Password)
                      </p>
                      <div className="flex items-center justify-between gap-2 mt-1">
                        <span className="text-[17px] font-bold text-[#102319] font-mono">
                          {issuedCredential.tempPassword}
                        </span>
                        <button
                          type="button"
                          onClick={() => copyText(issuedCredential.tempPassword, 'modal-pass')}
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
                  </div>

                  <div className="rounded-xl bg-slate-50 border border-slate-200 p-3 text-[12.5px] text-slate-600 leading-relaxed whitespace-pre-wrap max-h-40 overflow-y-auto">
                    {messageBody}
                  </div>

                  <p className="text-[12px] font-medium text-[#a80c24] bg-[#fdf2f3] border border-[#a80c24]/20 rounded-xl px-3.5 py-2">
                    নিরাপত্তার জন্য এই অস্থায়ী পাসওয়ার্ডটি ডাটাবেজে সংরক্ষণ করা হয়নি—পপ-আপ বন্ধ করার আগেই নিচের বাটন থেকে শিক্ষার্থীর WhatsApp বা ইমেইলে পাঠিয়ে দিন।
                  </p>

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
