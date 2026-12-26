export type Language = 'bn' | 'en' | 'ar';

export type CourseCategory = 'noorani' | 'nazera' | 'hifz' | 'masail' | 'tajweed';
export type CourseLevel = 'beginner' | 'intermediate' | 'advanced';
export type BatchType = 'all' | 'male' | 'female' | 'kids';
export type DayOfWeek = 'sat' | 'sun' | 'mon' | 'tue' | 'wed' | 'thu' | 'fri';
export type ClassStatus = 'scheduled' | 'live' | 'completed';
export type NoticeCategory = 'urgent' | 'admission' | 'routine' | 'exam' | 'general';
export type AdmissionStatus = 'pending' | 'approved' | 'rejected';
export type ProgressStatus = 'active' | 'completed' | 'paused';
export type UserRole = 'student' | 'teacher' | 'admin';

export const ID_REGEX = /^[a-zA-Z0-9_-]+$/;
export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const FIELD_LIMITS = {
  displayName: 120,
  email: 160,
  phone: 40,
  country: 80,
  title: 160,
  noticeTitle: 200,
  description: 1200,
  noticeContent: 1600,
  notes: 600,
  studentNote: 400,
  url: 500,
  topic: 300,
  surahRef: 120,
} as const;

export interface UserProfile {
  uid: string;
  displayName: string;
  email: string;
  photoURL?: string;
  role: UserRole;
  studentId?: string;
  courseId?: string;
  courseTitle?: string;
  batchName?: string;
  accountStatus?: 'active' | 'suspended';
  country?: string;
  phone?: string;
}

export interface SiteSettings {
  establishedBn?: string;
  establishedEn?: string;
  helplinePhone?: string;
  whatsappNumber?: string;
  officialEmail?: string;
  facebookUrl?: string;
  instagramUrl?: string;
  supportHoursBn?: string;
  supportHoursEn?: string;
  operationsBn?: string;
  operationsEn?: string;
  heroBadgeBn?: string;
  heroBadgeEn?: string;
  heroTitle1Bn?: string;
  heroTitle2Bn?: string;
  heroTitle1En?: string;
  heroTitle2En?: string;
  heroSubtitleBn?: string;
  heroSubtitleEn?: string;
  stat1Value?: string;
  stat1LabelBn?: string;
  stat1LabelEn?: string;
  stat2Value?: string;
  stat2LabelBn?: string;
  stat2LabelEn?: string;
  stat3Value?: string;
  stat3LabelBn?: string;
  stat3LabelEn?: string;
  stat4Value?: string;
  stat4LabelBn?: string;
  stat4LabelEn?: string;
  aboutKickerBn?: string;
  aboutKickerEn?: string;
  aboutTitleBn?: string;
  aboutTitleEn?: string;
  aboutBodyBn?: string;
  aboutBodyEn?: string;
  footerNoteBn?: string;
  footerNoteEn?: string;
  copyrightBn?: string;
  copyrightEn?: string;
  founderNameBn?: string;
  founderNameEn?: string;
  founderTitleBn?: string;
  founderTitleEn?: string;
  founderInitialsBn?: string;
  founderInitialsEn?: string;
}

export interface Teacher {
  id: string;
  initialsBn: string;
  initialsEn: string;
  nameBn: string;
  nameEn: string;
  roleBn: string;
  roleEn: string;
  metaBn?: string;
  metaEn?: string;
  specialtyBn?: string;
  specialtyEn?: string;
  order: number;
  isStarter?: boolean;
}

export interface Testimonial {
  id: string;
  quoteBn: string;
  quoteEn: string;
  authorBn: string;
  authorEn: string;
  roleBn: string;
  roleEn: string;
  order: number;
  isStarter?: boolean;
}

export interface FaqItem {
  id: string;
  questionBn: string;
  questionEn: string;
  answerBn: string;
  answerEn: string;
  order: number;
  isStarter?: boolean;
}

export interface Course {
  id: string;
  titleBn: string;
  titleEn: string;
  titleAr?: string;
  descriptionBn: string;
  descriptionEn?: string;
  descriptionAr?: string;
  category: CourseCategory;
  level: CourseLevel;
  duration: string;
  schedule: string;
  monthlyFee: string;
  instructor: string;
  batchType: BatchType;
  seatsLeft: number;
  featured: boolean;
  isStarter?: boolean;
}

