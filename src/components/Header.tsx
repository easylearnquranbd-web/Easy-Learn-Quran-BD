import React, { useEffect, useRef, useState } from 'react';
import {
  Bell,
  ChevronDown,
  GraduationCap,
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
import { getSectionHref } from '../seo/routes';
import type { Language, Notice, SiteSettings, UserProfile } from '../types';

interface HeaderProps {
  lang: Language;
  setLang: (lang: Language) => void;
  user: UserProfile | null;
  isAdmin: boolean;
  notices: Notice[];
  siteSettings?: SiteSettings;
  onOpenAuth: () => void;
  onOpenPortal: (tab?: 'student' | 'admin') => void;
  onNavigate: (sectionId: string) => void;
  onNoticeClick: (notice: Notice) => void;
}

export const Header: React.FC<HeaderProps> = ({
  lang,
  setLang,
  user,
  isAdmin,
  notices,
  siteSettings,
  onOpenAuth,
  onOpenPortal,
  onNavigate,
  onNoticeClick,
}) => {
  const t = TRANSLATIONS[lang];
  const helplinePhone = siteSettings?.helplinePhone || '+8801518-494454';
  const helplineTel = helplinePhone.replace(/[^0-9+]/g, '');
  const rawOfficialEmail = (siteSettings?.officialEmail || 'easylearnquranbd@gmail.com').trim();
  const officialEmail = /^[^\s@?#&]+@[^\s@?#&]+\.[^\s@?#&]+$/.test(rawOfficialEmail)
    ? rawOfficialEmail
    : 'easylearnquranbd@gmail.com';
  const establishedText =
    lang === 'en'
      ? siteSettings?.establishedEn || t.established
      : siteSettings?.establishedBn || t.established;
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [tickerPaused, setTickerPaused] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const moreRef = useRef<HTMLDivElement | null>(null);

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
      if (moreRef.current && !moreRef.current.contains(event.target as Node)) {
        setMoreOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMoreOpen(false);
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

  const primaryLinks = [
    { id: 'home', label: t.nav.home, icon: true },
    { id: 'about', label: t.nav.about },
    { id: 'courses', label: t.nav.courses },
    { id: 'packages', label: t.nav.packages },
    { id: 'trial', label: t.nav.trial },
  ];

  const trailingLinks = [
    { id: 'admission', label: t.nav.admission },
    { id: 'contact', label: t.nav.contact },
  ];

  const moreGroups = [
    {
      heading: lang === 'en' ? 'Academy & Learning' : lang === 'ar' ? 'الأكاديمية والتعليم' : 'একাডেমি ও শিক্ষা',
      items: [
        { id: 'routine', label: t.nav.routine },
        { id: 'how-it-works', label: t.nav.howItWorks },
        { id: 'methodology', label: t.nav.methodology },
        { id: 'teachers', label: t.nav.teachers },
        { id: 'student-progress', label: t.nav.progress },
      ],
    },
    {
      heading: lang === 'en' ? 'Community & Resources' : lang === 'ar' ? 'المجتمع والمصادر' : 'রিসোর্স ও কমিউনিটি',
      items: [
        { id: 'notices', label: t.nav.notices },
        { id: 'resources', label: t.nav.resources },
        { id: 'gallery', label: t.nav.gallery },
        { id: 'testimonials', label: t.nav.testimonials },
        { id: 'faq', label: t.nav.faq },
        { id: 'join-us', label: t.nav.joinUs },
      ],
    },
  ];

  const handleLinkClick = (id: string) => {
    setMobileMenuOpen(false);
    setMoreOpen(false);
    onNavigate(id);
  };

  return (
    <header className="w-full relative z-40">
      {/* Row 1: Top Dark Forest Utility Strip */}
      <div className="w-full bg-gradient-to-r from-[#01361a] via-[#024a25] to-[#01361a] text-white border-b border-[#ebb834]/30 relative">
        <div className="max-w-[1280px] mx-auto px-3 sm:px-6 min-h-10 sm:min-h-11 py-1.5 flex items-center justify-between gap-2 sm:gap-4">
          {/* Left: Official Helpline & Email */}
          <div className="flex items-center gap-2.5 sm:gap-4 text-[11.5px] sm:text-[12.5px] font-medium text-[#f7e7b4] min-w-0">
            <a
              href={`tel:${helplineTel}`}
              className="inline-flex items-center gap-1 sm:gap-1.5 hover:text-[#ebb834] transition-colors whitespace-nowrap shrink-0 tabular-nums"
              title={lang === 'en' ? 'Helpline & WhatsApp' : 'হেল্পলাইন ও হোয়াটসঅ্যাপ'}
            >
              <Phone className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#ebb834] shrink-0" />
              <span>{helplinePhone}</span>
            </a>
            <span aria-hidden="true" className="hidden lg:inline-block h-3.5 w-px bg-[#c7a948]/40 shrink-0" />
            <a
              href={`mailto:${officialEmail}`}
              className="hidden lg:inline-flex items-center gap-1.5 hover:text-[#ebb834] transition-colors whitespace-nowrap shrink-0"
              title={lang === 'en' ? 'Official Email' : 'অফিশিয়াল ইমেইল'}
            >
              <Mail className="w-3.5 h-3.5 text-[#ebb834] shrink-0" />
              <span>{officialEmail}</span>
            </a>
          </div>

          {/* Right: Language switcher, Established & Login */}
          <div className="flex items-center justify-end gap-1.5 sm:gap-2.5 lg:gap-3 shrink-0">
          {/* Language switcher pill matching screenshot */}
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

          {/* Established badge matching screenshot */}
          <div className="hidden sm:inline-flex items-center px-2.5 sm:px-3 py-1 rounded-full border border-[#c7a948]/70 bg-[#01391c]/80 text-[#f5df98] text-[11.5px] sm:text-[12px] font-medium whitespace-nowrap shrink-0">
            {establishedText}
          </div>
          </div>
        </div>
      </div>

      {/* Row 2: Crisp White Brand Identity Band */}
      <div className="w-full bg-gradient-to-b from-white to-[#fbfcf9] py-2.5 sm:py-3">
        <div className="max-w-[1280px] mx-auto px-3 sm:px-6 flex flex-col md:flex-row md:items-center md:justify-between gap-2.5 md:gap-4 lg:gap-6">
          {/* Exact Official Academy Horizontal Logo Banner (1400x210) */}
          <button
            type="button"
            onClick={() => handleLinkClick('home')}
            className="flex items-center justify-center md:justify-start text-left cursor-pointer group min-w-0 max-w-full"
            aria-label={t.brandTitle}
          >
            <span className="sr-only">
              {t.brandTitle} — {t.brandTagline}
            </span>
            <img
              src="/assets/aistudio/Easy_Learn_Quran_BD_logo__1__d2c8d0c5.png"
              alt="সহজ কুরআন শিক্ষা বাংলাদেশ — Easy Learn Quran Bangladesh"
              width={1400}
              height={210}
              decoding="async"
              fetchPriority="high"
              referrerPolicy="no-referrer"
              className="block w-full max-w-[360px] sm:max-w-[460px] md:max-w-[420px] lg:max-w-[540px] xl:max-w-[620px] h-auto object-contain select-none mix-blend-multiply transition-opacity duration-200 group-hover:opacity-95"
            />
          </button>

          {/* Right Action Buttons (visible on mobile, tablet & desktop) */}
          <div className="grid grid-cols-2 md:flex items-center gap-2 sm:gap-2.5 lg:gap-3 w-full md:w-auto shrink-0 md:self-center">
            {user ? (
              <button
                type="button"
                onClick={() => onOpenPortal(isAdmin ? 'admin' : 'student')}
                className="btn-gold-shimmer min-w-0 inline-flex items-center justify-center gap-1.5 sm:gap-2 px-2.5 sm:px-3.5 md:px-4 lg:px-6 py-2 md:py-2.5 rounded-full bg-gradient-to-r from-[#ebb834] via-[#f4c94b] to-[#ebb834] hover:from-[#e0ab25] hover:to-[#d9a422] text-[#122119] font-bold text-[12.5px] sm:text-[13.5px] lg:text-[15px] shadow-sm cursor-pointer whitespace-nowrap"
              >
                <LayoutDashboard className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                <span className="truncate">{t.dashboardBtn}</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={onOpenAuth}
                className="btn-gold-shimmer min-w-0 inline-flex items-center justify-center gap-1.5 sm:gap-2 px-2.5 sm:px-3.5 md:px-4 lg:px-6 py-2 md:py-2.5 rounded-full bg-gradient-to-r from-[#ebb834] via-[#f4c94b] to-[#ebb834] hover:from-[#e0ab25] hover:to-[#d9a422] text-[#122119] font-bold text-[12.5px] sm:text-[13.5px] lg:text-[15px] shadow-sm cursor-pointer whitespace-nowrap"
              >
                <LogIn className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                <span className="truncate">{t.loginBtn}</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => handleLinkClick('admission')}
              className="btn-crimson-hover min-w-0 inline-flex items-center justify-center gap-1.5 sm:gap-2 px-2.5 sm:px-3.5 md:px-4 lg:px-6 py-2 md:py-2.5 rounded-full bg-gradient-to-r from-[#a50c24] to-[#88091c] hover:from-[#92091e] hover:to-[#700616] text-white font-bold text-[12.5px] sm:text-[13.5px] lg:text-[15px] shadow-sm cursor-pointer whitespace-nowrap"
            >
              <GraduationCap className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
              <span className="truncate">{t.admissionBtn}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Row 3: Emerald Green Main Navigation Bar with Animated Golden Bottom Stripe */}
      <nav
        className="w-full bg-gradient-to-r from-[#02542b] via-[#036b37] to-[#02542b] text-white sticky top-0 z-40 shadow-md relative"
        aria-label="Primary navigation"
      >
        <div className="max-w-[1280px] mx-auto px-3 sm:px-6 h-12 flex items-center justify-between gap-4">
          {/* Desktop nav links with accessible More dropdown */}
          <div className="hidden lg:flex items-center gap-1 xl:gap-1.5">
            {primaryLinks.map((item) => (
              <a
                key={item.id}
                href={getSectionHref(item.id)}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.id);
                }}
                className="relative group inline-flex items-center gap-1.5 px-2.5 lg:px-3.5 h-12 text-[13.5px] lg:text-[14.5px] font-semibold text-white hover:bg-[#024825]/65 hover:text-[#f7d87c] transition-colors whitespace-nowrap shrink-0"
              >
                {item.icon && <Home className="w-4 h-4" />}
                {item.label}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-0 left-2.5 right-2.5 h-[2px] bg-[#f5c842] scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-center rounded-full"
                />
              </a>
            ))}

            {/* More Dropdown */}
            <div ref={moreRef} className="relative shrink-0">
              <button
                type="button"
                onClick={() => setMoreOpen((prev) => !prev)}
                aria-expanded={moreOpen}
                aria-haspopup="menu"
                className={`relative group inline-flex items-center gap-1 px-2.5 lg:px-3.5 h-12 text-[13.5px] lg:text-[14.5px] font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  moreOpen
                    ? 'bg-[#024825] text-[#f7d87c]'
                    : 'text-white hover:bg-[#024825]/65 hover:text-[#f7d87c]'
                }`}
              >
                <span>{t.nav.more}</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${moreOpen ? 'rotate-180' : ''}`}
                />
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute bottom-0 left-2.5 right-2.5 h-[2px] bg-[#f5c842] transition-transform duration-200 origin-center rounded-full ${
                    moreOpen ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </button>

              {moreOpen && (
                <div
                  role="menu"
                  className={`animate-modal-in absolute top-full mt-0 w-[440px] max-w-[calc(100vw-2rem)] bg-white text-[#122119] rounded-b-2xl border-x border-b border-emerald-900/15 border-t-[3px] border-t-[#ebb834] shadow-[0_20px_45px_-12px_rgba(1,49,24,0.35)] p-5 z-50 ${
                    lang === 'ar' ? 'right-0' : 'left-0'
                  }`}
                >
                  <div className="grid grid-cols-2 gap-5">
                    {moreGroups.map((group) => (
                      <div key={group.heading}>
                        <p className="text-[12.5px] font-bold text-[#a80c24] pb-2 mb-2 border-b border-emerald-900/10">
                          {group.heading}
                        </p>
                        <div className="space-y-0.5">
                          {group.items.map((sub) => (
                            <a
                              key={sub.id}
                              href={getSectionHref(sub.id)}
                              role="menuitem"
                              onClick={(e) => {
                                e.preventDefault();
                                handleLinkClick(sub.id);
                              }}
                              className="block w-full text-left px-2.5 py-2 rounded-lg text-[13.5px] font-semibold text-[#162b20] hover:bg-[#edf5ef] hover:text-[#036635] transition-colors"
                            >
                              {sub.label}
                            </a>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {trailingLinks.map((item) => (
              <a
                key={item.id}
                href={getSectionHref(item.id)}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.id);
                }}
                className="relative group inline-flex items-center gap-1.5 px-2.5 lg:px-3.5 h-12 text-[13.5px] lg:text-[14.5px] font-semibold text-white hover:bg-[#024825]/65 hover:text-[#f7d87c] transition-colors whitespace-nowrap shrink-0"
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-0 left-2.5 right-2.5 h-[2px] bg-[#f5c842] scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-center rounded-full"
                />
              </a>
            ))}
          </div>

          {/* Mobile & Tablet left label + hamburger */}
          <div className="flex lg:hidden items-center justify-between w-full">
            <button
              type="button"
              onClick={() => handleLinkClick('home')}
              className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-white whitespace-nowrap shrink-0"
            >
              <Home className="w-4 h-4" />
              {t.nav.home}
            </button>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                className="p-2 rounded-md hover:bg-[#02522a] text-white cursor-pointer"
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile & Tablet grouped dropdown */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#024d27] border-t border-white/10 px-4 py-3 space-y-3 max-h-[75dvh] overflow-y-auto">
            <div className="grid grid-cols-2 gap-1">
              {[...primaryLinks, ...trailingLinks].map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleLinkClick(item.id)}
                  className="flex items-center gap-1.5 w-full text-left px-3 py-2.5 rounded-lg text-[14px] font-semibold text-white hover:bg-white/10 transition-colors cursor-pointer"
                >
                  {item.id === 'home' && <Home className="w-3.5 h-3.5 text-[#ebb834] shrink-0" />}
                  <span className="truncate">{item.label}</span>
                </button>
              ))}
            </div>

            {moreGroups.map((group) => (
              <div key={group.heading} className="pt-2 border-t border-white/10">
                <p className="px-3 pb-1 text-[12px] font-bold text-[#f5df98]">
                  {group.heading}
                </p>
                <div className="grid grid-cols-2 gap-1">
                  {group.items.map((sub) => (
                    <button
                      key={sub.id}
                      type="button"
                      onClick={() => handleLinkClick(sub.id)}
                      className="text-left px-3 py-2 rounded-lg text-[13.5px] font-medium text-white/90 hover:bg-white/10 hover:text-[#f7d87c] transition-colors cursor-pointer"
                    >
                      {sub.label}
                    </button>
                  ))}
                </div>
              </div>
            ))}

            <div className="pt-2 border-t border-white/10 flex gap-2">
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
                className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 rounded-full bg-[#ebb834] text-[#122119] font-bold text-sm cursor-pointer"
              >
                {user ? <LayoutDashboard className="w-4 h-4" /> : <LogIn className="w-4 h-4" />}
                {user ? t.dashboardBtn : t.loginBtn}
              </button>
            </div>
          </div>
        )}
        {/* Animated Gold Stripe + Live Reading Progress Hairline */}
        <div className="relative w-full h-[3px] islamic-gold-stripe" aria-hidden="true">
          <div
            className="scroll-progress-line absolute inset-0 bg-[#f9e69d]/90 shadow-[0_0_8px_rgba(249,230,157,0.75)]"
            style={{ transform: `scaleX(${scrollProgress})` }}
          />
        </div>
      </nav>

      {/* Row 4: Urgent Announcement Ticker Strip */}
      <div className="w-full bg-gradient-to-r from-[#fbfaf2] via-white to-[#fbfaf2] border-b border-emerald-900/12">
        <div className="max-w-[1280px] mx-auto px-3 sm:px-6 h-11 sm:h-12 flex items-center gap-2.5 sm:gap-5">
          {/* Left Crimson Pill */}
          <button
            type="button"
            onClick={() => handleLinkClick('notices')}
            className="btn-crimson-hover inline-flex items-center gap-1 sm:gap-1.5 px-3 sm:px-4 py-1 sm:py-1.5 rounded-full bg-gradient-to-r from-[#a80c24] to-[#88091c] hover:from-[#92091e] hover:to-[#700616] text-white text-[12px] sm:text-[13px] font-bold shadow-xs cursor-pointer whitespace-nowrap shrink-0"
          >
            <Bell className="w-3.5 h-3.5" />
            {t.urgentLabel}
          </button>

          {/* Scrolling announcement center */}
          <div className="flex-1 overflow-hidden relative">
            <div className={`ticker-track ${tickerPaused ? 'paused' : ''}`}>
              {[...tickerItems, ...tickerItems].map((notice, idx) => {
                const label =
                  lang === 'en'
                    ? notice.titleEn
                    : lang === 'ar'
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

          {/* Right circular Pause/Play toggle */}
          <button
            type="button"
            onClick={() => setTickerPaused((p) => !p)}
            className="w-8 h-8 rounded-full border border-emerald-900/20 hover:border-[#036635] text-[#036635] flex items-center justify-center transition-colors cursor-pointer shrink-0"
            aria-label={tickerPaused ? 'Resume announcements' : 'Pause announcements'}
            title={
              lang === 'en'
                ? tickerPaused
                  ? 'Resume'
                  : 'Pause'
                : tickerPaused
                ? 'চালু করুন'
                : 'বিরতি দিন'
            }
          >
            {tickerPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>
    </header>
  );
};
