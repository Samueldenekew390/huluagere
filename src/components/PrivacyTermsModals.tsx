import React from 'react';
import { Language } from '../types';
import { translations } from '../translations';
import { X, ShieldCheck, FileText } from 'lucide-react';

interface PrivacyTermsModalsProps {
  currentLang: Language;
  privacyOpen: boolean;
  termsOpen: boolean;
  onClosePrivacy: () => void;
  onCloseTerms: () => void;
}

export const PrivacyTermsModals: React.FC<PrivacyTermsModalsProps> = ({
  currentLang,
  privacyOpen,
  termsOpen,
  onClosePrivacy,
  onCloseTerms,
}) => {
  const t = translations[currentLang];

  if (!privacyOpen && !termsOpen) return null;

  const isPrivacy = privacyOpen;
  const onClose = isPrivacy ? onClosePrivacy : onCloseTerms;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl shadow-2xl border border-slate-200 w-full max-w-2xl overflow-hidden animate-scaleIn my-8">
        {/* Modal Bar */}
        <div className="bg-[#0B1F3A] text-white p-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            {isPrivacy ? <ShieldCheck size={22} className="text-amber-400" /> : <FileText size={22} className="text-amber-400" />}
            <h3 className="text-xl font-serif font-bold text-white">
              {isPrivacy ? t.privacyPolicy : t.termsConditions}
            </h3>
          </div>

          <button onClick={onClose} className="p-2 rounded-full hover:bg-slate-800 text-slate-300">
            <X size={20} />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 space-y-4 max-h-[70vh] overflow-y-auto text-xs sm:text-sm text-slate-700 leading-relaxed">
          {isPrivacy ? (
            <>
              <h4 className="font-bold text-[#0B1F3A] text-base">Client Confidentiality & Data Privacy</h4>
              <p>
                At Huluagerie Law & Translation Center, protecting client privacy and preserving attorney-client confidentiality is a fundamental professional commitment.
              </p>

              <h5 className="font-bold text-[#0B1F3A]">1. Information Collection</h5>
              <p>
                We collect personal information (name, contact details, consultation dates, and attached legal or document files) strictly for the purpose of executing requested legal advocacy, consultation, or translation services.
              </p>

              <h5 className="font-bold text-[#0B1F3A]">2. Document Security</h5>
              <p>
                Uploaded documents are treated with utmost confidentiality. Client documents are never made public, disclosed to third parties without consent, or repurposed for external marketing.
              </p>

              <h5 className="font-bold text-[#0B1F3A]">3. Data Protection</h5>
              <p>
                Our systems adhere to strict security protocols to prevent unauthorized access, data leaks, or unauthorized document downloads.
              </p>
            </>
          ) : (
            <>
              <h4 className="font-bold text-[#0B1F3A] text-base">Terms of Service & Legal Disclaimer</h4>
              <p>
                By accessing Huluagerie Law & Translation Center services or submitting consultation requests, you acknowledge and agree to the following terms:
              </p>

              <h5 className="font-bold text-[#0B1F3A]">1. Scope of Information</h5>
              <p>
                Information provided on this website is for general informational guidance and does not by itself establish a formal attorney-client relationship until a formal agreement or retainer is executed.
              </p>

              <h5 className="font-bold text-[#0B1F3A]">2. Official Decision Disclaimer</h5>
              <p>
                Huluagerie provides professional assistance with documentation, translations, and applicable legal processes. Final decisions rendered by embassies, immigration authorities, courts, and government offices remain subject strictly to those relevant authorities.
              </p>

              <h5 className="font-bold text-[#0B1F3A]">3. Certified Translations</h5>
              <p>
                Sworn translations provided by Huluagerie are executed according to official legal terminology standards for government, court, and embassy use.
              </p>
            </>
          )}

          <div className="pt-4 text-right">
            <button
              onClick={onClose}
              className="px-6 py-2.5 rounded-xl bg-[#0B1F3A] text-amber-300 font-bold text-xs"
            >
              {t.close}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
