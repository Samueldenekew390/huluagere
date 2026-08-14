import React from 'react';
import { Language } from '../../types';
import { translations } from '../../translations';
import { FileCheck, CheckCircle2, ShieldCheck } from 'lucide-react';

interface DocumentServicesPageProps {
  currentLang: Language;
  onOpenBooking: () => void;
  onOpenServiceRequest: () => void;
}

export const DocumentServicesPage: React.FC<DocumentServicesPageProps> = ({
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
            <FileCheck size={16} />
            <span>Legal Document Drafting & Review</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-serif font-extrabold text-white">
            {t.service5Title}
          </h1>

          <p className="text-sm sm:text-base text-slate-300 font-light max-w-3xl leading-relaxed">
            {t.service5Desc}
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

        {/* Document Categories */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm space-y-4">
            <h3 className="text-xl font-serif font-bold text-[#0B1F3A]">
              Agreements & Contracts
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 font-light leading-relaxed">
              Commercial sale, real estate lease, debt settlement, employment contracts, and partnership agreements.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm space-y-4">
            <h3 className="text-xl font-serif font-bold text-[#0B1F3A]">
              Legal Declarations & POAs
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 font-light leading-relaxed">
              Sworn affidavits, single status statements, inheritance consent forms, and general/special powers of attorney.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm space-y-4">
            <h3 className="text-xl font-serif font-bold text-[#0B1F3A]">
              Corporate & NGO Filings
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 font-light leading-relaxed">
              Articles of association, memorandum of understanding (MoU), board resolution minutes, and compliance forms.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
