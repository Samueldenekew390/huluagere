import React, { useState } from 'react';
import { ServiceRequest, Language } from '../types';
import { translations } from '../translations';
import { loadServiceRequests, saveServiceRequests } from '../services/storage';
import { saveServiceRequestToSupabase, uploadToSupabaseStorage } from '../services/supabase';
import { X, FileText, Upload, CheckCircle, ShieldAlert, Globe, User, Phone, Mail } from 'lucide-react';

interface ServiceRequestModalProps {
  currentLang: Language;
  isOpen: boolean;
  onClose: () => void;
}

export const ServiceRequestModal: React.FC<ServiceRequestModalProps> = ({
  currentLang,
  isOpen,
  onClose,
}) => {
  const t = translations[currentLang];

  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    country: 'Ethiopia',
    service: 'Certified Translation',
    sourceLang: 'Amharic',
    targetLang: 'English',
    description: '',
  });

  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [fileDataUrl, setFileDataUrl] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [uploadedFilesInfo, setUploadedFilesInfo] = useState<{ name: string; url: string }[]>([]);

  if (!isOpen) return null;

  const servicesList = [
    'Certified Translation',
    'Legal Consultation',
    'Legal Advocacy',
    'Business Legal Services',
    'Legal Retainer Agreement',
    'Emigration & Overseas Documentation',
    'Document Review & Verification',
    'Contract Drafting',
    'Other Service',
  ];

  const languagesList = [
    'Amharic',
    'Afaan Oromo',
    'Tigrinya',
    'English',
    'Arabic',
    'Other Language',
  ];

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const filesArray: File[] = Array.from(e.target.files);
      const oversized = filesArray.find((f) => f.size > 10 * 1024 * 1024);
      if (oversized) {
        setErrorMsg(`File "${oversized.name}" exceeds 10MB limit. Please attach a smaller file.`);
        return;
      }
      setSelectedFiles(filesArray);
      setErrorMsg('');
      setSuccessMsg('');

      const firstFile = filesArray[0];
      const reader = new FileReader();
      reader.onloadend = () => {
        setFileDataUrl(reader.result as string);
      };
      reader.readAsDataURL(firstFile);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // Prevent duplicate submission
    if (isSubmitting) return;

    setErrorMsg('');
    setSuccessMsg('');

    if (!formData.fullName.trim() || !formData.phone.trim() || !formData.email.trim()) {
      setErrorMsg('Please complete all required personal information fields.');
      return;
    }

    setIsSubmitting(true);
    setIsUploading(selectedFiles.length > 0);
    setUploadProgress(0);

    const uploadedInfoList: { name: string; url: string }[] = [];

    try {
      // Step 1: Upload files to Supabase Storage if files were selected
      if (selectedFiles.length > 0) {
        for (let i = 0; i < selectedFiles.length; i++) {
          const file = selectedFiles[i];
          try {
            const result = await uploadToSupabaseStorage(file, (pct) => setUploadProgress(pct));
            if (!result || !result.url) {
              throw new Error(`Failed to obtain public URL for file: ${file.name}`);
            }
            uploadedInfoList.push({ name: file.name, url: result.url });
          } catch (storageErr: any) {
            console.error('Supabase Storage Upload Error:', storageErr);
            throw new Error(`❌ File upload failed. Please try again. (${storageErr?.message || 'Storage error'})`);
          }
        }
      }

      setUploadedFilesInfo(uploadedInfoList);

      const fileNamesStr = uploadedInfoList.map((f) => f.name).join(', ') || (selectedFiles.length > 0 ? selectedFiles[0].name : undefined);
      const fileUrlsStr = uploadedInfoList.map((f) => f.url).join(', ') || undefined;

      // Step 2: Save service request record to Supabase Database
      try {
        const dbResult = await saveServiceRequestToSupabase({
          fullName: formData.fullName.trim(),
          phone: formData.phone.trim(),
          email: formData.email.trim(),
          country: formData.country.trim(),
          service: formData.service,
          sourceLang: formData.sourceLang,
          targetLang: formData.targetLang,
          description: formData.description.trim(),
          fileName: fileNamesStr,
          fileUrl: fileUrlsStr,
          status: 'pending',
        });

        if (dbResult && dbResult.success === false) {
          throw new Error('Database insertion rejected.');
        }
      } catch (dbErr: any) {
        console.error('Supabase Database Save Error:', dbErr);
        throw new Error('❌ Storage upload succeeded, but saving file information to database failed. Please try again.');
      }

      // Save local storage backup
      const newRequest: ServiceRequest = {
        id: 'req-' + Date.now(),
        fullName: formData.fullName.trim(),
        phone: formData.phone.trim(),
        email: formData.email.trim(),
        country: formData.country.trim(),
        service: formData.service,
        sourceLang: formData.sourceLang,
        targetLang: formData.targetLang,
        description: formData.description.trim(),
        fileName: fileNamesStr,
        fileDataUrl: fileDataUrl || undefined,
        status: 'New',
        createdAt: new Date().toISOString(),
      };
      const existing = loadServiceRequests();
      saveServiceRequests([newRequest, ...existing]);

      // Step 3: Trigger success state ONLY after Storage upload & DB operation succeed!
      setSubmitted(true);
      setSuccessMsg('✅ File submitted successfully!');
    } catch (err: any) {
      console.error('Service Request Submission Error:', err);
      setErrorMsg(err?.message || '❌ File upload failed. Please try again.');
    } finally {
      // Always restore loading/button state safely in finally block
      setIsSubmitting(false);
      setIsUploading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/70 backdrop-blur-sm p-3 sm:p-4 flex min-h-full items-center justify-center">
      <div className="bg-white rounded-3xl shadow-2xl border border-slate-200 w-full max-w-2xl overflow-hidden animate-scaleIn my-auto py-2">
        {/* Modal Top Bar */}
        <div className="bg-[#0B1F3A] text-white p-6 flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-2">
            <FileText size={22} className="text-amber-400 shrink-0" />
            <div>
              <h3 className="text-xl font-serif font-bold text-white">
                {t.requestServiceTitle}
              </h3>
              <p className="text-xs text-slate-300 font-light">
                Huluagerie Law & Translation Center
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-slate-800 text-slate-300 hover:text-white transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-6 max-h-[80vh] overflow-y-auto">
          {!submitted ? (
            <form onSubmit={handleSubmit} className="space-y-5">
              {errorMsg && (
                <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-xs font-semibold text-red-700">
                  {errorMsg}
                </div>
              )}

              {/* Personal Info */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="block text-xs font-bold text-slate-700 uppercase">
                    {t.fullName} *
                  </label>
                  <div className="relative">
                    <User size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      required
                      placeholder="Full Name"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-300 text-xs sm:text-sm"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-bold text-slate-700 uppercase">
                    {t.phone} *
                  </label>
                  <div className="relative">
                    <Phone size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="tel"
                      required
                      placeholder="+251..."
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-300 text-xs sm:text-sm"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="block text-xs font-bold text-slate-700 uppercase">
                    {t.email} *
                  </label>
                  <div className="relative">
                    <Mail size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="email"
                      required
                      placeholder="email@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-300 text-xs sm:text-sm"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-bold text-slate-700 uppercase">
                    {t.country}
                  </label>
                  <div className="relative">
                    <Globe size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      placeholder="e.g. Ethiopia, USA, UAE"
                      value={formData.country}
                      onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                      className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-300 text-xs sm:text-sm"
                    />
                  </div>
                </div>
              </div>

              {/* Service & Languages Selection */}
              <div className="space-y-1">
                <label className="block text-xs font-bold text-slate-700 uppercase">
                  {t.serviceRequired} *
                </label>
                <select
                  value={formData.service}
                  onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs sm:text-sm bg-white"
                >
                  {servicesList.map((s, idx) => (
                    <option key={idx} value={s}>{s}</option>
                  ))}
                </select>
              </div>

              {/* Language Pairs */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-50 p-4 rounded-xl border border-slate-200">
                <div className="space-y-1">
                  <label className="block text-xs font-bold text-slate-700 uppercase">
                    {t.sourceLang}
                  </label>
                  <select
                    value={formData.sourceLang}
                    onChange={(e) => setFormData({ ...formData, sourceLang: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white"
                  >
                    {languagesList.map((l, idx) => (
                      <option key={idx} value={l}>{l}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-bold text-slate-700 uppercase">
                    {t.targetLang}
                  </label>
                  <select
                    value={formData.targetLang}
                    onChange={(e) => setFormData({ ...formData, targetLang: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white"
                  >
                    {languagesList.map((l, idx) => (
                      <option key={idx} value={l}>{l}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Upload Document Section */}
              <div className="space-y-2">
                <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-[11px] text-amber-800 flex items-start gap-2">
                  <ShieldAlert size={16} className="shrink-0 mt-0.5" />
                  <span>{t.uploadDocNote}</span>
                </div>

                <label className="block text-xs font-bold text-slate-700 uppercase">
                  {t.uploadFileLabel}
                </label>

                <div className="border-2 border-dashed border-slate-300 rounded-xl p-4 text-center hover:border-amber-500 transition-colors bg-slate-50 relative">
                  <input
                    type="file"
                    accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                    onChange={handleFileChange}
                    multiple
                    disabled={isSubmitting}
                    className="hidden"
                    id="doc-upload-input"
                  />
                  <label htmlFor="doc-upload-input" className="cursor-pointer flex flex-col items-center gap-2">
                    <Upload size={26} className="text-amber-600" />
                    
                    {selectedFiles.length > 0 ? (
                      <div className="w-full space-y-1.5 my-1 text-left">
                        {selectedFiles.map((f) => (
                          <div
                            key={f.name}
                            className="p-2.5 bg-amber-500/10 border border-amber-300 rounded-xl text-xs font-semibold text-[#0B1F3A] flex items-center justify-between gap-2"
                          >
                            <span className="truncate">Selected: <strong className="text-amber-900">{f.name}</strong></span>
                            <span className="text-[10px] text-slate-500 font-mono shrink-0">
                              {(f.size / (1024 * 1024)).toFixed(2)} MB
                            </span>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <span className="text-xs sm:text-sm font-semibold text-[#0B1F3A]">
                        Click or Drag File Here to Upload
                      </span>
                    )}

                    <span className="text-[10px] text-slate-500">
                      Supported formats: PDF, DOC, DOCX, JPG, PNG (Max 10MB per file)
                    </span>
                  </label>
                </div>

                {/* Progress bar during upload */}
                {isUploading && (
                  <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl space-y-1.5 animate-fadeIn">
                    <div className="flex justify-between items-center text-xs font-bold text-[#0B1F3A]">
                      <span className="flex items-center gap-1.5">
                        <span className="animate-spin text-amber-600">⏳</span>
                        <span>Uploading file(s) to Supabase Storage...</span>
                      </span>
                      <span className="font-mono text-amber-700">{uploadProgress}%</span>
                    </div>
                    <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                      <div
                        className="bg-amber-500 h-full transition-all duration-200"
                        style={{ width: `${uploadProgress}%` }}
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Description */}
              <div className="space-y-1">
                <label className="block text-xs font-bold text-slate-700 uppercase">
                  {t.briefDescription}
                </label>
                <textarea
                  rows={3}
                  placeholder="Provide additional details regarding your request..."
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full p-3 rounded-xl border border-slate-300 text-xs text-slate-900"
                />
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  disabled={isSubmitting}
                  className="px-5 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs disabled:opacity-50"
                >
                  {t.close}
                </button>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-[#0B1F3A] font-bold text-xs shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <span className="animate-spin">⏳</span>
                      <span>Uploading...</span>
                    </>
                  ) : (
                    'Submit Service Request'
                  )}
                </button>
              </div>
            </form>
          ) : (
            /* Confirmation State with Per-File Success Status */
            <div className="text-center py-6 sm:py-8 space-y-5 animate-fadeIn">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-inner">
                <CheckCircle size={36} />
              </div>

              <div className="space-y-2">
                <h4 className="text-2xl font-serif font-bold text-[#0B1F3A]">
                  Service Request Received!
                </h4>
                <p className="text-xs sm:text-sm text-slate-600 font-light max-w-md mx-auto leading-relaxed">
                  Thank you, <strong className="text-[#0B1F3A]">{formData.fullName}</strong>. Huluagerie Law & Translation Center has logged your request for <strong className="text-amber-700">{formData.service}</strong>.
                </p>
              </div>

              {/* Explicit File Submission Confirmation Display */}
              <div className="p-4 bg-emerald-50 border-2 border-emerald-300 rounded-2xl text-left space-y-2.5 max-w-md mx-auto shadow-sm">
                <div className="text-xs sm:text-sm font-extrabold text-emerald-900 flex items-center gap-2">
                  <span>✅ File submitted successfully!</span>
                </div>

                {uploadedFilesInfo.length > 0 ? (
                  <div className="space-y-1.5 border-t border-emerald-200 pt-2">
                    {uploadedFilesInfo.map((file) => (
                      <div key={file.name} className="text-xs font-semibold text-emerald-800 break-all flex items-center gap-1.5">
                        <span className="shrink-0">✅</span>
                        <span><strong className="underline">{file.name}</strong> submitted successfully.</span>
                      </div>
                    ))}
                  </div>
                ) : selectedFiles.length > 0 ? (
                  <div className="space-y-1.5 border-t border-emerald-200 pt-2">
                    {selectedFiles.map((file) => (
                      <div key={file.name} className="text-xs font-semibold text-emerald-800 break-all flex items-center gap-1.5">
                        <span className="shrink-0">✅</span>
                        <span><strong className="underline">{file.name}</strong> submitted successfully.</span>
                      </div>
                    ))}
                  </div>
                ) : null}
              </div>

              <button
                onClick={onClose}
                className="px-8 py-3 rounded-xl bg-[#0B1F3A] hover:bg-slate-800 text-amber-300 font-bold text-xs shadow-lg transition-all"
              >
                {t.close}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
