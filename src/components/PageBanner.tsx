import React from 'react';
import { CalendarCheck, ChevronRight, Home, MessageCircle } from 'lucide-react';
import {
  ACADEMY_WHATSAPP_RAW,
  getSectionHref,
} from '../seo/routes';
import type { Language } from '../types';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageBannerProps {
  lang: Language;
  kicker?: string;
  title: string;
  subtitle?: string;
  arabicTitle?: string;
  breadcrumbs: BreadcrumbItem[];
  onNavigatePath: (path: string) => void;
  showCtas?: boolean;
  whatsappNumber?: string;
}

export const PageBanner: React.FC<PageBannerProps> = ({
  lang,
  kicker,
  title,
  subtitle,
  arabicTitle,
  breadcrumbs,
  onNavigatePath,
  showCtas = false,
  whatsappNumber = ACADEMY_WHATSAPP_RAW,
}) => {
  const isEn = lang === 'en';
  const isAr = lang === 'ar';
  const cleanWa = whatsappNumber.replace(/[^0-9]/g, '') || ACADEMY_WHATSAPP_RAW;

  return (
    <section className="w-full relative overflow-hidden islamic-emerald-royal text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 islamic-lattice-dark opacity-75"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 w-96 h-96 rounded-full bg-[#D4AF37]/12 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-16 -left-16 w-72 h-72 rounded-full bg-[#064E3B]/40 blur-3xl"
      />
      <div className="relative max-w-[1280px] mx-auto px-4 sm:px-6 pt-10 pb-12 sm:pt-14 sm:pb-16">
        <nav
          aria-label="Breadcrumb"
          className="mb-4 flex flex-wrap items-center gap-1.5 text-[12.5px] sm:text-[13px] font-medium text-white/80"
        >
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigatePath('/');
            }}
            className="inline-flex items-center gap-1 hover:text-[#E9D8A6] transition-colors"
          >
            <Home className="w-3.5 h-3.5" />
            <span>{isEn ? 'Home' : isAr ? 'الرئيسية' : 'মূল পাতা'}</span>
          </a>
          {breadcrumbs.map((crumb, idx) => (
            <React.Fragment key={`${crumb.label}-${idx}`}>
              <ChevronRight className="w-3.5 h-3.5 text-[#D4AF37]/75 shrink-0" />
              {crumb.href ? (
                <a
                  href={crumb.href}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigatePath(crumb.href!);
                  }}
                  className="hover:text-[#E9D8A6] transition-colors"
                >
                  {crumb.label}
                </a>
              ) : (
                <span className="text-[#E9D8A6] font-semibold" aria-current="page">
                  {crumb.label}
                </span>
              )}
            </React.Fragment>
          ))}
        </nav>

        <div className="max-w-3xl space-y-2.5 animate-fade-up">
          {kicker && (
            <p className="text-[12.5px] sm:text-[13.5px] font-bold tracking-wide text-[#E9D8A6]">
              {kicker}
            </p>
          )}
          <h1 className="text-[28px] sm:text-[38px] lg:text-[42px] font-bold leading-[1.18] tracking-tight [text-wrap:balance]">
            {title}
          </h1>
          {arabicTitle && (
            <p className="font-arabic text-[20px] sm:text-[24px] text-[#E9D8A6]/95 pt-0.5" dir="rtl">
              {arabicTitle}
            </p>
          )}
          {subtitle && (
            <p className="text-[15px] sm:text-[16.5px] text-white/90 leading-[1.7] max-w-2xl pt-1">
              {subtitle}
            </p>
          )}

          {showCtas && (
            <div className="flex flex-wrap items-center gap-3 pt-4">
              <a
                href={getSectionHref('trial')}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigatePath('/free-trial/');
                }}
                className="btn-gold-shimmer inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#E9D8A6] text-[#0B3D2E] font-bold text-[14px] shadow-md"
              >
                <CalendarCheck className="w-4 h-4 shrink-0" />
                <span>
                  {isEn ? 'Book 3 Days Free Trial Class' : isAr ? 'احجز حصة تجريبية' : '৩ দিনের ফ্রি ট্রায়াল ক্লাস বুক করুন'}
                </span>
              </a>
              <a
                href={`https://wa.me/${cleanWa}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 hover:bg-[#1b8f4c] border border-white/30 hover:border-[#1b8f4c] text-white font-semibold text-[14px] transition-colors"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span>{isEn ? 'Chat on WhatsApp' : isAr ? 'تواصل عبر واتساب' : 'WhatsApp-এ কথা বলুন'}</span>
              </a>
            </div>
          )}
        </div>
      </div>

      {/* Delicate Islamic arch bottom curve transitioning smoothly into the page */}
      <div className="w-full h-[3px] islamic-gold-stripe" aria-hidden="true" />
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 24"
        preserveAspectRatio="none"
        className="w-full h-4 sm:h-6 block text-white -mt-px"
      >
        <path
          d="M0 24V18C240 6 480 0 720 0C960 0 1200 6 1440 18V24H0Z"
          fill="currentColor"
        />
      </svg>
    </section>
  );
};