export interface LiveClass {
  id: string;
  titleBn: string;
  titleEn: string;
  courseId: string;
  courseTitle: string;
  instructor: string;
  dayOfWeek: DayOfWeek;
  timeBst: string;
  durationMinutes: number;
  batchName: string;
  meetingUrl: string;
  currentTopic: string;
  surahRef: string;
  status: ClassStatus;
  isStarter?: boolean;
}

export interface ClassAttendance {
  userId: string;
  studentName: string;
  status: 'present' | 'left';
  handRaised: boolean;
}

export interface Notice {
  id: string;
  titleBn: string;
  titleEn: string;
  titleAr?: string;
  contentBn: string;
  contentEn?: string;
  category: NoticeCategory;
  isUrgent: boolean;
  dateLabel: string;
  isStarter?: boolean;
}

export interface Admission {
  id: string;
  applicantUid: string;
  studentName: string;
  guardianName?: string;
  age: number;
  genderBatch: 'male' | 'female' | 'kids';
  country: string;
  phone: string;
  email: string;
  courseId: string;
  courseTitle: string;
  preferredTime: string;
  notes?: string;
  status: AdmissionStatus;
  adminNote?: string;
}

export interface StudentProgress {
  id: string;
  studentUid: string;
  studentName: string;
  courseId: string;
  courseTitle: string;
  currentLesson: string;
  currentSurah: string;
  completedLessons: number;
  totalLessons: number;
  attendanceCount: number;
  tajweedScore: number;
  memorizationPercent: number;
  dailyPracticeCount: number;
  teacherRemark?: string;
  studentNote?: string;
  status: ProgressStatus;
}

export interface Inquiry {
  id: string;
  senderUid: string;
  name: string;
  email: string;
  phone?: string;
  subject?: string;
  message: string;
  status: 'open' | 'resolved';
}

export type ArticleCategory = 'article' | 'tajweed' | 'dua' | 'masail';
export type GalleryMediaType = 'photo' | 'video';
export type PolicySlug = 'payment-refund' | 'privacy' | 'terms' | 'child-safety' | 'cancellation';
export type TrialStatus = 'pending' | 'scheduled' | 'completed' | 'cancelled';
export type JoinRole = 'male-teacher' | 'female-teacher' | 'volunteer' | 'affiliate';
export type JoinStatus = 'pending' | 'reviewed' | 'accepted' | 'rejected';

export interface FeePackage {
  id: string;
  titleBn: string;
  titleEn: string;
  subtitleBn: string;
  subtitleEn: string;
  classesPerWeekBn: string;
  classesPerWeekEn: string;
  durationBn: string;
  durationEn: string;
  hadiyaLabelBn: string;
  hadiyaLabelEn: string;
  featuresBn: string[];
  featuresEn: string[];
  recommended: boolean;
  order: number;
  isStarter?: boolean;
}

export interface Article {
  id: string;
  titleBn: string;
  titleEn: string;
  category: ArticleCategory;
  excerptBn: string;
  excerptEn: string;
  bodyBn: string;
  bodyEn: string;
  authorBn: string;
  authorEn: string;
  readTimeBn: string;
  readTimeEn: string;
  dateLabel: string;
  arabicVerse?: string;
  featured: boolean;
  order: number;
  isStarter?: boolean;
}

export interface GalleryItem {
  id: string;
  titleBn: string;
  titleEn: string;
  captionBn: string;
  captionEn: string;
  mediaType: GalleryMediaType;
  categoryBn: string;
  categoryEn: string;
  imageUrl: string;
  videoUrl?: string;
  order: number;
  isStarter?: boolean;
}

export interface PolicyDoc {
  id: string;
  slug: PolicySlug;
  titleBn: string;
  titleEn: string;
  summaryBn: string;
  summaryEn: string;
  bodyBn: string;
  bodyEn: string;
  updatedLabel: string;
  order: number;
  isStarter?: boolean;
}

export interface TrialBooking {
  id: string;
  name: string;
  email: string;
  phone: string;
  country: string;
  age: number;
  genderBatch: 'male' | 'female' | 'kids';
  courseId: string;
  courseTitle: string;
  preferredTime: string;
  notes?: string;
  status: TrialStatus;
  adminNote?: string;
}

export interface JoinApplication {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  country: string;
  roleType: JoinRole;
  qualification: string;
  experience: string;
  preferredHours: string;
  message?: string;
  status: JoinStatus;
  adminNote?: string;
}

