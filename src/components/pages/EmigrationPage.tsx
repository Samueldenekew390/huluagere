import React from 'react';
import { Language } from '../../types';
import { translations } from '../../translations';
import { Globe, ShieldAlert, CheckCircle2, FileText, ArrowRight } from 'lucide-react';

interface EmigrationPageProps {
  currentLang: Language;
  onOpenBooking: () => void;
  onOpenServiceRequest: () => void;
}

export const EmigrationPage: React.FC<EmigrationPageProps> = ({
  currentLang,
  onOpenBooking,
  onOpenServiceRequest,
}) => {
  const t = translations[currentLang];

  return (
    <div className="py-12 sm:py-16 bg-slate-50 text-slate-900 animate-fadeIn">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="bg-[#0B1F3A] text-white rounded-3xl p-8 sm:p-12 border border-amber-500/30 shadow-2xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-bold uppercase tracking-wider">
            <Globe size={16} />
            <span>International Legal & Documentation Assistance</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-serif font-extrabold text-white">
            {t.service3Title}
          </h1>

          <p className="text-sm sm:text-base text-slate-300 font-light max-w-3xl leading-relaxed">
            {t.service3Desc}
          </p>

          <div className="pt-4 flex flex-wrap gap-4">
            <button
              onClick={onOpenBooking}
              className="px-6 py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-[#0B1F3A] font-bold text-xs shadow-xl"
            >
              {t.bookConsultation}
            </button>

            <button
              onClick={onOpenServiceRequest}
              className="px-6 py-3.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-300 font-bold text-xs border border-slate-700"
            >
              {t.requestService}
            </button>
          </div>
        </div>

        {/* Official Legal Disclaimer Box */}
        <div className="p-8 rounded-3xl bg-amber-50 border-2 border-amber-300 text-amber-950 space-y-3 shadow-md">
          <div className="flex items-center gap-2 text-amber-900 font-bold text-sm uppercase tracking-wider">
            <ShieldAlert size={22} className="text-amber-600 shrink-0" />
            <span>Official Legal Disclaimer & Policy</span>
          </div>

          <p className="text-xs sm:text-sm font-medium leading-relaxed">
            {t.emigrationDisclaimer}
          </p>
        </div>

        {/* Emigration Document Services */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm space-y-4">
            <h3 className="text-xl font-serif font-bold text-[#0B1F3A]">
              Power of Attorney (POA)
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 font-light leading-relaxed">
              Drafting legally binding powers of attorney for diaspora individuals delegating real estate, legal representation, or business affairs in Ethiopia.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm space-y-4">
            <h3 className="text-xl font-serif font-bold text-[#0B1F3A]">
              Consular Authentication
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 font-light leading-relaxed">
              Assisting with documentation requirements for Ministry of Foreign Affairs (MoFA) authentication and embassy submission protocols.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm space-y-4">
            <h3 className="text-xl font-serif font-bold text-[#0B1F3A]">
              Sworn Declarations & Affidavits
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 font-light leading-relaxed">
              Preparing legally recognized affidavits, single status declarations, marital status papers, and identity verification documents.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
