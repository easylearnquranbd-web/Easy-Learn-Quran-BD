import React from 'react';
import { Clock, LogIn, LayoutDashboard, Mail, Phone } from 'lucide-react';
import { TRANSLATIONS } from '../i18n';
import {
  ACADEMY_EMAIL,
  ACADEMY_FACEBOOK,
  ACADEMY_FOUNDED,
  ACADEMY_INSTAGRAM,
  ACADEMY_NAME_BN,
  ACADEMY_NAME_EN,
  ACADEMY_TRUST_STATEMENT,
  ACADEMY_WHATSAPP_DISPLAY,
  ACADEMY_WHATSAPP_RAW,
  getPolicyHref,
} from '../seo/routes';
import type { Language, PolicyDoc, SiteSettings, UserProfile } from '../types';
import { AcademyLogo } from './AcademyLogo';

interface FooterProps {
  lang: Language;
  policies: PolicyDoc[];
  siteSettings?: SiteSettings;
  user: UserProfile | null;
  onOpenAuth: () => void;
  onOpenPortal: (tab?: 'student' | 'admin') => void;
  onNavigatePath: (path: string) => void;
}

export const Footer: React.FC<FooterProps> = ({
  lang,
  policies,
  siteSettings,
  user,
  onOpenAuth,
  onOpenPortal,
  onNavigatePath,
}) => {
  const t = TRANSLATIONS[lang];
  const isEn = lang === 'en';
  const isAr = lang === 'ar';
  const [year, setYear] = React.useState(2026);
  React.useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  const helplinePhone = (siteSettings?.helplinePhone || ACADEMY_WHATSAPP_DISPLAY).trim();
  const helplineTel = helplinePhone.replace(/[^0-9+]/g, '');
  const whatsappNumber = (siteSettings?.whatsappNumber || ACADEMY_WHATSAPP_RAW).replace(/[^0-9]/g, '');
  const whatsappUrl = `https://wa.me/${whatsappNumber || ACADEMY_WHATSAPP_RAW}`;
  const rawEmail = (siteSettings?.officialEmail || ACADEMY_EMAIL).trim();
  const officialEmail = /^[^\s@?#&]+@[^\s@?#&]+\.[^\s@?#&]+$/.test(rawEmail)
    ? rawEmail
    : ACADEMY_EMAIL;
  const facebookUrl = siteSettings?.facebookUrl?.startsWith('https://')
    ? siteSettings.facebookUrl
    : ACADEMY_FACEBOOK;
  const instagramUrl = siteSettings?.instagramUrl?.startsWith('https://')
    ? siteSettings.instagramUrl
    : ACADEMY_INSTAGRAM;
  const supportHours = isEn
    ? siteSettings?.supportHoursEn || '24/7 Worldwide Support'
    : siteSettings?.supportHoursBn || '২৪/৭ বিশ্বব্যাপী সাপোর্ট';

  const footerNote = isEn
    ? siteSettings?.footerNoteEn ||
      'International Online Quran Learning Academy from Bangladesh, serving families in UK, USA, Canada, Europe, and worldwide since 2020.'
    : isAr
    ? 'أكاديمية دولية لتعليم القرآن الكريم عبر الإنترنت من بنغلاديش منذ عام ٢٠٢٠.'
    : siteSettings?.footerNoteBn ||
      '২০২০ সাল থেকে দেশ ও প্রবাসের (UK, USA, Canada, Europe) বাংলা ভাষাভাষী পরিবারের জন্য বিশ্বস্ত ১-টু-১ অনলাইন কুরআন একাডেমি।';

  const quickLinks = [
    { href: '/', label: isEn ? 'Home' : isAr ? 'الرئيسية' : 'মূল পাতা' },
    { href: '/about-us/', label: isEn ? 'About Us' : isAr ? 'من نحن' : 'আমাদের সম্পর্কে' },
    { href: '/courses/', label: isEn ? 'All Courses' : isAr ? 'الدورات' : 'সকল কোর্স' },
    { href: '/teachers/', label: isEn ? 'Our Teachers' : isAr ? 'المعلمون' : 'শিক্ষকবৃন্দ' },
    { href: '/course-fees/', label: isEn ? 'Course Fees' : isAr ? 'الرسوم' : 'কোর্স ফি ও প্যাকেজ' },
    { href: '/testimonials/', label: isEn ? 'Testimonials' : isAr ? 'الآراء' : 'মতামত' },
    { href: '/blog/', label: isEn ? 'Blog & Resources' : isAr ? 'المدونة' : 'ব্লগ ও রিসোর্স' },
    { href: '/contact/', label: isEn ? 'Contact Us' : isAr ? 'تواصل معنا' : 'যোগাযোগ' },
  ];

  const studentLinks = [
    { href: '/free-trial/', label: isEn ? 'Book Free Trial' : isAr ? 'حصة تجريبية' : 'ফ্রি ট্রায়াল বুকিং' },
    { href: '/admission/', label: isEn ? 'Student Admission' : isAr ? 'طلب التسجيل' : 'অনলাইন ভর্তি' },
    { href: '/how-classes-work/', label: isEn ? 'How Classes Work' : isAr ? 'كيف نبدأ' : 'যেভাবে ক্লাস হয়' },
    { href: '/teaching-method/', label: isEn ? 'Teaching Method' : isAr ? 'منهجية التعليم' : 'শিক্ষাদান পদ্ধতি' },
    { href: '/student-progress/', label: isEn ? 'Student Progress' : isAr ? 'تقدم الطالب' : 'অগ্রগতি ট্র্যাকিং' },
    { href: '/gallery/', label: isEn ? 'Gallery' : isAr ? 'المعرض' : 'গ্যালারি' },
    { href: '/faq/', label: isEn ? 'FAQ' : isAr ? 'الأسئلة الشائعة' : 'সচরাচর জিজ্ঞাসা' },
    { href: '/join-us/', label: isEn ? 'Join Our Academy' : isAr ? 'انضم إلينا' : 'শিক্ষক হিসেবে যুক্ত হোন' },
  ];

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    onNavigatePath(href);
  };

  return (
    <footer className="w-full relative overflow-hidden islamic-emerald-royal text-white">
      <div className="w-full h-[3px] islamic-gold-stripe" aria-hidden="true" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 islamic-lattice-dark opacity-70"
      />
      <div className="relative max-w-[1280px] mx-auto px-4 sm:px-6 py-12">
        {/* 5 Balanced Columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 items-start pb-10 border-b border-white/15">
          {/* Column 1: Academy Information */}
          <div className="sm:col-span-2 lg:col-span-3 space-y-3.5">
            <a
              href="/"
              onClick={(e) => handleLink(e, '/')}
              className="bg-white rounded-xl px-2.5 py-2 inline-block max-w-full shadow-sm"
              aria-label={ACADEMY_NAME_EN}
            >
              <AcademyLogo className="w-full max-w-[260px] h-auto" />
            </a>
            <p className="text-[13px] text-white/85 leading-relaxed">{footerNote}</p>
            <p className="text-[12px] font-semibold text-[#E9D8A6]">
              {isEn ? ACADEMY_TRUST_STATEMENT : 'বিশ্বব্যাপী ৩০০+ শিক্ষার্থীর আস্থায় · স্থাপিত ২০২০'}
            </p>

            <div className="pt-1 flex items-center gap-2.5">
              <a
                href={facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                title="Facebook"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#1877F2] border border-[#ebb834]/45 hover:border-[#1877F2] text-[#f5df98] hover:text-white flex items-center justify-center transition-all"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5.02 3.66 9.18 8.44 9.94v-7.03H7.9v-2.91h2.54V9.85c0-2.52 1.49-3.91 3.77-3.91 1.09 0 2.24.2 2.24.2v2.47h-1.26c-1.24 0-1.63.78-1.63 1.57v1.88h2.78l-.44 2.91h-2.34V22c4.78-.76 8.44-4.92 8.44-9.94z" />
                </svg>
              </a>
              <a
                href={instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                title="Instagram"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-gradient-to-tr hover:from-[#f09433] hover:via-[#dc2743] hover:to-[#bc1888] border border-[#ebb834]/45 hover:border-transparent text-[#f5df98] hover:text-white flex items-center justify-center transition-all"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 1.366.062 2.633.334 3.608 1.308.975.975 1.247 2.242 1.308 3.608.058 1.266.07 1.646.07 4.85s-.012 3.584-.07 4.85c-.062 1.366-.334 2.633-1.308 3.608-.975.975-2.242 1.247-3.608 1.308-1.266.058-1.646.07-4.85.07s-3.584-.012-4.85-.07c-1.366-.062-2.633-.334-3.608-1.308-.975-.975-1.247-2.242-1.308-3.608C2.175 15.584 2.163 15.204 2.163 12s.012-3.584.07-4.85c.062-1.366.334-2.633 1.308-3.608.975-.975 2.242-1.247 3.608-1.308C8.416 2.175 8.796 2.163 12 2.163zm0 1.802c-3.149 0-3.522.012-4.765.069-1.08.05-1.666.23-2.057.382-.517.2-.886.44-1.273.828-.388.387-.627.756-.828 1.273-.152.39-.332.977-.382 2.057-.057 1.243-.069 1.616-.069 4.765s.012 3.522.069 4.765c.05 1.08.23 1.666.382 2.057.2.517.44.886.828 1.273.387.388.756.627 1.273.828.39.152.977.332 2.057.382 1.243.057 1.616.069 4.765.069s3.522-.012 4.765-.069c1.08-.05 1.666-.23 2.057-.382.517-.2.886-.44 1.273-.828.388-.387.627-.756.828-1.273.152-.39.332-.977.382-2.057.057-1.243.069-1.616.069-4.765s-.012-3.522-.069-4.765c-.05-1.08-.23-1.666-.382-2.057-.2-.517-.44-.886-.828-1.273a3.43 3.43 0 0 0-1.273-.828c-.39-.152-.977-.332-2.057-.382-1.243-.057-1.616-.069-4.765-.069zm0 3.063a4.972 4.972 0 1 1 0 9.944 4.972 4.972 0 0 1 0-9.944zm0 8.142a3.17 3.17 0 1 0 0-6.34 3.17 3.17 0 0 0 0 6.34zm6.332-8.338a1.162 1.162 0 1 1-2.324 0 1.162 1.162 0 0 1 2.324 0z" />
                </svg>
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                title="WhatsApp"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#25D366] border border-[#ebb834]/45 hover:border-[#25D366] text-[#f5df98] hover:text-white flex items-center justify-center transition-all"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm0 18.14c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.37c0-4.54 3.7-8.24 8.25-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.82c0 4.54-3.7 8.23-8.23 8.23zm4.52-6.16c-.25-.12-1.47-.72-1.69-.8-.23-.08-.39-.12-.56.12-.16.25-.64.8-.78.97-.15.16-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.38-1.72-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.13-.15.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.16 0-.43.06-.66.31-.22.25-.86.84-.86 2.05s.88 2.38 1 2.54c.12.17 1.73 2.64 4.19 3.7.59.25 1.04.4 1.4.52.59.18 1.12.16 1.54.1.47-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.1-.23-.16-.48-.29z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-[14px] font-bold text-[#E9D8A6] mb-3.5">
              {isEn ? 'Quick Links' : isAr ? 'روابط سريعة' : 'দ্রুত লিংক'}
            </h3>
            <ul className="space-y-2 text-[13px] text-white/85">
              {quickLinks.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={(e) => handleLink(e, item.href)}
                    className="hover:text-[#f2be35] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Student Corner */}
          <div className="lg:col-span-2">
            <h3 className="text-[14px] font-bold text-[#E9D8A6] mb-3.5">
              {isEn ? 'Student Corner' : isAr ? 'ركن الطالب' : 'শিক্ষার্থী কর্নার'}
            </h3>
            <ul className="space-y-2 text-[13px] text-white/85">
              {studentLinks.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={(e) => handleLink(e, item.href)}
                    className="hover:text-[#f2be35] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Important Policies */}
          <div className="lg:col-span-2">
            <h3 className="text-[14px] font-bold text-[#E9D8A6] mb-3.5">
              {isEn ? 'Important Policies' : isAr ? 'السياسات' : 'গুরুত্বপূর্ণ নীতিমালা'}
            </h3>
            <ul className="space-y-2 text-[13px] text-white/85">
              {policies.map((pol) => {
                const href = getPolicyHref(pol.slug);
                return (
                  <li key={pol.slug}>
                    <a
                      href={href}
                      onClick={(e) => handleLink(e, href)}
                      className="hover:text-[#f2be35] transition-colors"
                    >
                      {isEn ? pol.titleEn : pol.titleBn}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Column 5: Contact */}
          <div className="lg:col-span-3 space-y-3.5">
            <h3 className="text-[14px] font-bold text-[#E9D8A6] mb-3.5">
              {isEn ? 'Contact' : isAr ? 'تواصل معنا' : 'যোগাযোগ'}
            </h3>
            <div className="space-y-2.5 text-[13px] text-white/85">
              <a
                href={`tel:${helplineTel}`}
                className="flex items-center gap-2 hover:text-[#f2be35] transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#ebb834] shrink-0" />
                <span>{helplinePhone}</span>
              </a>
              <a
                href={`mailto:${officialEmail}`}
                className="flex items-center gap-2 hover:text-[#f2be35] transition-colors break-all"
              >
                <Mail className="w-4 h-4 text-[#ebb834] shrink-0" />
                <span>{officialEmail}</span>
              </a>
              <p className="flex items-center gap-2 text-white/80">
                <Clock className="w-4 h-4 text-[#ebb834] shrink-0" />
                <span>{supportHours}</span>
              </p>
            </div>

            <div className="pt-2 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => (user ? onOpenPortal('student') : onOpenAuth())}
                className="btn-gold-shimmer inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#E9D8A6] text-[#0B3D2E] font-bold text-[12.5px] cursor-pointer"
              >
                {user ? <LayoutDashboard className="w-3.5 h-3.5" /> : <LogIn className="w-3.5 h-3.5" />}
                <span>{user ? t.dashboardBtn : t.loginBtn}</span>
              </button>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#1b8f4c] hover:bg-[#14743d] text-white font-bold text-[12.5px] transition-colors"
              >
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-[12.5px] text-white/75 text-center sm:text-left">
          <p>
            © {year} {isEn ? ACADEMY_NAME_EN : `${ACADEMY_NAME_BN} (${ACADEMY_NAME_EN})`}.{' '}
            {isEn ? 'All rights reserved.' : 'সর্বস্বত্ব সংরক্ষিত।'}
          </p>
          <p className="font-english text-[12px] text-white/70">
            {ACADEMY_NAME_EN} · Est. {ACADEMY_FOUNDED}
          </p>
        </div>
      </div>
    </footer>
  );
};
