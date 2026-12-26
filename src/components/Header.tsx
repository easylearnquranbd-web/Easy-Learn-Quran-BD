import React, { useEffect, useRef, useState } from 'react';
import {
  Bell,
  CalendarCheck,
  ChevronDown,
  Home,
  LayoutDashboard,
  LogIn,
  Mail,
  Menu,
  Pause,
  Phone,
  Play,
  Star,
  X,
} from 'lucide-react';
import { TRANSLATIONS } from '../i18n';
import {
  ACADEMY_EMAIL,
  ACADEMY_FACEBOOK,
  ACADEMY_TRUST_STATEMENT,
  ACADEMY_WHATSAPP_DISPLAY,
} from '../seo/routes';
import type { Language, Notice, SiteSettings, UserProfile } from '../types';

interface HeaderProps {
  lang: Language;
  setLang: (lang: Language) => void;
  user: UserProfile | null;
  isAdmin: boolean;
  notices: Notice[];
  siteSettings?: SiteSettings;
  currentPath: string;
  showTicker?: boolean;
  onOpenAuth: () => void;
  onOpenPortal: (tab?: 'student' | 'admin') => void;
  onNavigatePath: (path: string) => void;
  onNoticeClick: (notice: Notice) => void;
}

export const Header: React.FC<HeaderProps> = ({
  lang,
  setLang,
  user,
  isAdmin,
  notices,
  siteSettings,
  currentPath,
  showTicker = false,
  onOpenAuth,
  onOpenPortal,
  onNavigatePath,
  onNoticeClick,
}) => {
  const t = TRANSLATIONS[lang];
  const isEn = lang === 'en';
  const isAr = lang === 'ar';

  const helplinePhone = siteSettings?.helplinePhone || ACADEMY_WHATSAPP_DISPLAY;
  const helplineTel = helplinePhone.replace(/[^0-9+]/g, '');
  const rawOfficialEmail = (siteSettings?.officialEmail || ACADEMY_EMAIL).trim();
  const officialEmail = /^[^\s@?#&]+@[^\s@?#&]+\.[^\s@?#&]+$/.test(rawOfficialEmail)
    ? rawOfficialEmail
    : ACADEMY_EMAIL;
  const facebookUrl = siteSettings?.facebookUrl?.startsWith('https://')
    ? siteSettings.facebookUrl
    : ACADEMY_FACEBOOK;

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<'courses' | 'resources' | null>(null);
  const [mobileSubmenu, setMobileSubmenu] = useState<'courses' | 'resources' | null>(null);
  const [tickerPaused, setTickerPaused] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const navContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const updateProgress = () => {
      const doc = document.documentElement;
      const total = doc.scrollHeight - window.innerHeight;
      if (total <= 0) {
        setScrollProgress(0);
        return;
      }
      setScrollProgress(Math.min(1, Math.max(0, window.scrollY / total)));
    };
    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (navContainerRef.current && !navContainerRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenDropdown(null);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const urgentNotices = notices.filter((n) => n.isUrgent);
  const tickerItems = urgentNotices.length > 0 ? urgentNotices : notices.slice(0, 3);

  const courseDropdownItems = [
    { href: '/courses/', label: isEn ? 'All Courses Overview' : isAr ? 'جميع الدورات' : 'সকল কোর্স দেখুন' },
    { href: '/courses/noorani-qaida/', label: isEn ? 'Noorani Qaida' : isAr ? 'القاعدة النورانية' : 'নূরানী কায়দা' },
    { href: '/courses/quran-with-tajweed/', label: isEn ? 'Quran with Tajweed' : isAr ? 'القرآن بالتجويد' : 'তাজবীদসহ কুরআন' },
    { href: '/courses/hifz-ul-quran/', label: isEn ? 'Hifz-ul-Quran' : isAr ? 'تحفيظ القرآن' : 'হিফজুল কুরআন' },
    { href: '/courses/islamic-studies/', label: isEn ? 'Islamic Studies' : isAr ? 'الدراسات الإسلامية' : 'ইসলামিক স্টাডিজ' },
    { href: '/courses/arabic-language/', label: isEn ? 'Arabic Language' : isAr ? 'اللغة العربية' : 'আরবি ভাষা' },
  ];

  const resourceDropdownItems = [
    { href: '/how-classes-work/', label: isEn ? 'How Classes Work' : isAr ? 'كيف تُقدّم الدروس' : 'যেভাবে ক্লাস হয়' },
    { href: '/teaching-method/', label: isEn ? 'Our Teaching Method' : isAr ? 'منهجية التعليم' : 'শিক্ষাদান পদ্ধতি' },
    { href: '/testimonials/', label: isEn ? 'Testimonials' : isAr ? 'آراء الطلاب' : 'অভিভাবকদের মতামত' },
    { href: '/student-progress/', label: isEn ? 'Student Progress' : isAr ? 'متابعة التقدم' : 'শিক্ষার্থীদের অগ্রগতি' },
    { href: '/gallery/', label: isEn ? 'Gallery' : isAr ? 'المعرض' : 'ছবি ও ভিডিও গ্যালারি' },
    { href: '/blog/', label: isEn ? 'Blog & Islamic Guides' : isAr ? 'المدونة والمقالات' : 'ব্লগ ও ইসলামিক গাইড' },
    { href: '/faq/', label: isEn ? 'FAQ' : isAr ? 'الأسئلة الشائعة' : 'সচরাচর জিজ্ঞাসা' },
    { href: '/admission/', label: isEn ? 'Student Admission' : isAr ? 'طلب التسجيل' : 'অনলাইন ভর্তি আবেদন' },
    { href: '/join-us/', label: isEn ? 'Join Our Academy' : isAr ? 'انضم إلينا' : 'শিক্ষক হিসেবে যুক্ত হোন' },
  ];

  const isActive = (href: string) => {
    if (href === '/') return currentPath === '/';
    return currentPath === href;
  };
  const isCoursesActive = currentPath.startsWith('/courses/');
  const isResourcesActive = [
    '/how-classes-work/',
    '/teaching-method/',
    '/testimonials/',
    '/student-progress/',
    '/gallery/',
    '/blog/',
    '/faq/',
    '/admission/',
    '/join-us/',
  ].some((p) => currentPath.startsWith(p));

  const goTo = (href: string) => {
    setMobileMenuOpen(false);
    setOpenDropdown(null);
    onNavigatePath(href);
  };

  return (
    <header className="w-full relative z-40">
      {/* Row 1: Top Utility Strip */}
      <div className="w-full bg-gradient-to-r from-[#07291F] via-[#0B3D2E] to-[#07291F] text-white border-b border-[#D4AF37]/30">
        <div className="max-w-[1280px] mx-auto px-3 sm:px-6 min-h-10 py-1.5 flex items-center justify-between gap-2 sm:gap-4">
          <div className="flex items-center gap-2.5 sm:gap-4 text-[11.5px] sm:text-[12.5px] font-medium text-[#f7e7b4] min-w-0">
            <span className="hidden md:inline-flex items-center text-white/90 whitespace-nowrap shrink-0">
              {isEn ? `Est. 2020 · ${ACADEMY_TRUST_STATEMENT}` : 'স্থাপিত ২০২০ · বিশ্বব্যাপী ৩০০+ শিক্ষার্থীর আস্থা'}
            </span>
            <span aria-hidden="true" className="hidden md:inline-block h-3.5 w-px bg-[#c7a948]/40 shrink-0" />
            <a
              href={`tel:${helplineTel}`}
              className="inline-flex items-center gap-1 hover:text-[#ebb834] transition-colors whitespace-nowrap shrink-0 tabular-nums"
              title={isEn ? 'WhatsApp & Helpline' : 'হেল্পলাইন ও হোয়াটসঅ্যাপ'}
            >
              <Phone className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#ebb834] shrink-0" />
              <span>{helplinePhone}</span>
            </a>
            <a
              href={`mailto:${officialEmail}`}
              className="hidden xl:inline-flex items-center gap-1.5 hover:text-[#ebb834] transition-colors whitespace-nowrap shrink-0"
              title={isEn ? 'Official Email' : 'অফিশিয়াল ইমেইল'}
            >
              <Mail className="w-3.5 h-3.5 text-[#ebb834] shrink-0" />
              <span>{officialEmail}</span>
            </a>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href={facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="hidden sm:inline-flex items-center justify-center w-6 h-6 rounded-full bg-white/10 hover:bg-[#1877F2] text-[#f5df98] hover:text-white transition-colors"
            >
              <svg className="w-3 h-3 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5.02 3.66 9.18 8.44 9.94v-7.03H7.9v-2.91h2.54V9.85c0-2.52 1.49-3.91 3.77-3.91 1.09 0 2.24.2 2.24.2v2.47h-1.26c-1.24 0-1.63.78-1.63 1.57v1.88h2.78l-.44 2.91h-2.34V22c4.78-.76 8.44-4.92 8.44-9.94z" />
              </svg>
            </a>

            <div
              className="inline-flex items-center rounded-full border border-[#c7a948]/80 p-0.5 bg-[#01391c]"
              role="group"
              aria-label="Language switcher"
            >
              {(
                [
                  { code: 'bn', label: 'বাংলা' },
                  { code: 'en', label: 'EN' },
                ] as { code: Language; label: string }[]
              ).map((opt) => (
                <button
                  key={opt.code}
                  type="button"
                  onClick={() => setLang(opt.code)}
                  className={`px-2 sm:px-3 py-0.5 text-[11px] sm:text-[12px] font-semibold rounded-full transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    lang === opt.code
                      ? 'bg-[#e3b130] text-[#11241a]'
                      : 'text-white/90 hover:text-[#f2cf69]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Row 2: Crisp White Official Brand Band */}
      <div className="w-full bg-gradient-to-b from-white to-[#fbfcf9] py-2.5 sm:py-3">
        <div className="max-w-[1280px] mx-auto px-3 sm:px-6 flex flex-col md:flex-row md:items-center md:justify-between gap-2.5 md:gap-4 lg:gap-6">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              goTo('/');
            }}
            className="flex items-center justify-center md:justify-start text-left group min-w-0 max-w-full"
            aria-label={t.brandTitle}
          >
            <picture className="block max-w-full">
              <source
                type="image/webp"
                srcSet="/assets/optimized/academy-logo-700.webp 700w, /assets/optimized/academy-logo-1400.webp 1400w"
                sizes="(max-width: 640px) 350px, (max-width: 1024px) 460px, 600px"
              />
              <img
                src="/assets/aistudio/Easy_Learn_Quran_BD_logo__1__d2c8d0c5.png"
                alt="সহজ কুরআন শিক্ষা বাংলাদেশ — Easy Learn Quran Bangladesh"
                width={1400}
                height={210}
                decoding="async"
                fetchPriority="high"
                referrerPolicy="no-referrer"
                className="block w-full max-w-[350px] sm:max-w-[460px] md:max-w-[420px] lg:max-w-[540px] xl:max-w-[600px] h-auto object-contain select-none mix-blend-multiply transition-opacity duration-200 group-hover:opacity-95"
              />
            </picture>
          </a>

          <div className="grid grid-cols-2 md:flex items-center gap-2 sm:gap-2.5 lg:gap-3 w-full md:w-auto shrink-0 md:self-center">
            {user ? (
              <button
                type="button"
                onClick={() => onOpenPortal(isAdmin ? 'admin' : 'student')}
                className="btn-gold-shimmer min-w-0 inline-flex items-center justify-center gap-1.5 px-3 sm:px-4 lg:px-5 py-2 md:py-2.5 rounded-full bg-gradient-to-r from-[#ebb834] via-[#f4c94b] to-[#ebb834] text-[#122119] font-bold text-[12.5px] sm:text-[13.5px] lg:text-[14.5px] shadow-sm cursor-pointer whitespace-nowrap"
              >
                <LayoutDashboard className="w-4 h-4 shrink-0" />
                <span className="truncate">{t.dashboardBtn}</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={onOpenAuth}
                className="btn-gold-shimmer min-w-0 inline-flex items-center justify-center gap-1.5 px-3 sm:px-4 lg:px-5 py-2 md:py-2.5 rounded-full bg-gradient-to-r from-[#ebb834] via-[#f4c94b] to-[#ebb834] text-[#122119] font-bold text-[12.5px] sm:text-[13.5px] lg:text-[14.5px] shadow-sm cursor-pointer whitespace-nowrap"
              >
                <LogIn className="w-4 h-4 shrink-0" />
                <span className="truncate">{t.loginBtn}</span>
              </button>
            )}

            <a
              href="/free-trial/"
              onClick={(e) => {
                e.preventDefault();
                goTo('/free-trial/');
              }}
              className="btn-crimson-hover min-w-0 inline-flex items-center justify-center gap-1.5 px-3 sm:px-4 lg:px-5 py-2 md:py-2.5 rounded-full bg-gradient-to-r from-[#a50c24] to-[#88091c] hover:from-[#92091e] hover:to-[#700616] text-white font-bold text-[12.5px] sm:text-[13.5px] lg:text-[14.5px] shadow-sm whitespace-nowrap"
            >
              <CalendarCheck className="w-4 h-4 shrink-0" />
              <span className="truncate">
                {isEn ? 'Book Free Trial' : isAr ? 'حصة تجريبية' : 'ফ্রি ট্রায়াল বুক'}
              </span>
            </a>
          </div>
        </div>
      </div>

      {/* Row 3: Sticky Emerald Navigation Bar */}
      <nav
        ref={navContainerRef}
        className="w-full bg-gradient-to-r from-[#0B3D2E] via-[#064E3B] to-[#0B3D2E] text-white sticky top-0 z-40 shadow-md relative"
        aria-label="Primary navigation"
      >
        <div className="max-w-[1280px] mx-auto px-3 sm:px-6 h-12 flex items-center justify-between gap-2">
          {/* Desktop Navigation: Home | About Us | Courses ▼ | Teachers | Course Fees | Resources ▼ | Contact | Book Free Trial */}
          <div className="hidden lg:flex items-center justify-between w-full gap-1">
            <div className="flex items-center gap-0.5 xl:gap-1">
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  goTo('/');
                }}
                data-active={isActive('/')}
                className={`nav-link-underline relative inline-flex items-center gap-1.5 px-3 h-12 text-[14px] font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  isActive('/') ? 'text-[#E9D8A6] bg-white/5' : 'text-white hover:text-[#E9D8A6] hover:bg-white/5'
                }`}
              >
                <Home className="w-4 h-4" />
                <span>{isEn ? 'Home' : isAr ? 'الرئيسية' : 'মূল পাতা'}</span>
              </a>

              <a
                href="/about-us/"
                onClick={(e) => {
                  e.preventDefault();
                  goTo('/about-us/');
                }}
                data-active={isActive('/about-us/')}
                className={`nav-link-underline relative inline-flex items-center px-3 h-12 text-[14px] font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  isActive('/about-us/') ? 'text-[#E9D8A6] bg-white/5' : 'text-white hover:text-[#E9D8A6] hover:bg-white/5'
                }`}
              >
                {isEn ? 'About Us' : isAr ? 'من نحن' : 'আমাদের সম্পর্কে'}
              </a>

              {/* Courses Dropdown */}
              <div className="relative shrink-0">
                <button
                  type="button"
                  onClick={() => setOpenDropdown((prev) => (prev === 'courses' ? null : 'courses'))}
                  aria-expanded={openDropdown === 'courses'}
                  aria-haspopup="menu"
                  className={`inline-flex items-center gap-1 px-3 h-12 text-[14px] font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    openDropdown === 'courses' || isCoursesActive
                      ? 'bg-[#024825] text-[#f7d87c]'
                      : 'text-white hover:bg-[#024825]/45 hover:text-[#f7d87c]'
                  }`}
                >
                  <span>{isEn ? 'Courses' : isAr ? 'الدورات' : 'কোর্সসমূহ'}</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${
                      openDropdown === 'courses' ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openDropdown === 'courses' && (
                  <div
                    role="menu"
                    className={`animate-modal-in absolute top-full mt-0 w-64 bg-white text-[#122119] rounded-b-2xl border-x border-b border-emerald-900/15 border-t-[3px] border-t-[#ebb834] shadow-[0_20px_45px_-12px_rgba(1,49,24,0.35)] p-2 z-50 ${
                      isAr ? 'right-0' : 'left-0'
                    }`}
                  >
                    {courseDropdownItems.map((item, idx) => (
                      <a
                        key={item.href}
                        href={item.href}
                        role="menuitem"
                        onClick={(e) => {
                          e.preventDefault();
                          goTo(item.href);
                        }}
                        className={`block px-3.5 py-2.5 rounded-lg text-[13.5px] transition-colors ${
                          idx === 0
                            ? 'font-bold text-[#036635] border-b border-emerald-900/10 rounded-b-none mb-1 hover:bg-[#edf5ef]'
                            : isActive(item.href)
                            ? 'font-bold bg-[#edf5ef] text-[#036635]'
                            : 'font-semibold text-[#162b20] hover:bg-[#edf5ef] hover:text-[#036635]'
                        }`}
                      >
                        {item.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>

              <a
                href="/teachers/"
                onClick={(e) => {
                  e.preventDefault();
                  goTo('/teachers/');
                }}
                data-active={isActive('/teachers/')}
                className={`nav-link-underline relative inline-flex items-center px-3 h-12 text-[14px] font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  isActive('/teachers/') ? 'text-[#E9D8A6] bg-white/5' : 'text-white hover:text-[#E9D8A6] hover:bg-white/5'
                }`}
              >
                {isEn ? 'Teachers' : isAr ? 'المعلمون' : 'শিক্ষকবৃন্দ'}
              </a>

              <a
                href="/course-fees/"
                onClick={(e) => {
                  e.preventDefault();
                  goTo('/course-fees/');
                }}
                data-active={isActive('/course-fees/')}
                className={`nav-link-underline relative inline-flex items-center px-3 h-12 text-[14px] font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  isActive('/course-fees/') ? 'text-[#E9D8A6] bg-white/5' : 'text-white hover:text-[#E9D8A6] hover:bg-white/5'
                }`}
              >
                {isEn ? 'Course Fees' : isAr ? 'الرسوم' : 'কোর্স ফি'}
              </a>

              {/* Resources Dropdown */}
              <div className="relative shrink-0">
                <button
                  type="button"
                  onClick={() => setOpenDropdown((prev) => (prev === 'resources' ? null : 'resources'))}
                  aria-expanded={openDropdown === 'resources'}
                  aria-haspopup="menu"
                  className={`inline-flex items-center gap-1 px-3 h-12 text-[14px] font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    openDropdown === 'resources' || isResourcesActive
                      ? 'bg-[#024825] text-[#f7d87c]'
                      : 'text-white hover:bg-[#024825]/45 hover:text-[#f7d87c]'
                  }`}
                >
                  <span>{isEn ? 'Resources' : isAr ? 'المصادر' : 'রিসোর্স ও আরও'}</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${
                      openDropdown === 'resources' ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openDropdown === 'resources' && (
                  <div
                    role="menu"
                    className={`animate-modal-in absolute top-full mt-0 w-72 bg-white text-[#122119] rounded-b-2xl border-x border-b border-emerald-900/15 border-t-[3px] border-t-[#ebb834] shadow-[0_20px_45px_-12px_rgba(1,49,24,0.35)] p-2 z-50 ${
                      isAr ? 'right-0' : 'left-0'
                    }`}
                  >
                    <div className="grid grid-cols-1 gap-0.5">
                      {resourceDropdownItems.map((item) => (
                        <a
                          key={item.href}
                          href={item.href}
                          role="menuitem"
                          onClick={(e) => {
                            e.preventDefault();
                            goTo(item.href);
                          }}
                          className={`block px-3.5 py-2 rounded-lg text-[13.5px] font-semibold transition-colors ${
                            isActive(item.href)
                              ? 'bg-[#edf5ef] text-[#036635]'
                              : 'text-[#162b20] hover:bg-[#edf5ef] hover:text-[#036635]'
                          }`}
                        >
                          {item.label}
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <a
                href="/contact/"
                onClick={(e) => {
                  e.preventDefault();
                  goTo('/contact/');
                }}
                data-active={isActive('/contact/')}
                className={`nav-link-underline relative inline-flex items-center px-3 h-12 text-[14px] font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  isActive('/contact/') ? 'text-[#E9D8A6] bg-white/5' : 'text-white hover:text-[#E9D8A6] hover:bg-white/5'
                }`}
              >
                {isEn ? 'Contact' : isAr ? 'تواصل' : 'যোগাযোগ'}
              </a>
            </div>

            <a
              href="/free-trial/"
              onClick={(e) => {
                e.preventDefault();
                goTo('/free-trial/');
              }}
              className="btn-gold-shimmer inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#E9D8A6] text-[#0B3D2E] font-bold text-[13px] whitespace-nowrap shrink-0 shadow-xs"
            >
              <CalendarCheck className="w-3.5 h-3.5" />
              <span>{isEn ? 'Book Free Trial' : isAr ? 'احجز الآن' : 'ফ্রি ট্রায়াল'}</span>
            </a>
          </div>

          {/* Mobile & Tablet Bar */}
          <div className="flex lg:hidden items-center justify-between w-full">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                goTo('/');
              }}
              className="inline-flex items-center gap-1.5 text-[14.5px] font-semibold text-white whitespace-nowrap shrink-0"
            >
              <Home className="w-4 h-4 text-[#ebb834]" />
              <span>{isEn ? 'Home' : 'মূল পাতা'}</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md hover:bg-[#02522a] text-white cursor-pointer text-[13.5px] font-semibold"
              aria-label="Toggle menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              <span>{isEn ? 'Menu' : 'মেনু'}</span>
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="animate-accordion lg:hidden bg-[#0B3D2E] border-t border-[#D4AF37]/25 px-4 py-3.5 space-y-1.5 max-h-[75dvh] overflow-y-auto">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                goTo('/');
              }}
              className="flex items-center gap-2 px-3 py-2.5 rounded-lg text-[14px] font-semibold text-white hover:bg-white/10"
            >
              <Home className="w-4 h-4 text-[#ebb834]" />
              {isEn ? 'Home' : 'মূল পাতা'}
            </a>
            <a
              href="/about-us/"
              onClick={(e) => {
                e.preventDefault();
                goTo('/about-us/');
              }}
              className="block px-3 py-2.5 rounded-lg text-[14px] font-semibold text-white hover:bg-white/10"
            >
              {isEn ? 'About Us' : 'আমাদের সম্পর্কে'}
            </a>

            {/* Collapsible Courses */}
            <div>
              <button
                type="button"
                onClick={() => setMobileSubmenu((s) => (s === 'courses' ? null : 'courses'))}
                className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-[14px] font-semibold text-white hover:bg-white/10 cursor-pointer"
              >
                <span>{isEn ? 'Courses' : 'কোর্সসমূহ'}</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${mobileSubmenu === 'courses' ? 'rotate-180' : ''}`}
                />
              </button>
              {mobileSubmenu === 'courses' && (
                <div className="pl-4 space-y-1 pb-1">
                  {courseDropdownItems.map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={(e) => {
                        e.preventDefault();
                        goTo(item.href);
                      }}
                      className="block px-3 py-2 rounded-lg text-[13.5px] text-white/90 hover:bg-white/10 hover:text-[#f7d87c]"
                    >
                      {item.label}
                    </a>
                  ))}
                </div>
              )}
            </div>

            <a
              href="/teachers/"
              onClick={(e) => {
                e.preventDefault();
                goTo('/teachers/');
              }}
              className="block px-3 py-2.5 rounded-lg text-[14px] font-semibold text-white hover:bg-white/10"
            >
              {isEn ? 'Teachers' : 'শিক্ষকবৃন্দ'}
            </a>
            <a
              href="/course-fees/"
              onClick={(e) => {
                e.preventDefault();
                goTo('/course-fees/');
              }}
              className="block px-3 py-2.5 rounded-lg text-[14px] font-semibold text-white hover:bg-white/10"
            >
              {isEn ? 'Course Fees' : 'কোর্স ফি ও প্যাকেজ'}
            </a>

            {/* Collapsible Resources */}
            <div>
              <button
                type="button"
                onClick={() => setMobileSubmenu((s) => (s === 'resources' ? null : 'resources'))}
                className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-[14px] font-semibold text-white hover:bg-white/10 cursor-pointer"
              >
                <span>{isEn ? 'Resources & More' : 'রিসোর্স ও আরও'}</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${mobileSubmenu === 'resources' ? 'rotate-180' : ''}`}
                />
              </button>
              {mobileSubmenu === 'resources' && (
                <div className="pl-4 space-y-1 pb-1">
                  {resourceDropdownItems.map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={(e) => {
                        e.preventDefault();
                        goTo(item.href);
                      }}
                      className="block px-3 py-2 rounded-lg text-[13.5px] text-white/90 hover:bg-white/10 hover:text-[#f7d87c]"
                    >
                      {item.label}
                    </a>
                  ))}
                </div>
              )}
            </div>

            <a
              href="/contact/"
              onClick={(e) => {
                e.preventDefault();
                goTo('/contact/');
              }}
              className="block px-3 py-2.5 rounded-lg text-[14px] font-semibold text-white hover:bg-white/10"
            >
              {isEn ? 'Contact' : 'যোগাযোগ'}
            </a>

            <div className="pt-2.5 border-t border-white/15 flex gap-2">
              <a
                href="/free-trial/"
                onClick={(e) => {
                  e.preventDefault();
                  goTo('/free-trial/');
                }}
                className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 rounded-full bg-[#a50c24] text-white font-bold text-[13.5px]"
              >
                <CalendarCheck className="w-4 h-4" />
                {isEn ? 'Free Trial' : 'ফ্রি ট্রায়াল'}
              </a>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  if (user) {
                    onOpenPortal(isAdmin ? 'admin' : 'student');
                  } else {
                    onOpenAuth();
                  }
                }}
                className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 rounded-full bg-[#ebb834] text-[#122119] font-bold text-[13.5px] cursor-pointer"
              >
                {user ? <LayoutDashboard className="w-4 h-4" /> : <LogIn className="w-4 h-4" />}
                {user ? t.dashboardBtn : t.loginBtn}
              </button>
            </div>
          </div>
        )}

        <div className="relative w-full h-[3px] islamic-gold-stripe" aria-hidden="true">
          <div
            className="scroll-progress-line absolute inset-0 bg-[#f9e69d]/90 shadow-[0_0_8px_rgba(249,230,157,0.75)]"
            style={{ transform: `scaleX(${scrollProgress})` }}
          />
        </div>
      </nav>

      {/* Row 4: Urgent Announcement Ticker Strip (Homepage only for clean sub-page headers) */}
      {showTicker && (
        <div className="w-full bg-gradient-to-r from-[#fbfaf2] via-white to-[#fbfaf2] border-b border-emerald-900/12">
          <div className="max-w-[1280px] mx-auto px-3 sm:px-6 h-11 sm:h-12 flex items-center gap-2.5 sm:gap-5">
            <a
              href="/how-classes-work/"
              onClick={(e) => {
                e.preventDefault();
                goTo('/how-classes-work/');
              }}
              className="btn-crimson-hover inline-flex items-center gap-1 sm:gap-1.5 px-3 sm:px-4 py-1 sm:py-1.5 rounded-full bg-gradient-to-r from-[#a80c24] to-[#88091c] text-white text-[12px] sm:text-[13px] font-bold shadow-xs whitespace-nowrap shrink-0"
            >
              <Bell className="w-3.5 h-3.5" />
              {t.urgentLabel}
            </a>

            <div className="flex-1 overflow-hidden relative">
              <div className={`ticker-track ${tickerPaused ? 'paused' : ''}`}>
                {[...tickerItems, ...tickerItems].map((notice, idx) => {
                  const label = isEn
                    ? notice.titleEn
                    : isAr
                    ? notice.titleAr || notice.titleEn
                    : notice.titleBn;
                  return (
                    <button
                      key={`${notice.id}-${idx}`}
                      type="button"
                      onClick={() => onNoticeClick(notice)}
                      className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#1b2e23] hover:text-[#036635] transition-colors cursor-pointer"
                    >
                      <Star className="w-3.5 h-3.5 text-[#ebb834] fill-[#ebb834] shrink-0" />
                      <span>{label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setTickerPaused((p) => !p)}
              className="w-8 h-8 rounded-full border border-emerald-900/20 hover:border-[#036635] text-[#036635] flex items-center justify-center transition-colors cursor-pointer shrink-0"
              aria-label={tickerPaused ? 'Resume announcements' : 'Pause announcements'}
            >
              {tickerPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
