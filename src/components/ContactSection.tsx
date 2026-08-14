import React from 'react';
import { Language, SiteSettings } from '../types';
import { translations } from '../translations';
import { Phone, Mail, Send, Facebook, MessageSquare, MapPin, Clock, ExternalLink } from 'lucide-react';

interface ContactSectionProps {
  currentLang: Language;
  settings: SiteSettings;
  onOpenBooking: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  currentLang,
  settings,
  onOpenBooking,
}) => {
  const t = translations[currentLang];

  return (
    <section className="py-16 sm:py-20 bg-[#0B1F3A] text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Contact Details Column */}
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-bold uppercase tracking-wider border border-amber-500/30">
              <Phone size={14} />
              <span>Direct Communication Channels</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-serif font-extrabold text-white">
              {t.contactTitle}
            </h2>

            <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
              {t.contactSub}
            </p>

            <div className="space-y-4 pt-2">
              {/* Phone Clickable */}
              <a
                href={`tel:${settings.phone}`}
                className="flex items-center gap-4 p-4 rounded-2xl bg-slate-800/80 hover:bg-slate-700/90 border border-slate-700 transition-all group"
              >
                <div className="w-12 h-12 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                  <Phone size={22} />
                </div>
                <div>
                  <span className="text-[11px] uppercase font-bold text-slate-400 block">Phone Call</span>
                  <span className="text-base font-mono font-bold text-amber-300 group-hover:text-amber-200">
                    {settings.phone}
                  </span>
                </div>
              </a>

              {/* Email Clickable */}
              <a
                href={`mailto:${settings.email}`}
                className="flex items-center gap-4 p-4 rounded-2xl bg-slate-800/80 hover:bg-slate-700/90 border border-slate-700 transition-all group"
              >
                <div className="w-12 h-12 rounded-xl bg-blue-500/20 text-blue-400 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                  <Mail size={22} />
                </div>
                <div>
                  <span className="text-[11px] uppercase font-bold text-slate-400 block">Official Email</span>
                  <span className="text-sm font-bold text-white group-hover:text-amber-300">
                    {settings.email}
                  </span>
                </div>
              </a>

              {/* Telegram Links */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href={settings.telegramUser}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3.5 rounded-xl bg-sky-950/60 hover:bg-sky-900/80 border border-sky-800/80 text-sky-200 text-xs font-bold transition-all"
                >
                  <div className="flex items-center gap-2">
                    <Send size={16} className="text-sky-400" />
                    <span>Telegram Contact</span>
                  </div>
                  <ExternalLink size={14} />
                </a>

                <a
                  href={settings.telegramPage}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3.5 rounded-xl bg-sky-950/60 hover:bg-sky-900/80 border border-sky-800/80 text-sky-200 text-xs font-bold transition-all"
                >
                  <div className="flex items-center gap-2">
                    <Send size={16} className="text-sky-400" />
                    <span>Telegram Page</span>
                  </div>
                  <ExternalLink size={14} />
                </a>
              </div>

              {/* WhatsApp & Facebook */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href={settings.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3.5 rounded-xl bg-emerald-950/60 hover:bg-emerald-900/80 border border-emerald-800/80 text-emerald-200 text-xs font-bold transition-all"
                >
                  <div className="flex items-center gap-2">
                    <MessageSquare size={16} className="text-emerald-400" />
                    <span>WhatsApp Direct</span>
                  </div>
                  <ExternalLink size={14} />
                </a>

                <a
                  href={settings.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3.5 rounded-xl bg-blue-950/60 hover:bg-blue-900/80 border border-blue-800/80 text-blue-200 text-xs font-bold transition-all"
                >
                  <div className="flex items-center gap-2">
                    <Facebook size={16} className="text-blue-400" />
                    <span>Facebook Page</span>
                  </div>
                  <ExternalLink size={14} />
                </a>
              </div>
            </div>

            {/* Location & Hours Notes */}
            <div className="p-5 rounded-2xl bg-slate-800/80 border border-slate-700/80 space-y-3 text-xs text-slate-300">
              <div className="flex items-start gap-3 text-amber-300 font-bold text-sm">
                <MapPin size={20} className="shrink-0 text-amber-400 mt-0.5" />
                <div>
                  <span className="block text-white font-serif text-base font-bold">
                    {t.officeAddressTitle || 'Office Location'}
                  </span>
                  <span className="block text-amber-300 font-semibold text-xs mt-0.5">
                    Bahir Dar, Amhara Region, Ethiopia
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-700/60 text-[11px]">
                <div className="bg-slate-900/60 p-2 rounded-lg text-center">
                  <span className="text-slate-400 block uppercase text-[9px] font-bold">City</span>
                  <span className="text-white font-bold">Bahir Dar</span>
                </div>
                <div className="bg-slate-900/60 p-2 rounded-lg text-center">
                  <span className="text-slate-400 block uppercase text-[9px] font-bold">Region</span>
                  <span className="text-white font-bold">Amhara Region</span>
                </div>
                <div className="bg-slate-900/60 p-2 rounded-lg text-center">
                  <span className="text-slate-400 block uppercase text-[9px] font-bold">Country</span>
                  <span className="text-white font-bold">Ethiopia</span>
                </div>
              </div>

              <div className="flex items-center gap-2 text-slate-300 pt-1">
                <Clock size={16} className="text-amber-400 shrink-0" />
                <span>{settings.workingHours[currentLang] || settings.workingHours['en']}</span>
              </div>
            </div>
          </div>

          {/* Consultation Fast-Track & Google Maps Box */}
          <div className="space-y-6">
            <div className="bg-[#0F2942] rounded-3xl p-5 sm:p-8 border border-amber-500/30 shadow-2xl space-y-6">
              <h3 className="text-2xl font-serif font-bold text-white">
                Schedule an Instant Consultation
              </h3>

              <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                Prefer to book directly online? Use our confidential booking portal to select your preferred consultation format (In Person in Bahir Dar, Online, or Phone Call).
              </p>

              <button
                onClick={onOpenBooking}
                className="w-full py-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-[#0B1F3A] font-bold text-sm shadow-xl transition-all"
              >
                {t.bookConsultation}
              </button>
            </div>

            {/* Google Maps Section */}
            <div className="bg-slate-800/80 rounded-3xl p-5 border border-slate-700/80 shadow-xl space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-amber-300 font-bold text-xs sm:text-sm">
                  <MapPin size={16} className="text-amber-400" />
                  <span>Google Maps — Bahir Dar, Ethiopia</span>
                </div>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Bahir+Dar,+Ethiopia"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-amber-400 hover:text-amber-300 hover:underline flex items-center gap-1 font-bold"
                >
                  <span>{t.getDirections || 'Open in Google Maps'}</span>
                  <ExternalLink size={13} />
                </a>
              </div>

              <div className="rounded-2xl overflow-hidden border border-slate-700 shadow-inner h-64 bg-slate-900">
                <iframe
                  title="Huluagerie Law & Translation Center Location - Bahir Dar, Ethiopia"
                  src="https://maps.google.com/maps?q=Bahir%20Dar%2C%20Ethiopia&t=&z=13&ie=UTF8&iwloc=&output=embed"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
