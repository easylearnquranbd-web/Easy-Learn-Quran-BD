import React, { useState } from 'react';
import {
  Bell,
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
  const officialEmail = siteSettings?.officialEmail || 'easylearnquranbd@gmail.com';
  const establishedText =
    lang === 'en'
      ? siteSettings?.establishedEn || t.established
      : siteSettings?.establishedBn || t.established;
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [tickerPaused, setTickerPaused] = useState(false);

  const urgentNotices = notices.filter((n) => n.isUrgent);
  const tickerItems = urgentNotices.length > 0 ? urgentNotices : notices.slice(0, 3);

  const navLinks = [
    { id: 'home', label: t.nav.home, icon: true },
    { id: 'about', label: t.nav.about },
    { id: 'courses', label: t.nav.courses },
    { id: 'routine', label: t.nav.routine },
    { id: 'notices', label: t.nav.notices },
    { id: 'admission', label: t.nav.admission },
    { id: 'contact', label: t.nav.contact },
  ];

  const handleLinkClick = (id: string) => {
    setMobileMenuOpen(false);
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
          {/* Exact Official Academy Horizontal Logo Banner (551x107) */}
          <button
            type="button"
            onClick={() => handleLinkClick('home')}
            className="flex items-center justify-center md:justify-start text-left cursor-pointer group min-w-0 max-w-full"
            aria-label={t.brandTitle}
          >
            <h1 className="sr-only">
              {t.brandTitle} — {t.brandTagline}
            </h1>
            <img
              src="/assets/aistudio/logo_5b941c92.png"
              alt="সহজ কুরআন শিক্ষা বাংলাদেশ — Easy Learn Quran Bangladesh"
              width={551}
              height={107}
              referrerPolicy="no-referrer"
              className="block w-full max-w-[390px] sm:max-w-[440px] md:max-w-[380px] lg:max-w-[500px] xl:max-w-[551px] h-auto object-contain select-none transition-opacity duration-200 group-hover:opacity-95"
            />
          </button>

          {/* Right Action Buttons (visible on mobile, tablet & desktop) */}
          <div className="grid grid-cols-2 md:flex items-center gap-2 sm:gap-2.5 lg:gap-3 w-full md:w-auto shrink-0 md:self-center">
            {user ? (
              <button
                type="button"
                onClick={() => onOpenPortal(isAdmin ? 'admin' : 'student')}
                className="btn-gold-shimmer inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 md:px-4 lg:px-6 py-2 md:py-2.5 rounded-full bg-gradient-to-r from-[#ebb834] via-[#f4c94b] to-[#ebb834] hover:from-[#e0ab25] hover:to-[#d9a422] text-[#122119] font-bold text-[13.5px] md:text-[13.5px] lg:text-[15px] shadow-sm cursor-pointer whitespace-nowrap shrink-0"
              >
                <LayoutDashboard className="w-4 h-4 shrink-0" />
                {t.dashboardBtn}
              </button>
            ) : (
              <button
                type="button"
                onClick={onOpenAuth}
                className="btn-gold-shimmer inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 md:px-4 lg:px-6 py-2 md:py-2.5 rounded-full bg-gradient-to-r from-[#ebb834] via-[#f4c94b] to-[#ebb834] hover:from-[#e0ab25] hover:to-[#d9a422] text-[#122119] font-bold text-[13.5px] md:text-[13.5px] lg:text-[15px] shadow-sm cursor-pointer whitespace-nowrap shrink-0"
              >
                <LogIn className="w-4 h-4 shrink-0" />
                {t.loginBtn}
              </button>
            )}

            <button
              type="button"
              onClick={() => handleLinkClick('admission')}
              className="btn-crimson-hover inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 md:px-4 lg:px-6 py-2 md:py-2.5 rounded-full bg-gradient-to-r from-[#a50c24] to-[#88091c] hover:from-[#92091e] hover:to-[#700616] text-white font-bold text-[13.5px] md:text-[13.5px] lg:text-[15px] shadow-sm cursor-pointer whitespace-nowrap shrink-0"
            >
              <GraduationCap className="w-4 h-4 shrink-0" />
              {t.admissionBtn}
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
          {/* Desktop & Tablet nav links */}
          <div className="hidden md:flex items-center gap-0.5 lg:gap-2 overflow-x-auto no-scrollbar">
            {navLinks.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleLinkClick(item.id)}
                className="relative group inline-flex items-center gap-1.5 px-2.5 lg:px-4 h-12 text-[14px] lg:text-[15px] font-semibold text-white hover:bg-[#024825]/65 hover:text-[#f7d87c] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                {item.icon && <Home className="w-4 h-4" />}
                {item.label}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-0 left-2.5 right-2.5 lg:left-3 lg:right-3 h-[2px] bg-[#f5c842] scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-center rounded-full"
                />
              </button>
            ))}
          </div>

          {/* Mobile left label + hamburger */}
          <div className="flex md:hidden items-center justify-between w-full">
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

        {/* Mobile dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#024d27] border-t border-white/10 px-4 py-3 space-y-1">
            {navLinks.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleLinkClick(item.id)}
                className="flex items-center gap-2 w-full text-left px-3 py-2.5 rounded-lg text-[15px] font-semibold text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                {item.icon && <Home className="w-4 h-4 text-[#ebb834]" />}
                {item.label}
              </button>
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
        {/* Animated Gold Stripe */}
        <div className="w-full h-[3px] islamic-gold-stripe" aria-hidden="true" />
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
            <Bell className="w-3.5 h-3.5 animate-live-soft" />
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
