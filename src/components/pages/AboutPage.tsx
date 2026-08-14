import React from 'react';
import { Language } from '../../types';
import { translations } from '../../translations';
import { Scale, Award, ShieldCheck, Globe, Users, CheckCircle2, MapPin } from 'lucide-react';

interface AboutPageProps {
  currentLang: Language;
  onOpenBooking: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ currentLang, onOpenBooking }) => {
  const t = translations[currentLang];

  return (
    <div className="py-12 sm:py-16 bg-slate-50 text-slate-900 animate-fadeIn">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Banner */}
        <div className="bg-[#0B1F3A] text-white rounded-3xl p-8 sm:p-12 border border-amber-500/30 shadow-2xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-bold uppercase tracking-wider">
            <Scale size={16} />
            <span>Huluagerie Institutional Overview</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-serif font-extrabold text-white leading-tight">
            {t.aboutTitle}
          </h1>

          <p className="text-sm sm:text-lg text-slate-300 font-light max-w-3xl leading-relaxed">
            {t.aboutMissionText}
          </p>

          <div className="pt-2 flex items-center gap-2 text-xs sm:text-sm font-semibold text-amber-300">
            <MapPin size={18} className="text-amber-400 shrink-0" />
            <span>Headquartered in Bahir Dar, Amhara Region, Ethiopia</span>
          </div>
        </div>

        {/* Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm space-y-4">
            <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center">
              <Award size={26} />
            </div>
            <h3 className="text-xl font-serif font-bold text-[#0B1F3A]">
              Legal Excellence
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 font-light leading-relaxed">
              Providing rigorous legal consultation, dispute resolution counsel, court representation, and corporate drafting rooted in Ethiopian federal and regional legal frameworks.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm space-y-4">
            <div className="w-12 h-12 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center">
              <Globe size={26} />
            </div>
            <h3 className="text-xl font-serif font-bold text-[#0B1F3A]">
              5-Language Expertise
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 font-light leading-relaxed">
              Offering sworn and certified translations across Amharic, Afaan Oromo, Tigrinya, English, and Arabic for official court, commercial, and embassy requirements.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm space-y-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
              <ShieldCheck size={26} />
            </div>
            <h3 className="text-xl font-serif font-bold text-[#0B1F3A]">
              Emigration Compliance
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 font-light leading-relaxed">
              Assisting individuals and diaspora communities with international legal document preparation, powers of attorney (POA), affidavits, and consular authentications.
            </p>
          </div>
        </div>

        {/* Call to action */}
        <div className="text-center pt-6">
          <button
            onClick={onOpenBooking}
            className="px-8 py-4 rounded-xl bg-[#0B1F3A] hover:bg-slate-800 text-amber-300 font-bold text-sm shadow-xl"
          >
            {t.bookConsultation}
          </button>
        </div>
      </div>
    </div>
  );
};
