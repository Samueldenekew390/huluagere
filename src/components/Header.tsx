import React, { useState, useEffect } from 'react';
import { Logo } from './Logo';
import { Language, PageView } from '../types';
import { translations } from '../translations';
import { Menu, X, Globe, Calendar, FileText, Lock, ChevronDown, PhoneCall, MapPin } from 'lucide-react';

interface HeaderProps {
  currentLang: Language;
  onLanguageChange: (lang: Language) => void;
  currentPage: PageView;
  onPageChange: (page: PageView) => void;
  onOpenBooking: () => void;
  onOpenServiceRequest: () => void;
  phone: string;
}

export const Header: React.FC<HeaderProps> = ({
  currentLang,
  onLanguageChange,
  currentPage,
  onPageChange,
  onOpenBooking,
  onOpenServiceRequest,
  phone,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const t = translations[currentLang];

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const languageOptions: { code: Language; label: string; name: string }[] = [
    { code: 'en', label: 'EN', name: 'English' },
    { code: 'am', label: 'አማ', name: 'አማርኛ' },
    { code: 'om', label: 'OM', name: 'Afaan Oromoo' },
    { code: 'ti', label: 'ትግ', name: 'ትግርኛ' },
    { code: 'ar', label: 'AR', name: 'العربية' },
  ];

  const handleNavClick = (page: PageView) => {
    onPageChange(page);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 border-b ${
        isScrolled
          ? 'bg-[#0B1F3A]/95 backdrop-blur-md text-white shadow-xl border-amber-500/20 py-2.5'
          : 'bg-[#0B1F3A] text-white border-slate-800 py-3.5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-2">
          {/* Brand Logo */}
          <button
            onClick={() => handleNavClick('home')}
            className="focus:outline-none text-left shrink"
            aria-label="Huluagerie Home"
          >
            <div className="hidden sm:block">
              <Logo size="md" variant="light" />
            </div>
            <div className="sm:hidden">
              <Logo size="sm" variant="light" />
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden xl:flex items-center gap-1 text-xs font-medium tracking-wide">
            <button
              onClick={() => handleNavClick('home')}
              className={`px-2.5 py-1.5 rounded-md transition-colors ${
                currentPage === 'home'
                  ? 'bg-amber-500/20 text-amber-300 font-semibold border border-amber-500/30'
                  : 'text-gray-200 hover:text-white hover:bg-white/10'
              }`}
            >
              {t.home}
            </button>

            <button
              onClick={() => handleNavClick('about')}
              className={`px-2.5 py-1.5 rounded-md transition-colors ${
                currentPage === 'about'
                  ? 'bg-amber-500/20 text-amber-300 font-semibold border border-amber-500/30'
                  : 'text-gray-200 hover:text-white hover:bg-white/10'
              }`}
            >
              {t.about}
            </button>

            <button
              onClick={() => handleNavClick('legal-services')}
              className={`px-2.5 py-1.5 rounded-md transition-colors ${
                currentPage === 'legal-services'
                  ? 'bg-amber-500/20 text-amber-300 font-semibold border border-amber-500/30'
                  : 'text-gray-200 hover:text-white hover:bg-white/10'
              }`}
            >
              {t.legalServices}
            </button>

            <button
              onClick={() => handleNavClick('business')}
              className={`px-2.5 py-1.5 rounded-md transition-colors ${
                currentPage === 'business'
                  ? 'bg-amber-500/20 text-amber-300 font-semibold border border-amber-500/30'
                  : 'text-gray-200 hover:text-white hover:bg-white/10'
              }`}
            >
              {t.businessServices}
            </button>

            <button
              onClick={() => handleNavClick('emigration')}
              className={`px-2.5 py-1.5 rounded-md transition-colors ${
                currentPage === 'emigration'
                  ? 'bg-amber-500/20 text-amber-300 font-semibold border border-amber-500/30'
                  : 'text-gray-200 hover:text-white hover:bg-white/10'
              }`}
            >
              {t.emigrationServices}
            </button>

            <button
              onClick={() => handleNavClick('translation')}
              className={`px-2.5 py-1.5 rounded-md transition-colors ${
                currentPage === 'translation'
                  ? 'bg-amber-500/20 text-amber-300 font-semibold border border-amber-500/30'
                  : 'text-gray-200 hover:text-white hover:bg-white/10'
              }`}
            >
              {t.translationServices}
            </button>

            <button
              onClick={() => handleNavClick('resources')}
              className={`px-2.5 py-1.5 rounded-md transition-colors ${
                currentPage === 'resources'
                  ? 'bg-amber-500/20 text-amber-300 font-semibold border border-amber-500/30'
                  : 'text-gray-200 hover:text-white hover:bg-white/10'
              }`}
            >
              {t.resources}
            </button>

            <button
              onClick={() => handleNavClick('contact')}
              className={`px-2.5 py-1.5 rounded-md transition-colors ${
                currentPage === 'contact'
                  ? 'bg-amber-500/20 text-amber-300 font-semibold border border-amber-500/30'
                  : 'text-gray-200 hover:text-white hover:bg-white/10'
              }`}
            >
              {t.contact}
            </button>
          </nav>

          {/* Right Action Cluster & Language Selector */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Language Selector Dropdown */}
            <div className="relative">
              <button
                onClick={() => setLangDropdownOpen(!langDropdownOpen)}
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-slate-800/80 hover:bg-slate-700 text-xs font-semibold text-amber-300 border border-slate-700 transition-all focus:outline-none focus:ring-2 focus:ring-amber-400/50"
                aria-label="Select Language"
              >
                <Globe size={14} className="text-amber-400" />
                <span>
                  {languageOptions.find((l) => l.code === currentLang)?.label}
                </span>
                <ChevronDown size={12} className="opacity-70" />
              </button>

              {langDropdownOpen && (
                <div className="absolute right-0 mt-2 w-40 bg-[#0F2942] rounded-lg shadow-2xl border border-slate-700 py-1.5 z-50 text-xs">
                  {languageOptions.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => {
                        onLanguageChange(lang.code);
                        setLangDropdownOpen(false);
                      }}
                      className={`w-full text-left px-3.5 py-2 flex items-center justify-between transition-colors ${
                        currentLang === lang.code
                          ? 'bg-amber-500/20 text-amber-300 font-bold'
                          : 'text-gray-200 hover:bg-slate-800'
                      }`}
                    >
                      <span>{lang.name}</span>
                      <span className="text-[10px] uppercase font-mono px-1.5 py-0.5 rounded bg-slate-800 text-slate-300">
                        {lang.label}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Book Consultation Button */}
            <button
              onClick={onOpenBooking}
              className="hidden sm:flex items-center gap-1.5 px-3.5 py-1.5 rounded-md bg-amber-500 hover:bg-amber-400 text-[#0B1F3A] font-bold text-xs shadow-md hover:shadow-amber-500/20 transition-all duration-200 transform active:scale-95"
            >
              <Calendar size={14} />
              <span>{t.bookConsultation}</span>
            </button>

            {/* Request Service Button */}
            <button
              onClick={onOpenServiceRequest}
              className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-slate-800 hover:bg-slate-700 text-amber-300 font-medium text-xs border border-slate-700 transition-all"
            >
              <FileText size={14} />
              <span>{t.requestService}</span>
            </button>

            {/* Admin Portal Direct Icon */}
            <button
              onClick={() => handleNavClick('admin')}
              className="p-2 rounded-md bg-slate-800/60 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
              title={t.adminLogin}
              aria-label={t.adminLogin}
            >
              <Lock size={15} />
            </button>

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="xl:hidden p-2 rounded-md bg-slate-800 text-amber-400 hover:bg-slate-700 focus:outline-none"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-[#071628] border-b border-slate-800 px-4 pt-3 pb-6 space-y-3 animate-fadeIn">
          <div className="grid grid-cols-2 gap-2 text-xs py-2 border-b border-slate-800">
            <button
              onClick={() => handleNavClick('home')}
              className="p-2.5 text-left rounded bg-slate-800/80 text-white font-medium hover:bg-amber-500/20"
            >
              {t.home}
            </button>
            <button
              onClick={() => handleNavClick('about')}
              className="p-2.5 text-left rounded bg-slate-800/80 text-white font-medium hover:bg-amber-500/20"
            >
              {t.about}
            </button>
            <button
              onClick={() => handleNavClick('legal-services')}
              className="p-2.5 text-left rounded bg-slate-800/80 text-white font-medium hover:bg-amber-500/20"
            >
              {t.legalServices}
            </button>
            <button
              onClick={() => handleNavClick('business')}
              className="p-2.5 text-left rounded bg-slate-800/80 text-white font-medium hover:bg-amber-500/20"
            >
              {t.businessServices}
            </button>
            <button
              onClick={() => handleNavClick('emigration')}
              className="p-2.5 text-left rounded bg-slate-800/80 text-white font-medium hover:bg-amber-500/20"
            >
              {t.emigrationServices}
            </button>
            <button
              onClick={() => handleNavClick('translation')}
              className="p-2.5 text-left rounded bg-slate-800/80 text-white font-medium hover:bg-amber-500/20"
            >
              {t.translationServices}
            </button>
            <button
              onClick={() => handleNavClick('resources')}
              className="p-2.5 text-left rounded bg-slate-800/80 text-white font-medium hover:bg-amber-500/20"
            >
              {t.resources}
            </button>
            <button
              onClick={() => handleNavClick('contact')}
              className="p-2.5 text-left rounded bg-slate-800/80 text-white font-medium hover:bg-amber-500/20"
            >
              {t.contact}
            </button>
          </div>

          {/* Quick Action CTAs on Mobile */}
          <div className="flex flex-col gap-2 pt-2">
            <div className="px-3 py-2 rounded-lg bg-slate-800/90 border border-slate-700/80 text-amber-300 font-semibold text-[11px] flex items-center justify-center gap-1.5">
              <MapPin size={14} className="text-amber-400 shrink-0" />
              <span>Bahir Dar, Amhara Region, Ethiopia</span>
            </div>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenBooking();
              }}
              className="w-full py-3 rounded-lg bg-amber-500 text-[#0B1F3A] font-bold text-xs flex items-center justify-center gap-2 shadow-lg"
            >
              <Calendar size={16} />
              <span>{t.bookConsultation}</span>
            </button>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenServiceRequest();
              }}
              className="w-full py-3 rounded-lg bg-slate-800 text-amber-300 font-semibold text-xs border border-slate-700 flex items-center justify-center gap-2"
            >
              <FileText size={16} />
              <span>{t.requestService}</span>
            </button>

            <a
              href={`tel:${phone}`}
              className="w-full py-2.5 rounded-lg bg-emerald-700/80 hover:bg-emerald-600 text-white font-semibold text-xs flex items-center justify-center gap-2"
            >
              <PhoneCall size={15} />
              <span>{phone}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
