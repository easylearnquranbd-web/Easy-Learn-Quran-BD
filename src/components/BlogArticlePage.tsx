import React from 'react';
import { ArrowLeft, ArrowRight, BookOpen, CalendarCheck, Clock, User } from 'lucide-react';
import { getArticleBySlug, mergeWithFlagshipArticles } from '../data/articleMeta';
import { getArticleHref } from '../seo/routes';
import type { Article, Language } from '../types';
import { PageBanner } from './PageBanner';

interface BlogArticlePageProps {
  slug: string;
  lang: Language;
  articles: Article[];
  onNavigatePath: (path: string) => void;
}

export const BlogArticlePage: React.FC<BlogArticlePageProps> = ({
  slug,
  lang,
  articles,
  onNavigatePath,
}) => {
  const isEn = lang === 'en';
  const article = getArticleBySlug(slug, articles);

  if (!article) return null;

  const allArticles = mergeWithFlagshipArticles(articles);
  const related = allArticles.filter((a) => a.id !== article.id).slice(0, 3);
  const title = isEn ? article.titleEn : article.titleBn;
  const body = isEn ? article.bodyEn : article.bodyBn;

  return (
    <div className="w-full">
      <PageBanner
        lang={lang}
        kicker={article.dateLabel || (isEn ? 'Islamic Learning Guide' : 'ইসলামিক গাইড')}
        title={title}
        subtitle={isEn ? article.excerptEn : article.excerptBn}
        breadcrumbs={[
          { label: isEn ? 'Blog & Resources' : 'ব্লগ ও শিক্ষাসামগ্রী', href: '/blog/' },
          { label: title },
        ]}
        onNavigatePath={onNavigatePath}
      />

      <section className="w-full py-12 sm:py-16 bg-white">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-10 items-start">
          <article className="lg:col-span-8 space-y-6">
            <div className="flex flex-wrap items-center gap-4 text-[13px] font-medium text-slate-600 pb-4 border-b border-emerald-900/10">
              <span className="inline-flex items-center gap-1.5">
                <User className="w-4 h-4 text-[#064E3B]" />
                <span>{isEn ? article.authorEn : article.authorBn}</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-[#064E3B]" />
                <span>{isEn ? article.readTimeEn : article.readTimeBn}</span>
              </span>
            </div>

            {article.arabicVerse && (
              <div
                className="font-arabic text-[22px] sm:text-[26px] text-[#0B3D2E] bg-[#EAF3EE] border border-[#064E3B]/15 rounded-2xl px-5 py-4 text-center leading-relaxed"
                dir="rtl"
              >
                {article.arabicVerse}
              </div>
            )}

            <div className="space-y-4 text-[15.5px] sm:text-[16px] text-[#25352E] leading-[1.85] whitespace-pre-line">
              {body}
            </div>

            {/* Inline CTA Box */}
            <div className="mt-10 rounded-2xl bg-[#EAF3EE]/70 border border-[#064E3B]/15 border-t-[3px] border-t-[#D4AF37] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <h2 className="text-[19px] font-bold text-[#25352E]">
                  {isEn ? 'Ready to start learning with a dedicated teacher?' : 'একজন অভিজ্ঞ শিক্ষকের কাছে কুরআন শেখা শুরু করতে চান?'}
                </h2>
                <p className="text-[14px] text-slate-600">
                  {isEn
                    ? 'Book a free 1-to-1 trial session at a time that suits your family.'
                    : 'আপনার সুবিধাজনক সময়ে বিনামূল্যে ১-টু-১ লাইভ ট্রায়াল ক্লাস বুক করুন।'}
                </p>
              </div>
              <a
                href="/free-trial/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigatePath('/free-trial/');
                }}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#064E3B] hover:bg-[#0B3D2E] text-white font-bold text-[13.5px] whitespace-nowrap shrink-0 transition-colors"
              >
                <CalendarCheck className="w-4 h-4" />
                <span>{isEn ? 'Book Free Trial' : 'ফ্রি ট্রায়াল'}</span>
              </a>
            </div>

            <div className="pt-4">
              <a
                href="/blog/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigatePath('/blog/');
                }}
                className="inline-flex items-center gap-2 text-[14px] font-bold text-[#064E3B] hover:text-[#a80c24] transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>{isEn ? 'Back to All Articles' : 'সব প্রবন্ধে ফিরে যান'}</span>
              </a>
            </div>
          </article>

          <aside className="lg:col-span-4 space-y-5 lg:sticky lg:top-20">
            <div className="rounded-2xl border border-emerald-900/12 bg-[#F8FAF7] p-5 space-y-4">
              <div className="flex items-center gap-2 text-[#0B3D2E] font-bold text-[15px]">
                <BookOpen className="w-4 h-4" />
                <span>{isEn ? 'Related Articles' : 'আরও পড়ুন'}</span>
              </div>
              <div className="space-y-3">
                {related.map((item) => {
                  const href = getArticleHref(item.id);
                  return (
                    <a
                      key={item.id}
                      href={href}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigatePath(href);
                      }}
                      className="block p-3.5 rounded-xl bg-white border border-emerald-900/10 hover:border-[#064E3B] transition-colors group"
                    >
                      <p className="text-[14px] font-bold text-[#25352E] group-hover:text-[#064E3B] leading-snug">
                        {isEn ? item.titleEn : item.titleBn}
                      </p>
                      <p className="text-[12px] text-slate-500 mt-1 inline-flex items-center gap-1">
                        <span>{isEn ? item.readTimeEn : item.readTimeBn}</span>
                        <ArrowRight className="w-3 h-3" />
                      </p>
                    </a>
                  );
                })}
              </div>
            </div>

            <div className="rounded-2xl border border-emerald-900/12 bg-white p-5 space-y-2.5">
              <h3 className="text-[15px] font-bold text-[#25352E]">
                {isEn ? 'Popular Courses' : 'জনপ্রিয় কোর্সসমূহ'}
              </h3>
              {[
                { href: '/courses/noorani-qaida/', label: isEn ? 'Noorani Qaida' : 'নূরানী কায়দা' },
                { href: '/courses/quran-with-tajweed/', label: isEn ? 'Quran with Tajweed' : 'তাজবীদসহ কুরআন' },
                { href: '/courses/hifz-ul-quran/', label: isEn ? 'Hifz-ul-Quran' : 'হিফজুল কুরআন' },
              ].map((c) => (
                <a
                  key={c.href}
                  href={c.href}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigatePath(c.href);
                  }}
                  className="flex items-center justify-between text-[13.5px] font-semibold text-[#0B3D2E] hover:text-[#a80c24] py-1.5 transition-colors"
                >
                  <span>{c.label}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              ))}
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
};
