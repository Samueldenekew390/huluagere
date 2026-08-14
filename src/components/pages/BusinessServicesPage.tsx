import React from 'react';
import { Language } from '../../types';
import { translations } from '../../translations';
import { Building2, CheckCircle2, ShieldCheck, FileSignature } from 'lucide-react';

interface BusinessServicesPageProps {
  currentLang: Language;
  onOpenBooking: () => void;
  onOpenServiceRequest: () => void;
}

export const BusinessServicesPage: React.FC<BusinessServicesPageProps> = ({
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
            <Building2 size={16} />
            <span>Corporate Counsel & Organizational Support</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-serif font-extrabold text-white">
            {t.service2Title}
          </h1>

          <p className="text-sm sm:text-base text-slate-300 font-light max-w-3xl leading-relaxed">
            {t.service2Desc}
          </p>

          <div className="pt-4 flex flex-wrap gap-4">
            <button
              onClick={onOpenBooking}
              className="px-6 py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-[#0B1F3A] font-bold text-xs shadow-xl"
            >
              {t.retainerCTA}
            </button>

            <button
              onClick={onOpenServiceRequest}
              className="px-6 py-3.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-300 font-bold text-xs border border-slate-700"
            >
              {t.requestService}
            </button>
          </div>
        </div>

        {/* Retainer Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-3">
            <h3 className="font-serif font-bold text-[#0B1F3A] text-lg">Ongoing Retainer</h3>
            <p className="text-xs text-slate-600 font-light">
              Dedicated monthly legal counsel for companies, regular contract reviews, and priority access.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-3">
            <h3 className="font-serif font-bold text-[#0B1F3A] text-lg">NGO & Associations</h3>
            <p className="text-xs text-slate-600 font-light">
              Compliance documentation, labor agreements, civil society authority filings, and MoUs.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-3">
            <h3 className="font-serif font-bold text-[#0B1F3A] text-lg">Commercial Agreements</h3>
            <p className="text-xs text-slate-600 font-light">
              Shareholder agreements, joint venture contracts, partnership deeds, and supply agreements.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-3">
            <h3 className="font-serif font-bold text-[#0B1F3A] text-lg">Labor & HR Support</h3>
            <p className="text-xs text-slate-600 font-light">
              Employment contracts, workplace policies, termination notices, and labor law advisory.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
