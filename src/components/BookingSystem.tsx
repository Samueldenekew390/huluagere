import React, { useState } from 'react';
import { Booking, Language } from '../types';
import { translations } from '../translations';
import { loadBookings, saveBookings } from '../services/storage';
import { saveConsultationBookingToSupabase } from '../services/supabase';
import { Calendar, Clock, User, Phone, Mail, FileText, CheckCircle, ShieldCheck, MapPin, Video, PhoneCall } from 'lucide-react';

interface BookingSystemProps {
  currentLang: Language;
  onSuccess?: () => void;
  isModal?: boolean;
  onCloseModal?: () => void;
}

export const BookingSystem: React.FC<BookingSystemProps> = ({
  currentLang,
  onSuccess,
  isModal = false,
  onCloseModal,
}) => {
  const t = translations[currentLang];
  const todayStr = new Date().toISOString().split('T')[0];

  const initialFormState = {
    clientName: '',
    phone: '',
    email: '',
    service: 'Legal Consultation',
    preferredDate: todayStr,
    preferredTime: '10:00 AM',
    consultationType: 'In Person' as 'In Person' | 'Online' | 'Phone',
    description: '',
  };

  const [formData, setFormData] = useState(initialFormState);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const servicesList = [
    'Legal Consultation',
    'Legal Advocacy & Court Representation',
    'Business & Corporate Legal Retainer',
    'Emigration & International Documentation',
    'Certified Document Translation',
    'Contract Drafting & Legal Review',
    'Affidavit & Power of Attorney (POA)',
    'Other Service',
  ];

  const timeSlots = [
    '9:00 AM',
    '10:30 AM',
    '1:30 PM',
    '3:00 PM',
    '4:30 PM',
  ];

  const resetForm = () => {
    setFormData(initialFormState);
    setErrorMsg('');
    setSubmitted(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Prevent duplicate submission if already processing
    if (isSubmitting) return;

    setErrorMsg('');

    // Validation checks
    if (!formData.clientName.trim() || !formData.phone.trim() || !formData.email.trim()) {
      setErrorMsg('Please fill in all required personal information fields (Name, Phone, and Email).');
      return;
    }

    if (formData.preferredDate < todayStr) {
      setErrorMsg('Preferred date cannot be in the past. Please select a valid future date.');
      return;
    }

    // Immediately enter submitting state
    setIsSubmitting(true);

    try {
      // 1. Insert into Supabase database table 'consultation_bookings' first
      let dbId = 'booking-' + Date.now();
      try {
        const sbRes = await saveConsultationBookingToSupabase({
          fullName: formData.clientName.trim(),
          email: formData.email.trim(),
          phone: formData.phone.trim(),
          serviceRequired: formData.service,
          preferredDate: formData.preferredDate,
          preferredTime: formData.preferredTime,
          consultationType: formData.consultationType,
          briefDescription: formData.description.trim(),
          status: 'pending',
        });

        if (sbRes && sbRes.data && sbRes.data.length > 0 && sbRes.data[0].id) {
          dbId = sbRes.data[0].id;
        }
      } catch (sbErr) {
        console.warn('Supabase insert warning, saving locally:', sbErr);
      }

      const newBooking: Booking = {
        id: dbId,
        clientName: formData.clientName.trim(),
        phone: formData.phone.trim(),
        email: formData.email.trim(),
        service: formData.service,
        preferredDate: formData.preferredDate,
        preferredTime: formData.preferredTime,
        consultationType: formData.consultationType,
        description: formData.description.trim(),
        status: 'New',
        createdAt: new Date().toISOString(),
      };

      // 2. Save locally to localStorage
      const existing = loadBookings();
      saveBookings([newBooking, ...existing]);

      // Show success screen inside modal / component
      setSubmitted(true);

      if (onSuccess) {
        onSuccess();
      }
    } catch (err: any) {
      // Log detailed error to browser console as required
      console.error('Detailed Consultation Booking Submission Error:', err);

      // Display user-friendly message
      const friendlyMessage =
        err?.message || 'Unable to complete your booking. Please check your network connection and try again.';
      setErrorMsg(friendlyMessage);
    } finally {
      // ALWAYS restore button state safely in finally block
      setIsSubmitting(false);
    }
  };

  return (
    <div className={`bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden ${isModal ? 'p-6 sm:p-8' : 'p-6 sm:p-10 max-w-4xl mx-auto'}`}>
      {!submitted ? (
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Form Header */}
          <div className="space-y-2 border-b border-slate-100 pb-4">
            <div className="flex items-center gap-2 text-amber-600 font-bold text-xs uppercase tracking-wider">
              <Calendar size={18} />
              <span>Confidential Appointment System</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-serif font-extrabold text-[#0B1F3A]">
              {t.bookingTitle}
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 font-light">
              {t.bookingSub}
            </p>
          </div>

          {errorMsg && (
            <div className="p-3.5 bg-red-50 border border-red-200 rounded-xl text-xs font-semibold text-red-700">
              {errorMsg}
            </div>
          )}

          {/* Consultation Format Options */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
              {t.consultationType} *
            </label>
            <div className="grid grid-cols-3 gap-3">
              <button
                type="button"
                onClick={() => setFormData({ ...formData, consultationType: 'In Person' })}
                className={`p-3.5 rounded-xl border text-xs font-bold flex flex-col items-center gap-1.5 transition-all ${
                  formData.consultationType === 'In Person'
                    ? 'border-amber-500 bg-amber-50/80 text-[#0B1F3A] ring-2 ring-amber-400/20 shadow-sm'
                    : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                <MapPin size={18} className="text-amber-600" />
                <span>{t.inPerson}</span>
              </button>

              <button
                type="button"
                onClick={() => setFormData({ ...formData, consultationType: 'Online' })}
                className={`p-3.5 rounded-xl border text-xs font-bold flex flex-col items-center gap-1.5 transition-all ${
                  formData.consultationType === 'Online'
                    ? 'border-amber-500 bg-amber-50/80 text-[#0B1F3A] ring-2 ring-amber-400/20 shadow-sm'
                    : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                <Video size={18} className="text-blue-600" />
                <span>{t.online}</span>
              </button>

              <button
                type="button"
                onClick={() => setFormData({ ...formData, consultationType: 'Phone' })}
                className={`p-3.5 rounded-xl border text-xs font-bold flex flex-col items-center gap-1.5 transition-all ${
                  formData.consultationType === 'Phone'
                    ? 'border-amber-500 bg-amber-50/80 text-[#0B1F3A] ring-2 ring-amber-400/20 shadow-sm'
                    : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                <PhoneCall size={18} className="text-emerald-600" />
                <span>{t.phoneCall}</span>
              </button>
            </div>

            {formData.consultationType === 'In Person' && (
              <div className="p-2.5 rounded-lg bg-amber-50/90 border border-amber-200 text-amber-900 text-xs flex items-center gap-2 animate-fadeIn">
                <MapPin size={15} className="text-amber-600 shrink-0" />
                <span>Office Location: <strong className="font-semibold">Bahir Dar, Amhara Region, Ethiopia</strong></span>
              </div>
            )}
          </div>

          {/* Contact Information Fields */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                {t.fullName} *
              </label>
              <div className="relative">
                <User size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  required
                  placeholder="e.g. Abebe Bikila"
                  value={formData.clientName}
                  onChange={(e) => setFormData({ ...formData, clientName: e.target.value })}
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-300 text-xs sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                {t.phone} *
              </label>
              <div className="relative">
                <Phone size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="tel"
                  required
                  placeholder="+251 9..."
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-300 text-xs sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                {t.email} *
              </label>
              <div className="relative">
                <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="email"
                  required
                  placeholder="name@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-300 text-xs sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                {t.serviceRequired} *
              </label>
              <select
                value={formData.service}
                onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-xs sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500 bg-white"
              >
                {servicesList.map((svc, idx) => (
                  <option key={idx} value={svc}>
                    {svc}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Date and Time Pickers */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                {t.preferredDate} *
              </label>
              <div className="relative">
                <Calendar size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="date"
                  min={todayStr}
                  required
                  value={formData.preferredDate}
                  onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-300 text-xs sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                {t.preferredTime} *
              </label>
              <div className="relative">
                <Clock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <select
                  value={formData.preferredTime}
                  onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-300 text-xs sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500 bg-white"
                >
                  {timeSlots.map((slot, idx) => (
                    <option key={idx} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Description Textarea */}
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
              {t.briefDescription}
            </label>
            <textarea
              rows={3}
              placeholder="Briefly describe your legal or translation query..."
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full p-3 rounded-xl border border-slate-300 text-xs sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500"
            />
          </div>

          {/* Privacy Note */}
          <div className="flex items-center gap-2 text-[11px] text-slate-500">
            <ShieldCheck size={16} className="text-emerald-600 shrink-0" />
            <span>Your information is strictly protected by attorney-client confidentiality standards.</span>
          </div>

          {/* Submit Button */}
          <div className="flex items-center gap-3 pt-2">
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-4 rounded-xl bg-[#0B1F3A] hover:bg-slate-800 text-amber-300 font-bold text-sm shadow-xl transition-all disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {isSubmitting ? t.submitting : t.submitBooking}
            </button>

            {isModal && onCloseModal && (
              <button
                type="button"
                onClick={onCloseModal}
                className="px-5 py-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm transition-all"
              >
                {t.close}
              </button>
            )}
          </div>
        </form>
      ) : (
        /* Confirmation State */
        <div className="text-center py-8 space-y-4 animate-fadeIn">
          <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-inner">
            <CheckCircle size={36} />
          </div>

          <h3 className="text-2xl font-serif font-extrabold text-[#0B1F3A]">
            {t.bookingSuccessTitle}
          </h3>

          <p className="text-sm text-slate-600 font-light max-w-lg mx-auto leading-relaxed">
            {t.bookingSuccessMsg}
          </p>

          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 text-xs text-slate-700 max-w-md mx-auto space-y-1 text-left">
            <p><strong className="text-[#0B1F3A]">Client Name:</strong> {formData.clientName}</p>
            <p><strong className="text-[#0B1F3A]">Requested Service:</strong> {formData.service}</p>
            <p><strong className="text-[#0B1F3A]">Date & Time:</strong> {formData.preferredDate} at {formData.preferredTime}</p>
            <p><strong className="text-[#0B1F3A]">Format:</strong> {formData.consultationType}</p>
          </div>

          <div className="pt-4 flex justify-center gap-3">
            <button
              onClick={() => {
                setSubmitted(false);
                setFormData({
                  clientName: '',
                  phone: '',
                  email: '',
                  service: 'Legal Consultation',
                  preferredDate: todayStr,
                  preferredTime: '10:00 AM',
                  consultationType: 'In Person',
                  description: '',
                });
              }}
              className="px-6 py-2.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-[#0B1F3A] font-bold text-xs shadow"
            >
              Book Another Session
            </button>

            {isModal && onCloseModal && (
              <button
                onClick={onCloseModal}
                className="px-5 py-2.5 rounded-lg bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold text-xs"
              >
                {t.close}
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
