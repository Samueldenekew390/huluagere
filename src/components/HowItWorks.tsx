import React from 'react';
import { Language } from '../types';
import { translations } from '../translations';
import { FilePlus, SearchCheck, MessageSquare, Cog, CheckCircle2 } from 'lucide-react';

interface HowItWorksProps {
  currentLang: Language;
  onOpenBooking: () => void;
}

export const HowItWorks: React.FC<HowItWorksProps> = ({ currentLang, onOpenBooking }) => {
  const t = translations[currentLang];

  const steps = [
    {
      number: '01',
      title: t.step1Title,
      desc: t.step1Desc,
      icon: FilePlus,
    },
    {
      number: '02',
      title: t.step2Title,
      desc: t.step2Desc,
      icon: SearchCheck,
    },
    {
      number: '03',
      title: t.step3Title,
      desc: t.step3Desc,
      icon: MessageSquare,
    },
    {
      number: '04',
      title: t.step4Title,
      desc: t.step4Desc,
      icon: Cog,
    },
    {
      number: '05',
      title: t.step5Title,
      desc: t.step5Desc,
      icon: CheckCircle2,
    },
  ];

  return (
    <section className="py-16 sm:py-20 bg-slate-100 text-slate-900 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-bold tracking-widest text-amber-700 uppercase bg-amber-100 px-3 py-1 rounded-full border border-amber-200">
            Transparent 5-Step Process
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-extrabold text-[#0B1F3A]">
            {t.howItWorksTitle}
          </h2>
        </div>

        {/* 5-Step Timeline Grid */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 pt-12 relative">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div
                key={idx}
                className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm relative flex flex-col justify-between hover:border-amber-400 hover:shadow-lg transition-all"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-2xl font-serif font-black text-amber-500 opacity-90">
                      {step.number}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center border border-amber-200">
                      <Icon size={20} />
                    </div>
                  </div>

                  <h3 className="text-base font-serif font-bold text-[#0B1F3A] mb-2">
                    {step.title}
                  </h3>

                  <p className="text-xs text-slate-600 font-light leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA Banner */}
        <div className="mt-10 text-center">
          <button
            onClick={onOpenBooking}
            className="px-8 py-3.5 rounded-lg bg-[#0B1F3A] hover:bg-slate-800 text-amber-300 font-bold text-sm shadow-xl inline-flex items-center gap-2 transition-all transform hover:-translate-y-0.5"
          >
            <span>Start Step 01: Book Consultation</span>
          </button>
        </div>
      </div>
    </section>
  );
};
