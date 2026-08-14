import React from 'react';
import { Language } from '../../types';
import { translations } from '../../translations';
import { Languages, Globe, CheckCircle2, FileText, ArrowRight } from 'lucide-react';

interface TranslationPageProps {
  currentLang: Language;
  onOpenBooking: () => void;
  onOpenServiceRequest: () => void;
}

export const TranslationPage: React.FC<TranslationPageProps> = ({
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
            <Languages size={16} />
            <span>Sworn & Certified Multilingual Translation Center</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-serif font-extrabold text-white">
            {t.service4Title}
          </h1>

          <p className="text-sm sm:text-base text-slate-300 font-light max-w-3xl leading-relaxed">
            {t.service4Desc}
          </p>

          <div className="pt-4 flex flex-wrap gap-4">
            <button
              onClick={onOpenServiceRequest}
              className="px-6 py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-[#0B1F3A] font-bold text-xs shadow-xl"
            >
              {t.requestService}
            </button>

            <button
              onClick={onOpenBooking}
              className="px-6 py-3.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-300 font-bold text-xs border border-slate-700"
            >
              {t.bookConsultation}
            </button>
          </div>
        </div>

        {/* 5 Core Languages Grid */}
        <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-6">
          <h2 className="text-2xl font-serif font-bold text-[#0B1F3A]">
            Core Translation Languages
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-center">
              <span className="font-serif font-bold text-lg text-emerald-900 block">Amharic</span>
              <span className="text-sm font-bold text-emerald-700 block">አማርኛ</span>
              <span className="text-[10px] text-emerald-600 mt-1 block">Ge'ez Script</span>
            </div>

            <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-center">
              <span className="font-serif font-bold text-lg text-red-900 block">Afaan Oromo</span>
              <span className="text-sm font-bold text-red-700 block">Afaan Oromoo</span>
              <span className="text-[10px] text-red-600 mt-1 block">Qubee Script</span>
            </div>

            <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-center">
              <span className="font-serif font-bold text-lg text-amber-900 block">Tigrinya</span>
              <span className="text-sm font-bold text-amber-700 block">ትግርኛ</span>
              <span className="text-[10px] text-amber-600 mt-1 block">Ge'ez Script</span>
            </div>

            <div className="p-4 rounded-xl bg-blue-50 border border-blue-200 text-center">
              <span className="font-serif font-bold text-lg text-blue-900 block">English</span>
              <span className="text-sm font-bold text-blue-700 block">English</span>
              <span className="text-[10px] text-blue-600 mt-1 block">Global Standard</span>
            </div>

            <div className="p-4 rounded-xl bg-purple-50 border border-purple-200 text-center">
              <span className="font-serif font-bold text-lg text-purple-900 block">Arabic</span>
              <span className="text-sm font-bold text-purple-700 block">العربية</span>
              <span className="text-[10px] text-purple-600 mt-1 block">RTL Script</span>
            </div>
          </div>
        </div>

        {/* Translation Types */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm space-y-4">
            <h3 className="text-xl font-serif font-bold text-[#0B1F3A]">
              Official Certificates & Transcripts
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 font-light leading-relaxed">
              Certified translations for birth certificates, marriage certificates, academic diplomas, transcripts, background checks, and identity papers.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm space-y-4">
            <h3 className="text-xl font-serif font-bold text-[#0B1F3A]">
              Legal & Court Records
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 font-light leading-relaxed">
              Sworn translations for court rulings, contracts, commercial registry documents, powers of attorney, and legal correspondence.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
