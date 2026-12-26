import React from 'react';
import { FileText, Mail, MessageCircle, ShieldCheck } from 'lucide-react';
import {
  ACADEMY_EMAIL,
  ACADEMY_WHATSAPP_DISPLAY,
  ACADEMY_WHATSAPP_RAW,
  getPolicyHref,
} from '../seo/routes';
import type { Language, PolicyDoc, SiteSettings } from '../types';
import { PageBanner } from './PageBanner';

interface PolicyPageProps {
  policySlug: string;
  lang: Language;
  policies: PolicyDoc[];
  siteSettings?: SiteSettings;
  onNavigatePath: (path: string) => void;
}

export const PolicyPage: React.FC<PolicyPageProps> = ({
  policySlug,
  lang,
  policies,
  siteSettings,
  onNavigatePath,
}) => {
  const isEn = lang === 'en';
  const current = policies.find((p) => p.slug === policySlug) || policies[0];
  if (!current) return null;

  const title = isEn ? current.titleEn : current.titleBn;
  const email = siteSettings?.officialEmail || ACADEMY_EMAIL;
  const phone = siteSettings?.helplinePhone || ACADEMY_WHATSAPP_DISPLAY;
  const waRaw = (siteSettings?.whatsappNumber || ACADEMY_WHATSAPP_RAW).replace(/[^0-9]/g, '');

  return (
    <div className="w-full">
      <PageBanner
        lang={lang}
        kicker={isEn ? 'Official Academy Policy' : 'অফিশিয়াল একাডেমি নীতিমালা'}
        title={title}
        subtitle={isEn ? current.summaryEn : current.summaryBn}
        breadcrumbs={[{ label: title }]}
        onNavigatePath={onNavigatePath}
      />

      <section className="w-full py-12 sm:py-16 bg-white">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-8 items-start">
          {/* Sidebar Navigation Across Policies */}
          <aside className="lg:col-span-4 space-y-4">
            <div className="rounded-2xl border border-emerald-900/12 bg-[#F8FAF7] p-4 space-y-2">
              <p className="px-2 pb-1 text-[13px] font-bold text-[#0B3D2E] flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4" />
                <span>{isEn ? 'All Academy Policies' : 'সকল নীতিমালা'}</span>
              </p>
              {policies.map((pol) => {
                const href = getPolicyHref(pol.slug);
                const active = pol.slug === current.slug;
                return (
                  <a
                    key={pol.slug}
                    href={href}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigatePath(href);
                    }}
                    className={`flex items-center gap-2 px-3 py-2.5 rounded-xl text-[13.5px] font-semibold transition-colors ${
                      active
                        ? 'bg-[#064E3B] text-white'
                        : 'text-[#25352E] hover:bg-white hover:text-[#064E3B]'
                    }`}
                  >
                    <FileText className="w-4 h-4 shrink-0" />
                    <span>{isEn ? pol.titleEn : pol.titleBn}</span>
                  </a>
                );
              })}
            </div>

            <div className="rounded-2xl border border-emerald-900/12 bg-white p-5 space-y-2.5 text-[13.5px]">
              <p className="font-bold text-[#25352E]">
                {isEn ? 'Questions about this policy?' : 'নীতিমালা সম্পর্কে প্রশ্ন আছে?'}
              </p>
              <a
                href={`mailto:${email}`}
                className="flex items-center gap-2 text-[#064E3B] hover:underline break-all"
              >
                <Mail className="w-4 h-4 shrink-0" />
                <span>{email}</span>
              </a>
              <a
                href={`https://wa.me/${waRaw}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-[#1b8f4c] hover:underline"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span>{phone}</span>
              </a>
            </div>
          </aside>

          {/* Policy Document Body */}
          <article className="lg:col-span-8 bg-white rounded-2xl border border-emerald-900/12 border-t-[3px] border-t-[#D4AF37] p-6 sm:p-9 shadow-xs space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-emerald-900/10 text-[13px] text-slate-500">
              <span className="font-semibold text-[#064E3B]">Easy Learn Quran Bangladesh</span>
              <span>
                {isEn ? `Last updated: ${current.updatedLabel}` : `সর্বশেষ হালনাগাদ: ${current.updatedLabel}`}
              </span>
            </div>

            <div className="space-y-4 text-[15px] sm:text-[15.5px] text-[#25352E] leading-[1.85] whitespace-pre-line">
              {isEn ? current.bodyEn : current.bodyBn}
            </div>
          </article>
        </div>
      </section>
    </div>
  );
};
