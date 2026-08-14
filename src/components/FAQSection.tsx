import React, { useState } from 'react';
import { FAQItem, Language } from '../types';
import { translations } from '../translations';
import { HelpCircle, ChevronDown, ChevronUp, ShieldAlert } from 'lucide-react';

interface FAQSectionProps {
  faqs: FAQItem[];
  currentLang: Language;
}

export const FAQSection: React.FC<FAQSectionProps> = ({ faqs, currentLang }) => {
  const t = translations[currentLang];
  const publishedFaqs = faqs.filter((f) => f.isPublished);
  const [openId, setOpenId] = useState<string | null>(publishedFaqs[0]?.id || null);

  const toggle = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section className="py-16 bg-white text-slate-900 border-t border-slate-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center space-y-3 mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold uppercase tracking-wider border border-amber-200">
            <HelpCircle size={16} className="text-amber-600 shrink-0" />
            <span>Answers & Clarifications</span>
          </div>

          <h2 className="text-3xl font-serif font-extrabold text-[#0B1F3A]">
            {t.faqTitle}
          </h2>
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-4">
          {publishedFaqs.map((faq) => {
            const isOpen = openId === faq.id;
            const questionText = faq.question[currentLang] || faq.question['en'];
            const answerText = faq.answer[currentLang] || faq.answer['en'];
            const isVisaQuestion = faq.id === 'faq-5' || questionText.toLowerCase().includes('visa');

            return (
              <div
                key={faq.id}
                className={`rounded-2xl border transition-all overflow-hidden ${
                  isOpen
                    ? 'border-amber-400 bg-amber-50/30 shadow-md'
                    : 'border-slate-200 bg-slate-50 hover:border-slate-300'
                }`}
              >
                <button
                  onClick={() => toggle(faq.id)}
                  className="w-full text-left p-5 flex items-center justify-between gap-4 font-serif font-bold text-base text-[#0B1F3A] focus:outline-none"
                >
                  <span className="flex items-center gap-2">
                    {isVisaQuestion && <ShieldAlert size={18} className="text-amber-600 shrink-0" />}
                    <span>{questionText}</span>
                  </span>
                  {isOpen ? (
                    <ChevronUp size={20} className="text-amber-600 shrink-0" />
                  ) : (
                    <ChevronDown size={20} className="text-slate-400 shrink-0" />
                  )}
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-1 border-t border-slate-200/60 text-xs sm:text-sm text-slate-700 font-light leading-relaxed">
                    {isVisaQuestion ? (
                      <div className="p-3.5 bg-amber-100/70 border border-amber-300 rounded-xl text-amber-900 font-medium">
                        {answerText}
                      </div>
                    ) : (
                      <p>{answerText}</p>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
