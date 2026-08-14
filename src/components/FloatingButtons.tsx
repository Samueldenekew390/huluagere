import React, { useState, useEffect } from 'react';
import { Phone, MessageSquare, Send, ArrowUp } from 'lucide-react';

interface FloatingButtonsProps {
  phone: string;
  whatsapp: string;
  telegram: string;
}

export const FloatingButtons: React.FC<FloatingButtonsProps> = ({
  phone,
  whatsapp,
  telegram,
}) => {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="fixed bottom-4 right-3 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end gap-2.5 sm:gap-3 pointer-events-none">
      {/* Scroll To Top Button */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="pointer-events-auto p-3 rounded-full bg-[#0B1F3A] hover:bg-slate-800 text-amber-400 shadow-2xl border border-slate-700 transition-all transform hover:scale-110 active:scale-95"
          aria-label="Scroll to Top"
        >
          <ArrowUp size={18} />
        </button>
      )}

      {/* Telegram Floating Button */}
      <a
        href={telegram}
        target="_blank"
        rel="noopener noreferrer"
        className="pointer-events-auto p-3 rounded-full bg-sky-500 hover:bg-sky-400 text-white shadow-2xl transition-all transform hover:scale-110 active:scale-95 flex items-center justify-center"
        title="Telegram Contact"
        aria-label="Telegram"
      >
        <Send size={18} />
      </a>

      {/* WhatsApp Floating Button */}
      <a
        href={whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        className="pointer-events-auto p-3.5 rounded-full bg-emerald-500 hover:bg-emerald-400 text-white shadow-2xl transition-all transform hover:scale-110 active:scale-95 flex items-center justify-center"
        title="WhatsApp Direct"
        aria-label="WhatsApp"
      >
        <MessageSquare size={20} />
      </a>

      {/* Phone Call Floating Button */}
      <a
        href={`tel:${phone}`}
        className="pointer-events-auto p-3.5 rounded-full bg-amber-500 hover:bg-amber-400 text-[#0B1F3A] shadow-2xl transition-all transform hover:scale-110 active:scale-95 flex items-center justify-center font-bold"
        title="Call Huluagerie"
        aria-label="Phone Call"
      >
        <Phone size={20} />
      </a>
    </div>
  );
};
