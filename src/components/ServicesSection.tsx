import React from 'react';
import { Language, PageView } from '../types';
import { translations } from '../translations';
import { Scale, Building2, Globe, Languages, FileCheck, PhoneCall, ArrowRight, ShieldAlert } from 'lucide-react';

interface ServicesSectionProps {
  currentLang: Language;
  onPageChange: (page: PageView) => void;
  onOpenBooking: () => void;
  onOpenServiceRequest: () => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  currentLang,
  onPageChange,
  onOpenBooking,
  onOpenServiceRequest,
}) => {
  const t = translations[currentLang];

  const services = [
    {
      id: 'advocacy',
      icon: Scale,
      title: t.service1Title,
      desc: t.service1Desc,
      items: ['Legal Counsel & Representation', 'Contract Drafting & Review', 'Dispute Settlement Support', 'Court Process Assistance'],
      link: 'legal-services' as PageView,
      color: 'from-amber-500/10 to-amber-600/5 text-amber-500 border-amber-500/30',
    },
    {
      id: 'business',
      icon: Building2,
      title: t.service2Title,
      desc: t.service2Desc,
      items: ['Corporate Retainers', 'Compliance & Regulations', 'NGO & Association Docs', 'Commercial Disputes'],
      link: 'business' as PageView,
      color: 'from-blue-500/10 to-blue-600/5 text-blue-500 border-blue-500/30',
    },
    {
      id: 'emigration',
      icon: Globe,
      title: t.service3Title,
      desc: t.service3Desc,
      items: ['Power of Attorney (POA)', 'Affidavits & Declarations', 'Document Authentication Guidance', 'Embassy Process Support'],
      link: 'emigration' as PageView,
      color: 'from-emerald-500/10 to-emerald-600/5 text-emerald-500 border-emerald-500/30',
    },
    {
      id: 'translation',
      icon: Languages,
      title: t.service4Title,
      desc: t.service4Desc,
      items: ['Legal & Court Translations', 'Certificates & Academic Docs', 'Commercial & Business Papers', '5 Core Languages'],
      link: 'translation' as PageView,
      color: 'from-purple-500/10 to-purple-600/5 text-purple-500 border-purple-500/30',
    },
    {
      id: 'documents',
      icon: FileCheck,
      title: t.service5Title,
      desc: t.service5Desc,
      items: ['Agreements & Contracts', 'Legal Declarations', 'Corporate Records', 'Official Certification'],
      link: 'document-services' as PageView,
      color: 'from-indigo-500/10 to-indigo-600/5 text-indigo-500 border-indigo-500/30',
    },
    {
      id: 'consultation',
      icon: PhoneCall,
      title: t.service6Title,
      desc: t.service6Desc,
      items: ['In-Person Office Meetings', 'Confidential Phone Sessions', 'Secure Video Consultation', 'Document Review'],
      link: 'book' as PageView,
      color: 'from-amber-600/10 to-amber-700/5 text-amber-600 border-amber-600/30',
    },
  ];

  return (
    <section className="py-16 sm:py-20 bg-slate-50 text-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-bold tracking-widest text-amber-600 uppercase bg-amber-100 px-3 py-1 rounded-full border border-amber-200">
            Huluagerie Legal & Language Solutions
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-extrabold text-[#0B1F3A]">
            {t.ourServicesTitle}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 font-light leading-relaxed">
            {t.ourServicesSub}
          </p>
        </div>

        {/* 6 Core Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 pt-12">
          {services.map((svc) => {
            const Icon = svc.icon;
            return (
              <div
                key={svc.id}
                className="group relative bg-white rounded-2xl p-6 sm:p-8 shadow-sm hover:shadow-xl border border-slate-200 hover:border-amber-400 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Service Icon */}
                  <div
                    className={`w-14 h-14 rounded-xl bg-gradient-to-br ${svc.color} border flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition-transform duration-300`}
                  >
                    <Icon size={28} />
                  </div>

                  <h3 className="text-xl font-serif font-bold text-[#0B1F3A] mb-3 group-hover:text-amber-600 transition-colors">
                    {svc.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-600 font-light leading-relaxed mb-6">
                    {svc.desc}
                  </p>

                  {/* Highlights */}
                  <ul className="space-y-2 mb-6 border-t border-slate-100 pt-4">
                    {svc.items.map((item, idx) => (
                      <li key={idx} className="flex items-center text-xs text-slate-700 gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Service Card Action */}
                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <button
                    onClick={() => {
                      if (svc.id === 'consultation') {
                        onOpenBooking();
                      } else {
                        onPageChange(svc.link);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }
                    }}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0B1F3A] group-hover:text-amber-600 transition-colors"
                  >
                    <span>Learn More & Request</span>
                    <ArrowRight size={14} className="rtl:rotate-180 group-hover:translate-x-1 transition-transform" />
                  </button>

                  <button
                    onClick={onOpenServiceRequest}
                    className="text-[11px] font-medium text-slate-500 hover:text-amber-600 underline"
                  >
                    Request Now
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Emigration Notice & Legal Disclaimer Banner */}
        <div className="mt-12 bg-[#0B1F3A] text-white rounded-2xl p-6 sm:p-8 border border-amber-500/30 shadow-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-3xl">
            <div className="flex items-center gap-2 text-amber-400 font-bold text-xs uppercase tracking-wider">
              <ShieldAlert size={18} className="shrink-0" />
              <span>Official Emigration & International Documentation Notice</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-200 font-light leading-relaxed">
              {t.emigrationDisclaimer}
            </p>
          </div>

          <button
            onClick={() => {
              onPageChange('emigration');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="shrink-0 px-5 py-3 rounded-lg bg-amber-500 hover:bg-amber-400 text-[#0B1F3A] font-bold text-xs shadow-md transition-all"
          >
            Read Emigration Guidelines
          </button>
        </div>
      </div>
    </section>
  );
};
