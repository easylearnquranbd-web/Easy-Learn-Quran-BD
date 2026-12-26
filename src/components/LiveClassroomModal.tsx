import React, { useEffect, useState } from 'react';
import {
  doc,
  getDoc,
  serverTimestamp,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import {
  BookOpen,
  CheckCircle2,
  ExternalLink,
  Hand,
  Mic,
  MicOff,
  Radio,
  Users,
  Video,
  VideoOff,
  X,
} from 'lucide-react';
import { db } from '../firebase';
import { DAY_LABELS, QURAN_SAMPLE_VERSES } from '../data/starterContent';
import type { Language, LiveClass, UserProfile } from '../types';

interface LiveClassroomModalProps {
  liveClass: LiveClass;
  lang: Language;
  user: UserProfile | null;
  onOpenAuth: () => void;
  onClose: () => void;
}

export const LiveClassroomModal: React.FC<LiveClassroomModalProps> = ({
  liveClass,
  lang,
  user,
  onOpenAuth,
  onClose,
}) => {
  const [micOn, setMicOn] = useState(false);
  const [camOn, setCamOn] = useState(true);
  const [handRaised, setHandRaised] = useState(false);
  const [checkedIn, setCheckedIn] = useState(false);
  const [attendanceLoading, setAttendanceLoading] = useState(false);
  const [attendanceError, setAttendanceError] = useState('');
  const [lessonNote, setLessonNote] = useState('');

  const surahBoard =
    QURAN_SAMPLE_VERSES[liveClass.surahRef] ||
    QURAN_SAMPLE_VERSES['সূরা আল-ফাতিহা (আয়াত ১–৭)'];

  const isFirestoreClass = !liveClass.isStarter;

  useEffect(() => {
    if (!user || !isFirestoreClass) return;
    let active = true;
    const loadAttendance = async () => {
      try {
        const ref = doc(db, 'liveClasses', liveClass.id, 'attendance', user.uid);
        const snap = await getDoc(ref);
        if (active && snap.exists()) {
          const data = snap.data();
          setCheckedIn(data.status === 'present');
          setHandRaised(Boolean(data.handRaised));
        }
      } catch (err) {
        // Silently ignore if document doesn't exist yet
      }
    };
    void loadAttendance();
    return () => {
      active = false;
    };
  }, [user, liveClass.id, isFirestoreClass]);

  const handleCheckIn = async () => {
    if (!user) {
      onOpenAuth();
      return;
    }
    setAttendanceError('');
    setCheckedIn(true);
    if (!isFirestoreClass) return;

    setAttendanceLoading(true);
    try {
      const ref = doc(db, 'liveClasses', liveClass.id, 'attendance', user.uid);
      const snap = await getDoc(ref);
      if (snap.exists()) {
        await updateDoc(ref, {
          status: 'present',
          handRaised,
          updatedAt: serverTimestamp(),
        });
      } else {
        await setDoc(ref, {
          userId: user.uid,
          studentName: user.displayName.slice(0, 120),
          status: 'present',
          handRaised,
          joinedAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
    } catch (error) {
      console.error('Attendance check-in error:', error);
      setCheckedIn(false);
      setAttendanceError(
        lang === 'en'
          ? 'Could not save attendance. Please try again.'
          : 'উপস্থিতি সংরক্ষণ করা যায়নি। অনুগ্রহ করে আবার চেষ্টা করুন।'
      );
    } finally {
      setAttendanceLoading(false);
    }
  };

  const handleToggleHand = async () => {
    const prev = handRaised;
    const next = !handRaised;
    setAttendanceError('');
    setHandRaised(next);
    if (!user || !isFirestoreClass || !checkedIn) return;
    try {
      await updateDoc(doc(db, 'liveClasses', liveClass.id, 'attendance', user.uid), {
        status: 'present',
        handRaised: next,
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      console.error('Raise hand update error:', error);
      setHandRaised(prev);
      setAttendanceError(
        lang === 'en'
          ? 'Could not update hand status. Please try again.'
          : 'প্রশ্ন/হাত তোলার অবস্থা আপডেট হয়নি। আবার চেষ্টা করুন।'
      );
    }
  };

  const safeMeetingUrl =
    liveClass.meetingUrl && /^https:\/\//i.test(liveClass.meetingUrl.trim())
      ? liveClass.meetingUrl.trim()
      : 'https://meet.google.com';

  return (
    <div
      className="fixed inset-0 z-50 bg-[#0B3D2E]/85 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[1040px] max-h-[94dvh] overflow-y-auto bg-white rounded-2xl border border-[#064E3B]/20 shadow-2xl my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Classroom Bar */}
        <div className="bg-[#0B3D2E] text-white px-5 py-3.5 flex items-center justify-between gap-4 border-b-2 border-[#D4AF37]">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-[12px] text-[#E9D8A6] font-semibold">
              <Radio className="w-3.5 h-3.5" />
              <span>
                {liveClass.status === 'live'
                  ? lang === 'en'
                    ? 'Live Class in Session'
                    : 'লাইভ ক্লাস চলছে'
                  : lang === 'en'
                  ? 'Interactive Classroom Preview'
                  : 'ইন্টারেক্টিভ ক্লাসরুম প্রিভিউ'}
              </span>
              <span aria-hidden="true">·</span>
              <span>
                {DAY_LABELS[liveClass.dayOfWeek]?.[lang] || liveClass.dayOfWeek} {liveClass.timeBst} BST
              </span>
            </div>
            <h3 className="text-[17px] sm:text-[19px] font-bold truncate">
              {lang === 'en' ? liveClass.titleEn : liveClass.titleBn}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-full hover:bg-white/15 text-white transition-colors cursor-pointer shrink-0"
            aria-label="Close live classroom"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Two-Zone Classroom Layout */}
        <div className="grid lg:grid-cols-12">
          {/* Left: Interactive Quran & Lesson Board */}
          <div className="lg:col-span-8 bg-[#064E3B] p-5 sm:p-7 text-white flex flex-col justify-between min-h-[380px]">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-white/15">
                <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#E9D8A6]">
                  <BookOpen className="w-4 h-4" />
                  {liveClass.surahRef}
                </span>
                <span className="text-[12.5px] text-white/80 flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5" />
                  {liveClass.batchName}
                </span>
              </div>

              {/* Crisp Arabic Mushaf Display */}
              <div className="mt-5 sm:mt-6 p-4 sm:p-6 rounded-2xl bg-[#0B3D2E] border border-[#D4AF37]/40 text-center">
                <p
                  className="font-arabic text-[22px] sm:text-[30px] lg:text-[34px] leading-[1.95] text-[#fff6db]"
                  dir="rtl"
                >
                  {surahBoard.arabic}
                </p>
                <p className="font-english text-[13px] text-[#E9D8A6]/95 mt-3 italic">
                  {surahBoard.transliteration}
                </p>
              </div>

              <div className="mt-5 space-y-2.5 text-[14.5px]">
                <p className="text-white/95">
                  <span className="font-bold text-[#ebb834]">
                    {lang === 'en' ? 'Meaning: ' : 'অর্থ: '}
                  </span>
                  {lang === 'en' ? surahBoard.meaningEn : surahBoard.meaningBn}
                </p>
                <p className="text-white/85 text-[13.5px] bg-white/8 rounded-xl p-3 border border-white/10">
                  <span className="font-bold text-[#f2be35]">
                    {lang === 'en' ? 'Tajweed Note: ' : 'তাজবীদ নির্দেশনা: '}
                  </span>
                  {surahBoard.tajweedTip}
                </p>
              </div>
            </div>

            {/* Classroom Controls Bar */}
            <div className="mt-6 pt-4 border-t border-white/15 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setMicOn((m) => !m)}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-[13px] font-semibold cursor-pointer transition-colors ${
                    micOn
                      ? 'bg-[#036635] text-white border border-emerald-400/50'
                      : 'bg-white/10 text-white/90 hover:bg-white/20'
                  }`}
                >
                  {micOn ? <Mic className="w-4 h-4" /> : <MicOff className="w-4 h-4" />}
                  {lang === 'en'
                    ? micOn
                      ? 'Mic On'
                      : 'Mic Off'
                    : micOn
                    ? 'মাইক চালু'
                    : 'মাইক বন্ধ'}
                </button>
                <button
                  type="button"
                  onClick={() => setCamOn((c) => !c)}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-[13px] font-semibold cursor-pointer transition-colors ${
                    camOn
                      ? 'bg-[#036635] text-white border border-emerald-400/50'
                      : 'bg-white/10 text-white/90 hover:bg-white/20'
                  }`}
                >
                  {camOn ? <Video className="w-4 h-4" /> : <VideoOff className="w-4 h-4" />}
                  {lang === 'en'
                    ? camOn
                      ? 'Camera'
                      : 'Off'
                    : camOn
                    ? 'ক্যামেরা'
                    : 'অফ'}
                </button>
                <button
                  type="button"
                  onClick={handleToggleHand}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-[13px] font-semibold cursor-pointer transition-colors ${
                    handRaised
                      ? 'bg-[#ebb834] text-[#122119]'
                      : 'bg-white/10 text-white/90 hover:bg-white/20'
                  }`}
                >
                  <Hand className="w-4 h-4" />
                  {lang === 'en'
                    ? handRaised
                      ? 'Hand Raised'
                      : 'Raise Hand'
                    : handRaised
                    ? 'হাত তোলা আছে'
                    : 'প্রশ্ন / হাত তুলুন'}
                </button>
              </div>

              <a
                href={safeMeetingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-[#a80c24] hover:bg-[#88091c] text-white font-bold text-[13px] transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
                {lang === 'en' ? 'Open External Video Meeting' : 'ভিডিও মিটিং লিংকে যুক্ত হোন'}
              </a>
            </div>
            <p className="mt-2.5 text-[11.5px] text-white/70">
              {lang === 'en'
                ? 'Live video/audio runs in the external meeting link (e.g., Google Meet / Zoom). Preview controls above are local only.'
                : 'সরাসরি ভিডিও ও অডিও ক্লাস বাহ্যিক মিটিং লিংকে (Google Meet / Zoom) অনুষ্ঠিত হয়। উপরের মাইক/ক্যামেরা বাটনগুলো প্রিভিউ কন্ট্রোল।'}
            </p>
          </div>

          {/* Right: Instructor Info, Attendance Check-in & Student Notes */}
          <div className="lg:col-span-4 bg-[#F8FAF7] p-5 sm:p-6 flex flex-col justify-between gap-5">
            <div className="space-y-4">
              <div className="bg-white rounded-xl p-4 border border-[#064E3B]/10">
                <p className="text-[12px] font-semibold text-[#064E3B] mb-1">
                  {lang === 'en' ? 'Teacher / Muallimah' : 'উস্তায / মুয়াল্লিমা'}
                </p>
                <p className="text-[16px] font-bold text-[#25352E]">{liveClass.instructor}</p>
                <p className="text-[13px] text-[#25352E]/70 mt-1">{liveClass.currentTopic}</p>
              </div>

              {/* Attendance Card */}
              <div className="bg-white rounded-xl p-4 border border-emerald-900/10">
                <p className="text-[13px] font-bold text-[#122119] mb-2">
                  {lang === 'en' ? 'Attendance' : 'উপস্থিতি (Attendance)'}
                </p>
                {checkedIn ? (
                  <div className="flex items-center gap-2 text-[#036635] font-semibold text-[14px]">
                    <CheckCircle2 className="w-5 h-5" />
                    <span>
                      {lang === 'en'
                        ? 'Attendance recorded for today'
                        : 'আজকের ক্লাসে উপস্থিতি নিশ্চিত হয়েছে'}
                    </span>
                  </div>
                ) : (
                  <button
                    type="button"
                    disabled={attendanceLoading}
                    onClick={handleCheckIn}
                    className="w-full py-2.5 rounded-full bg-[#036635] hover:bg-[#024523] text-white font-bold text-[13.5px] transition-colors cursor-pointer disabled:opacity-60"
                  >
                    {attendanceLoading
                      ? lang === 'en'
                        ? 'Saving...'
                        : 'সংরক্ষণ হচ্ছে...'
                      : lang === 'en'
                      ? 'Mark Attendance (Check In)'
                      : 'উপস্থিতি দিন (Check In)'}
                  </button>
                )}
                {attendanceError && (
                  <p className="mt-2 text-[12px] font-medium text-[#a80c24]">
                    {attendanceError}
                  </p>
                )}
                {!isFirestoreClass && (
                  <p className="mt-2 text-[11.5px] text-[#25352E]/60">
                    {lang === 'en'
                      ? 'Demo schedule preview — attendance is saved to Firestore only for Admin-published live classes.'
                      : 'ডেমো রুটিন প্রিভিউ — এডমিন প্রকাশিত লাইভ ক্লাসে উপস্থিতি ডাটাবেসে সংরক্ষিত হয়।'}
                  </p>
                )}
              </div>

              {/* Quick Class Notebook */}
              <div className="bg-white rounded-xl p-4 border border-emerald-900/10">
                <label className="block text-[13px] font-bold text-[#122119] mb-2">
                  {lang === 'en' ? 'Class Notes / Sabaq' : 'ক্লাসের নোট / সবক'}
                </label>
                <textarea
                  rows={4}
                  value={lessonNote}
                  onChange={(e) => setLessonNote(e.target.value)}
                  placeholder={
                    lang === 'en'
                      ? 'Write down today’s Makharij or Tajweed reminders...'
                      : 'আজকের সবকের গুরুত্বপূর্ণ মাখরাজ বা তাজবীদ নোট লিখে রাখুন...'
                  }
                  className="w-full p-2.5 rounded-lg border border-slate-200 focus:border-[#036635] focus:outline-none text-[13.5px]"
                />
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="w-full py-2.5 rounded-full border border-emerald-900/20 text-[#122119] font-semibold text-[14px] hover:bg-white transition-colors cursor-pointer"
            >
              {lang === 'en' ? 'Exit Classroom' : 'ক্লাসরুম থেকে বের হোন'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
