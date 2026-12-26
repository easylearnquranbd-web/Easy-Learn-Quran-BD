import React from 'react';
import { ArrowLeft, Compass, Home } from 'lucide-react';
import { ACADEMY_NAME_EN, PUBLIC_ROUTES } from '../seo/routes';
import type { Language } from '../types';

interface NotFoundViewProps {
  lang: Language;
  invalidPath: string;
  onNavigatePath: (path: string, sectionId?: string) => void;
}

export const NotFoundView: React.FC<NotFoundViewProps> = ({
  lang,
  invalidPath,
  onNavigatePath,
}) => {
  const isEn = lang === 'en';
  const isAr = lang === 'ar';

  return (
    <section className="w-full py-16 sm:py-24 px-4 sm:px-6 bg-gradient-to-b from-[#f4faf5] via-white to-[#f6fbf7]">
      <div className="max-w-3xl mx-auto text-center space-y-6">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-[#024d27] to-[#036635] text-[#f5cb4f] shadow-md mx-auto">
          <Compass className="w-8 h-8" />
        </div>

        <div className="space-y-2">
          <p className="text-[13px] font-bold tracking-widest text-[#a80c24] uppercase">
            404 · {isEn ? 'Page Not Found' : isAr ? 'الصفحة غير موجودة' : 'পৃষ্ঠাটি পাওয়া যায়নি'}
          </p>
          <h1 className="text-[28px] sm:text-[38px] font-bold text-[#102319] leading-tight">
            {isEn
              ? `We couldn’t find that page on ${ACADEMY_NAME_EN}`
              : isAr
              ? `لم نتمكن من العثور على هذه الصفحة في ${ACADEMY_NAME_EN}`
              : 'দুঃখিত, এই ঠিকানায় কোনো পৃষ্ঠা পাওয়া যায়নি'}
          </h1>
          <p className="text-[15px] text-slate-600 max-w-xl mx-auto leading-relaxed">
            {isEn
              ? `The URL "${invalidPath}" does not exist or may have moved. Choose one of our official pages below to continue.`
              : isAr
              ? `الرابط "${invalidPath}" غير موجود أو تم نقله. اختر إحدى صفحاتنا الرسمية أدناه للمتابعة.`
              : `আপনার অনুরোধ করা ঠিকানাটি (“${invalidPath}”) বর্তমানে সক্রিয় নেই। নিচের অফিসিয়াল পাতাগুলো থেকে প্রয়োজনীয় তথ্য খুঁজে নিন।`}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigatePath('/', 'home');
            }}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#024d27] to-[#036635] hover:from-[#01391c] hover:to-[#024d27] text-white font-bold text-[14.5px] shadow-sm transition-all"
          >
            <Home className="w-4 h-4 text-[#f5cb4f]" />
            <span>{isEn ? 'Back to Home' : isAr ? 'العودة إلى الرئيسية' : 'মূল পাতায় ফিরুন'}</span>
          </a>
          <button
            type="button"
            onClick={() => window.history.back()}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-emerald-900/20 hover:border-[#036635] text-[#102319] font-semibold text-[14px] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{isEn ? 'Go Back' : isAr ? 'رجوع' : 'পূর্ববর্তী পাতা'}</span>
          </button>
        </div>

        <div className="pt-8 border-t border-emerald-900/10">
          <p className="text-[13px] font-bold text-[#024523] mb-4">
            {isEn ? 'Official Public Pages' : isAr ? 'الصفحات الرسمية' : 'আমাদের অফিসিয়াল পাতাসমূহ'}
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-left">
            {PUBLIC_ROUTES.filter((r) => r.kind === 'home' || r.kind === 'section').map((route) => (
              <a
                key={route.key}
                href={route.path}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigatePath(route.path, route.sectionId);
                }}
                className="px-4 py-3 rounded-xl bg-white border border-emerald-900/12 hover:border-[#036635] hover:bg-[#f2faf4] text-[13.5px] font-semibold text-[#102319] transition-colors"
              >
                {isEn ? route.breadcrumbEn : route.breadcrumbBn}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
