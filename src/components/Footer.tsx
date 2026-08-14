import React from 'react';
import { Logo } from './Logo';
import { Language, PageView, SiteSettings } from '../types';
import { translations } from '../translations';
import { Phone, Mail, Send, Facebook, ShieldCheck, MapPin } from 'lucide-react';

interface FooterProps {
  currentLang: Language;
  onPageChange: (page: PageView) => void;
  onOpenBooking: () => void;
  onOpenPrivacy: () => void;
  onOpenTerms: () => void;
  settings: SiteSettings;
}

export const Footer: React.FC<FooterProps> = ({
  currentLang,
  onPageChange,
  onOpenBooking,
  onOpenPrivacy,
  onOpenTerms,
  settings,
}) => {
  const t = translations[currentLang];

  const handleNav = (page: PageView) => {
    onPageChange(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#071628] text-slate-300 border-t border-slate-800 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800">
          {/* Col 1: Brand & Overview */}
          <div className="lg:col-span-2 space-y-4">
            <Logo size="lg" variant="light" />
            
            <p className="text-xs text-slate-400 font-light leading-relaxed max-w-sm pt-2">
              Huluagerie Law & Translation Center is a professional legal and language services organization providing consultation, advocacy, corporate retainers, emigration documentation, and certified translations.
            </p>

            <div className="flex items-center gap-1.5 text-xs text-amber-300 font-semibold pt-1">
              <MapPin size={15} className="text-amber-400 shrink-0" />
              <span>Bahir Dar, Amhara Region, Ethiopia</span>
            </div>

            <div className="pt-2 flex items-center gap-3">
              <a
                href={settings.telegramUser}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-amber-400 transition-colors"
                title="Telegram"
              >
                <Send size={16} />
              </a>
              <a
                href={settings.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-blue-400 transition-colors"
                title="Facebook"
              >
                <Facebook size={16} />
              </a>
              <a
                href={`mailto:${settings.email}`}
                className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-emerald-400 transition-colors"
                title="Email"
              >
                <Mail size={16} />
              </a>
            </div>
          </div>

          {/* Col 2: Legal Services */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider font-serif">
              Legal Services
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => handleNav('legal-services')} className="hover:text-amber-300 transition-colors">
                  Legal Advocacy & Counsel
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('business')} className="hover:text-amber-300 transition-colors">
                  Business & Corporate Retainer
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('emigration')} className="hover:text-amber-300 transition-colors">
                  Emigration & International Docs
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('document-services')} className="hover:text-amber-300 transition-colors">
                  Contract & Document Review
                </button>
              </li>
              <li>
                <button onClick={onOpenBooking} className="text-amber-400 font-semibold hover:underline">
                  Book Confidential Session
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Translation Languages */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider font-serif">
              Sworn Languages
            </h4>
            <ul className="space-y-2 text-xs">
              <li>Amharic (አማርኛ)</li>
              <li>Afaan Oromo (Afaan Oromoo)</li>
              <li>Tigrinya (ትግርኛ)</li>
              <li>English (English)</li>
              <li>Arabic (العربية)</li>
              <li className="text-[11px] text-slate-500 italic">Others on request</li>
            </ul>
          </div>

          {/* Col 4: Contact & Quick Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider font-serif">
              Contact & Links
            </h4>
            <ul className="space-y-2 text-xs">
              <li className="flex items-start gap-1.5 text-amber-300 font-semibold pb-1 border-b border-slate-800">
                <MapPin size={14} className="shrink-0 text-amber-400 mt-0.5" />
                <span>Bahir Dar, Amhara Region, Ethiopia</span>
              </li>
              <li>
                <a href={`tel:${settings.phone}`} className="font-mono text-amber-300 font-bold hover:underline">
                  {settings.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${settings.email}`} className="text-slate-300 hover:underline">
                  {settings.email}
                </a>
              </li>
              <li>
                <button onClick={() => handleNav('about')} className="hover:text-amber-300">
                  {t.about}
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('faq')} className="hover:text-amber-300">
                  {t.faq}
                </button>
              </li>
              <li>
                <button onClick={onOpenPrivacy} className="hover:text-amber-300 text-slate-400">
                  {t.privacyPolicy}
                </button>
              </li>
              <li>
                <button onClick={onOpenTerms} className="hover:text-amber-300 text-slate-400">
                  {t.termsConditions}
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Footer Bottom Notice & Copyright */}
        <div className="pt-8 space-y-4 text-center">
          <p className="text-[11px] text-slate-500 max-w-4xl mx-auto leading-relaxed">
            {t.footerDisclaimer}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-2 border-t border-slate-800/80 pt-4">
            <span>{t.copyright}</span>
            <span className="text-[11px] text-slate-500">Huluagerie Law & Translation Center</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
