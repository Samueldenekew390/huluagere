import React from 'react';
import { Language, PageView } from '../types';
import { translations } from '../translations';
import { Building2, CheckCircle2, ShieldCheck, ArrowRight, FileSignature } from 'lucide-react';

interface BusinessRetainerSectionProps {
  currentLang: Language;
  onPageChange: (page: PageView) => void;
  onOpenBooking: () => void;
}

export const BusinessRetainerSection: React.FC<BusinessRetainerSectionProps> = ({
  currentLang,
  onPageChange,
  onOpenBooking,
}) => {
  const t = translations[currentLang];

  return (
    <section className="py-16 sm:py-20 bg-[#0B1F3A] text-white relative overflow-hidden">
      {/* Decorative SVG grid background */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Column Content */}
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-300 text-xs font-semibold tracking-wider uppercase">
              <Building2 size={16} className="text-amber-400 shrink-0" />
              <span>Corporate & NGO Retainer Packages</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-serif font-extrabold text-white leading-tight">
              {t.retainerTitle}
            </h2>

            <p className="text-sm sm:text-base text-slate-300 font-light leading-relaxed">
              {t.retainerDesc}
            </p>

            <div className="space-y-3 pt-2">
              <div className="flex items-start gap-3">
                <CheckCircle2 size={20} className="text-amber-400 shrink-0 mt-0.5" />
                <span className="text-sm text-slate-200 font-medium">{t.retainerBullet1}</span>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 size={20} className="text-amber-400 shrink-0 mt-0.5" />
                <span className="text-sm text-slate-200 font-medium">{t.retainerBullet2}</span>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 size={20} className="text-amber-400 shrink-0 mt-0.5" />
                <span className="text-sm text-slate-200 font-medium">{t.retainerBullet3}</span>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 size={20} className="text-amber-400 shrink-0 mt-0.5" />
                <span className="text-sm text-slate-200 font-medium">{t.retainerBullet4}</span>
              </div>
            </div>

            <div className="pt-4 flex flex-wrap gap-4">
              <button
                onClick={onOpenBooking}
                className="px-6 py-3.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-[#0B1F3A] font-bold text-sm shadow-xl flex items-center gap-2 transition-all"
              >
                <span>{t.retainerCTA}</span>
                <ArrowRight size={16} className="rtl:rotate-180" />
              </button>

              <button
                onClick={() => {
                  onPageChange('business');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="px-5 py-3.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-white font-medium text-sm border border-slate-700 transition-all"
              >
                View Retainer Details
              </button>
            </div>
          </div>

          {/* Right Column Visual Card */}
          <div className="bg-[#0F2942] rounded-3xl p-5 sm:p-8 border border-slate-700/80 shadow-2xl relative space-y-6">
            <div className="flex items-center justify-between gap-2 border-b border-slate-800 pb-4 sm:border-0 sm:pb-0">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center shrink-0">
                <FileSignature size={24} />
              </div>
              <div className="bg-amber-500/10 text-amber-300 border border-amber-500/30 text-[10px] uppercase font-bold tracking-widest px-2.5 py-1 rounded-full shrink-0">
                Legal Partnership
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-serif font-bold text-white">
                Who Benefits From Our Legal Retainer?
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-slate-300">
                <div className="p-4 rounded-xl bg-slate-800/60 border border-slate-700/60 space-y-1">
                  <span className="font-bold text-amber-300 block">Private Companies & PLC</span>
                  <p className="font-light text-slate-400">Regular contract reviews, employment dispute counsel, and tax compliance guidance.</p>
                </div>

                <div className="p-4 rounded-xl bg-slate-800/60 border border-slate-700/60 space-y-1">
                  <span className="font-bold text-amber-300 block">International NGOs</span>
                  <p className="font-light text-slate-400">Regulatory reporting, labor agreements, and memorandum of understanding (MoU) drafting.</p>
                </div>

                <div className="p-4 rounded-xl bg-slate-800/60 border border-slate-700/60 space-y-1">
                  <span className="font-bold text-amber-300 block">Associations & Unions</span>
                  <p className="font-light text-slate-400">Governance documentation, dispute resolution, and stakeholder representation.</p>
                </div>

                <div className="p-4 rounded-xl bg-slate-800/60 border border-slate-700/60 space-y-1">
                  <span className="font-bold text-amber-300 block">Foreign Investors</span>
                  <p className="font-light text-slate-400">EIC registration, land lease agreements, and cross-border commercial support.</p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-200 flex items-center gap-3">
                <ShieldCheck size={24} className="text-amber-400 shrink-0" />
                <span>All retainer arrangements include strict attorney-client confidentiality and priority response times.</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
