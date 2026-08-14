import React, { useState } from 'react';
import { HomePost, Language } from '../types';
import { translations } from '../translations';
import { Newspaper, FileText, Calendar, Download, Tag } from 'lucide-react';

interface LatestAnnouncementsProps {
  posts: HomePost[];
  currentLang: Language;
}

export const LatestAnnouncements: React.FC<LatestAnnouncementsProps> = ({ posts, currentLang }) => {
  const t = translations[currentLang];
  const publishedPosts = posts.filter((p) => p.isPublished);

  if (!publishedPosts.length) return null;

  return (
    <section className="py-16 bg-white text-slate-900 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-bold uppercase tracking-wider border border-slate-200">
            <Newspaper size={16} className="text-amber-600 shrink-0" />
            <span>Official Legal Bulletins & Guidelines</span>
          </div>

          <h2 className="text-3xl font-serif font-extrabold text-[#0B1F3A]">
            {t.latestNewsTitle}
          </h2>

          <p className="text-xs sm:text-sm text-slate-600 font-light">
            {t.latestNewsSub}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-10">
          {publishedPosts.map((post) => (
            <div
              key={post.id}
              className="bg-slate-50 rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span className="inline-flex items-center gap-1 font-bold text-amber-700 bg-amber-100 px-2.5 py-0.5 rounded-md border border-amber-200">
                    <Tag size={12} />
                    {post.category}
                  </span>
                  <span className="flex items-center gap-1 text-[11px]">
                    <Calendar size={12} />
                    {post.publishDate}
                  </span>
                </div>

                <h3 className="text-lg font-serif font-bold text-[#0B1F3A] leading-snug">
                  {post.title[currentLang] || post.title['en']}
                </h3>

                <p className="text-xs text-slate-600 font-light leading-relaxed">
                  {post.content[currentLang] || post.content['en']}
                </p>
              </div>

              {post.documentUrl && (
                <div className="pt-4 border-t border-slate-200 mt-4">
                  <a
                    href={post.documentUrl}
                    download={post.documentName || 'huluagerie-document'}
                    className="inline-flex items-center gap-2 text-xs font-bold text-amber-600 hover:text-amber-700"
                  >
                    <Download size={14} />
                    <span>Download Public Document ({post.documentName || 'PDF'})</span>
                  </a>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
