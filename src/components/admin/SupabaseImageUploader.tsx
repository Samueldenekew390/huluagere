import React, { useState } from 'react';
import { 
  uploadToSupabaseStorage, 
  deleteFromSupabaseStorage, 
  isSupabaseConfigured 
} from '../../services/supabase';
import { uploadImageFile } from '../../services/storage';
import { 
  Upload, 
  Trash2, 
  RefreshCw, 
  Image as ImageIcon, 
  AlertCircle, 
  CheckCircle2, 
  Copy, 
  ExternalLink 
} from 'lucide-react';

interface SupabaseImageUploaderProps {
  currentImageUrl?: string;
  onImageUploaded: (url: string) => void;
  onImageDeleted?: () => void;
  label?: string;
  aspectRatio?: 'landscape' | 'square' | 'auto';
  className?: string;
}

export const SupabaseImageUploader: React.FC<SupabaseImageUploaderProps> = ({
  currentImageUrl,
  onImageUploaded,
  onImageDeleted,
  label = 'Upload Image to Supabase Storage',
  aspectRatio = 'landscape',
  className = '',
}) => {
  const [isUploading, setIsUploading] = useState(false);
  const [selectedFileName, setSelectedFileName] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [uploadedFilenameNotice, setUploadedFilenameNotice] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isCopied, setIsCopied] = useState(false);

  const isConfigured = isSupabaseConfigured();

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      setErrorMsg('Please select a valid image file (PNG, JPG, WEBP, GIF, SVG).');
      return;
    }

    // Validate file size (10MB limit)
    if (file.size > 10 * 1024 * 1024) {
      setErrorMsg('File size exceeds 10MB limit.');
      return;
    }

    setSelectedFileName(file.name);
    setIsUploading(true);
    setProgress(0);
    setErrorMsg(null);
    setSuccessMsg(null);
    setUploadedFilenameNotice(null);

    try {
      let finalUrl = '';
      if (isConfigured) {
        const result = await uploadToSupabaseStorage(file, (pct) => setProgress(pct));
        if (!result || !result.url) {
          throw new Error('Supabase Storage did not return a valid file URL.');
        }
        finalUrl = result.url;
      } else {
        // Fallback upload method
        finalUrl = await uploadImageFile(file, (pct) => setProgress(pct));
      }

      onImageUploaded(finalUrl);
      setSuccessMsg('✅ File submitted successfully!');
      setUploadedFilenameNotice(`✅ ${file.name} submitted successfully.`);
      setTimeout(() => {
        setSuccessMsg(null);
        setUploadedFilenameNotice(null);
      }, 7000);
    } catch (err: any) {
      console.error('Upload failed:', err);
      setErrorMsg('❌ File upload failed. Please try again.');
    } finally {
      setIsUploading(false);
    }
  };

  const handleDelete = async () => {
    if (!currentImageUrl) return;

    if (!window.confirm('Are you sure you want to delete this image?')) return;

    setIsDeleting(true);
    setErrorMsg(null);

    try {
      if (isConfigured && currentImageUrl.includes('storage/v1/object/public/website-images')) {
        await deleteFromSupabaseStorage(currentImageUrl);
      }
      if (onImageDeleted) {
        onImageDeleted();
      } else {
        onImageUploaded('');
      }
      setSuccessMsg('Image deleted.');
      setTimeout(() => setSuccessMsg(null), 3000);
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to delete image.');
    } finally {
      setIsDeleting(false);
    }
  };

  const handleCopyUrl = () => {
    if (!currentImageUrl) return;
    navigator.clipboard.writeText(currentImageUrl);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const heightClass = aspectRatio === 'square' ? 'h-36 sm:h-44' : aspectRatio === 'landscape' ? 'h-32 sm:h-40' : 'min-h-32';

  return (
    <div className={`space-y-3 ${className}`}>
      <div className="flex items-center justify-between">
        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
          {label}
        </label>
        
        <span
          className={`text-[10px] px-2 py-0.5 rounded-full font-mono font-bold ${
            isConfigured
              ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
              : 'bg-amber-100 text-amber-800 border border-amber-300'
          }`}
          title={
            isConfigured
              ? 'Connected to Supabase Storage (website-images bucket)'
              : 'Supabase credentials missing. Set VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY'
          }
        >
          {isConfigured ? 'Supabase Storage Active' : 'Fallback Storage Mode'}
        </span>
      </div>

      {/* Image Preview & Upload Container */}
      <div className="bg-slate-50 border-2 border-dashed border-slate-300 rounded-2xl p-4 transition-all hover:border-amber-500/60">
        {currentImageUrl ? (
          <div className="space-y-3">
            <div className={`relative ${heightClass} w-full rounded-xl overflow-hidden bg-slate-900 border border-slate-200 group shadow-inner`}>
              <img
                src={currentImageUrl}
                alt="Uploaded preview"
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=800&q=80';
                }}
              />
              
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-between p-3">
                <a
                  href={currentImageUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-1.5 rounded-lg bg-white/20 hover:bg-white/40 text-white text-xs backdrop-blur-sm flex items-center gap-1 font-medium"
                >
                  <ExternalLink size={13} />
                  <span>View Original</span>
                </a>

                <button
                  onClick={handleCopyUrl}
                  type="button"
                  className="p-1.5 rounded-lg bg-white/20 hover:bg-white/40 text-white text-xs backdrop-blur-sm flex items-center gap-1 font-medium"
                >
                  <Copy size={13} />
                  <span>{isCopied ? 'Copied!' : 'Copy URL'}</span>
                </button>
              </div>
            </div>

            {/* Action Bar for Existing Image */}
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <label className="cursor-pointer px-3 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-[#0B1F3A] font-bold text-xs flex items-center gap-1.5 shadow transition-all">
                <RefreshCw size={14} className={isUploading ? 'animate-spin' : ''} />
                <span>{isUploading ? '⏳ Uploading...' : 'Replace Image'}</span>
                <input
                  type="file"
                  accept="image/*"
                  disabled={isUploading}
                  onChange={handleFileSelect}
                  className="hidden"
                />
              </label>

              <button
                type="button"
                onClick={handleDelete}
                disabled={isDeleting || isUploading}
                className="px-3 py-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 font-bold text-xs flex items-center gap-1.5 transition-all"
              >
                <Trash2 size={14} />
                <span>{isDeleting ? 'Deleting...' : 'Delete Image'}</span>
              </button>
            </div>
          </div>
        ) : (
          /* Empty State / Upload Drop Zone */
          <label className="cursor-pointer flex flex-col items-center justify-center p-6 text-center space-y-2 rounded-xl hover:bg-slate-100/80 transition-colors">
            <div className="w-12 h-12 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center shadow-inner mb-1">
              <Upload size={22} />
            </div>

            <div className="text-xs font-bold text-[#0B1F3A]">
              {selectedFileName ? (
                <span className="p-2 bg-amber-100/80 border border-amber-300 rounded-lg text-amber-900 inline-block">
                  Selected: <strong>{selectedFileName}</strong>
                </span>
              ) : (
                'Click or drag image to upload'
              )}
            </div>
            
            <p className="text-[11px] text-slate-500 max-w-xs leading-normal">
              Supported formats: JPG, PNG, WEBP, SVG (Max 10MB). Uploads directly to Supabase Storage <code className="bg-slate-200 px-1 py-0.5 rounded text-[10px]">website-images</code> bucket.
            </p>

            <input
              type="file"
              accept="image/*"
              disabled={isUploading}
              onChange={handleFileSelect}
              className="hidden"
            />
          </label>
        )}

        {/* Upload Progress Bar */}
        {isUploading && (
          <div className="mt-3 space-y-1.5 animate-fadeIn">
            <div className="flex justify-between items-center text-[11px] font-bold text-[#0B1F3A]">
              <span className="flex items-center gap-1">
                <span className="animate-spin text-amber-600">⏳</span>
                <span>Uploading...</span>
              </span>
              <span className="font-mono">{progress}%</span>
            </div>
            <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
              <div
                className="bg-amber-500 h-full transition-all duration-200 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        )}
      </div>

      {/* Error Message Display */}
      {errorMsg && (
        <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-xs text-red-700 flex items-start gap-2 animate-fadeIn">
          <AlertCircle size={16} className="shrink-0 mt-0.5" />
          <div className="flex-1">
            <strong className="block font-bold">Upload Failed</strong>
            <span>{errorMsg}</span>
          </div>
          <button
            onClick={() => setErrorMsg(null)}
            className="text-red-500 hover:text-red-700 text-xs font-bold"
          >
            ×
          </button>
        </div>
      )}

      {/* Success Message Display */}
      {successMsg && (
        <div className="p-3 bg-emerald-50 border border-emerald-300 rounded-xl text-xs text-emerald-800 space-y-1 animate-fadeIn shadow-sm">
          <div className="flex items-center gap-2 font-bold text-emerald-900">
            <CheckCircle2 size={16} className="shrink-0 text-emerald-600" />
            <span>{successMsg}</span>
          </div>
          {uploadedFilenameNotice && (
            <div className="text-[11px] font-semibold text-emerald-700 pl-6 break-all">
              {uploadedFilenameNotice}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
