import React from 'react';
import { Language } from '../../types';
import { translations } from '../../translations';
import { Scale, CheckCircle2, ShieldCheck, ArrowRight } from 'lucide-react';

interface LegalServicesPageProps {
  currentLang: Language;
  onOpenBooking: () => void;
  onOpenServiceRequest: () => void;
}

export const LegalServicesPage: React.FC<LegalServicesPageProps> = ({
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
            <Scale size={16} />
            <span>Core Advocacy & Legal Practice</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-serif font-extrabold text-white">
            {t.service1Title}
          </h1>

          <p className="text-sm sm:text-base text-slate-300 font-light max-w-3xl leading-relaxed">
            {t.service1Desc}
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

        {/* Practice Areas */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm space-y-4">
            <h3 className="text-xl font-serif font-bold text-[#0B1F3A]">
              Court & Dispute Legal Counsel
            </h3>
            <ul className="space-y-3 text-xs sm:text-sm text-slate-700">
              <li className="flex items-start gap-2">
                <CheckCircle2 size={18} className="text-amber-500 shrink-0 mt-0.5" />
                <span>Civil and commercial dispute settlement consultation.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 size={18} className="text-amber-500 shrink-0 mt-0.5" />
                <span>Preparation of legal claims, defenses, appeals, and court petitions.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 size={18} className="text-amber-500 shrink-0 mt-0.5" />
                <span>Property, inheritance, and real estate legal representation counsel.</span>
              </li>
            </ul>
          </div>

          <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm space-y-4">
            <h3 className="text-xl font-serif font-bold text-[#0B1F3A]">
              Contracts & Personal Documents
            </h3>
            <ul className="space-y-3 text-xs sm:text-sm text-slate-700">
              <li className="flex items-start gap-2">
                <CheckCircle2 size={18} className="text-amber-500 shrink-0 mt-0.5" />
                <span>Drafting and reviewing lease, sale, and debt agreements.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 size={18} className="text-amber-500 shrink-0 mt-0.5" />
                <span>Power of attorney (POA) and sworn affidavit drafting.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 size={18} className="text-amber-500 shrink-0 mt-0.5" />
                <span>Pre-litigation risk analysis and negotiation advice.</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
