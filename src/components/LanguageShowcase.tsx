import React from 'react';
import { Language, PageView } from '../types';
import { translations } from '../translations';
import { Languages, Globe, CheckCircle, FileText, ArrowRight } from 'lucide-react';

interface LanguageShowcaseProps {
  currentLang: Language;
  onLanguageChange: (lang: Language) => void;
  onOpenServiceRequest: () => void;
}

export const LanguageShowcase: React.FC<LanguageShowcaseProps> = ({
  currentLang,
  onLanguageChange,
  onOpenServiceRequest,
}) => {
  const t = translations[currentLang];

  const languages = [
    {
      code: 'am' as Language,
      name: 'Amharic',
      native: 'አማርኛ',
      script: 'Ge\'ez Script (ግዕዝ)',
      desc: 'Official federal working language of Ethiopia. Sworn legal document translation.',
      flagColor: 'border-emerald-500 bg-emerald-50 text-emerald-800',
    },
    {
      code: 'om' as Language,
      name: 'Afaan Oromo',
      native: 'Afaan Oromoo',
      script: 'Qubee Latin Script',
      desc: 'Widely spoken language across Ethiopia. Official legal & certificate translation.',
      flagColor: 'border-red-500 bg-red-50 text-red-800',
    },
    {
      code: 'ti' as Language,
      name: 'Tigrinya',
      native: 'ትግርኛ',
      script: 'Ge\'ez Script (ግዕዝ)',
      desc: 'National language for regional and cross-border legal & academic documentation.',
      flagColor: 'border-amber-500 bg-amber-50 text-amber-800',
    },
    {
      code: 'en' as Language,
      name: 'English',
      native: 'English',
      script: 'Latin Script',
      desc: 'Global international standard for business contracts, visa applications, and embassies.',
      flagColor: 'border-blue-500 bg-blue-50 text-blue-800',
    },
    {
      code: 'ar' as Language,
      name: 'Arabic',
      native: 'العربية',
      script: 'Arabic Script (RTL)',
      desc: 'Official language for Middle East consular processing, embassies, and legal records.',
      flagColor: 'border-emerald-600 bg-emerald-50 text-emerald-900',
    },
  ];

  return (
    <section className="py-16 sm:py-20 bg-white text-slate-900 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-bold uppercase tracking-widest border border-slate-200">
            <Languages size={16} className="text-amber-600 shrink-0" />
            <span>Certified Multilingual Translation Center</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-serif font-extrabold text-[#0B1F3A]">
            {t.languagesTitle}
          </h2>

          <p className="text-sm sm:text-base text-slate-600 font-light leading-relaxed">
            {t.languagesSub}
          </p>
        </div>

        {/* 5 Languages Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 pt-12">
          {languages.map((lang) => (
            <div
              key={lang.code}
              onClick={() => onLanguageChange(lang.code)}
              className={`cursor-pointer rounded-2xl p-6 border-2 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 flex flex-col justify-between ${
                currentLang === lang.code
                  ? 'border-amber-500 bg-amber-50/50 ring-2 ring-amber-400/20 shadow-md'
                  : 'border-slate-200 bg-slate-50/50 hover:border-slate-300'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className={`text-xs font-bold px-2.5 py-1 rounded-md border ${lang.flagColor}`}>
                    {lang.code.toUpperCase()}
                  </span>
                  {currentLang === lang.code && (
                    <span className="text-[10px] font-bold uppercase tracking-wider text-amber-700 bg-amber-200 px-2 py-0.5 rounded-full">
                      Active UI
                    </span>
                  )}
                </div>

                <h3 className="text-lg font-serif font-bold text-[#0B1F3A] mb-1">
                  {lang.name}
                </h3>

                <p className="text-xl font-bold text-amber-600 mb-2 font-serif">
                  {lang.native}
                </p>

                <p className="text-[11px] font-mono text-slate-500 uppercase tracking-wider mb-3">
                  {lang.script}
                </p>

                <p className="text-xs text-slate-600 font-light leading-relaxed">
                  {lang.desc}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-200/60 mt-4 flex items-center justify-between text-xs font-semibold text-[#0B1F3A]">
                <span>Switch Language</span>
                <Globe size={14} className="text-amber-600" />
              </div>
            </div>
          ))}
        </div>

        {/* Additional Languages Notice */}
        <div className="mt-10 bg-slate-50 rounded-2xl p-6 border border-slate-200 text-center max-w-2xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-xs text-slate-700 font-medium text-left">
            <CheckCircle size={20} className="text-emerald-600 shrink-0" />
            <span>{t.addLanguagesNote}</span>
          </div>

          <button
            onClick={onOpenServiceRequest}
            className="shrink-0 px-4 py-2.5 rounded-lg bg-[#0B1F3A] hover:bg-slate-800 text-amber-300 font-bold text-xs shadow flex items-center gap-1.5 transition-all"
          >
            <FileText size={14} />
            <span>Request Document Translation</span>
          </button>
        </div>
      </div>
    </section>
  );
};
