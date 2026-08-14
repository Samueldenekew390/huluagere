import React, { useState, useEffect } from 'react';
import { 
  listSupabaseStorageImages, 
  deleteFromSupabaseStorage, 
  uploadToSupabaseStorage, 
  isSupabaseConfigured, 
  StorageFileItem, 
  SUPABASE_URL,
  STORAGE_BUCKET 
} from '../../services/supabase';
import { 
  Images, 
  Upload, 
  Trash2, 
  Copy, 
  ExternalLink, 
  RefreshCw, 
  Search, 
  AlertCircle, 
  CheckCircle2, 
  Database,
  FileCheck
} from 'lucide-react';

export const SupabaseStorageGallery: React.FC = () => {
  const [images, setImages] = useState<StorageFileItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [search, setSearch] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [copiedPath, setCopiedPath] = useState<string | null>(null);

  const isConfigured = isSupabaseConfigured();

  const loadGallery = async () => {
    if (!isConfigured) return;
    setIsLoading(true);
    setErrorMsg(null);
    try {
      const items = await listSupabaseStorageImages('uploads');
      setImages(items);
    } catch (err: any) {
      setErrorMsg('Failed to load image files from Supabase Storage.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadGallery();
  }, []);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setIsUploading(true);
    setProgress(0);
    setErrorMsg(null);
    setSuccessMsg(null);

    try {
      const uploadedNames: string[] = [];
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        const result = await uploadToSupabaseStorage(file, (pct) => setProgress(pct));
        if (!result || !result.url) {
          throw new Error(`Failed to obtain URL for file ${file.name}`);
        }
        uploadedNames.push(file.name);
      }
      setSuccessMsg(
        `✅ File submitted successfully!\n` +
          uploadedNames.map((n) => `✅ ${n} submitted successfully.`).join('\n')
      );
      await loadGallery();
    } catch (err: any) {
      console.error('Storage gallery upload error:', err);
      setErrorMsg('❌ File upload failed. Please try again.');
    } finally {
      setIsUploading(false);
    }
  };

  const handleDeleteImage = async (item: StorageFileItem) => {
    if (!window.confirm(`Are you sure you want to delete "${item.name}" from Supabase Storage?`)) {
      return;
    }

    try {
      const success = await deleteFromSupabaseStorage(item.path);
      if (success) {
        setSuccessMsg(`Deleted "${item.name}" successfully.`);
        setImages((prev) => prev.filter((img) => img.path !== item.path));
        setTimeout(() => setSuccessMsg(null), 3000);
      } else {
        setErrorMsg('Could not delete file from Supabase storage.');
      }
    } catch (err: any) {
      setErrorMsg(err.message || 'Error deleting file.');
    }
  };

  const handleCopy = (url: string, path: string) => {
    navigator.clipboard.writeText(url);
    setCopiedPath(path);
    setTimeout(() => setCopiedPath(null), 2000);
  };

  const filteredImages = images.filter((img) =>
    img.name.toLowerCase().includes(search.toLowerCase()) || img.path.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header Banner */}
      <div className="bg-[#0B1F3A] text-white rounded-3xl p-6 sm:p-8 border border-amber-500/30 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-bold uppercase tracking-wider">
            <Database size={15} />
            <span>Supabase Storage Manager</span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-serif font-extrabold text-white">
            Bucket: <code className="text-amber-300">{STORAGE_BUCKET}</code>
          </h2>

          <p className="text-xs sm:text-sm text-slate-300 font-light max-w-2xl leading-relaxed">
            Upload, preview, replace, and manage all public website images and media assets stored securely in your Supabase Cloud Storage bucket.
          </p>
        </div>

        <div className="shrink-0 flex flex-col items-start md:items-end gap-2">
          <div className="text-xs font-mono text-slate-300">
            <strong>Endpoint:</strong> {SUPABASE_URL || 'Not Configured'}
          </div>

          <label className="cursor-pointer px-5 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-[#0B1F3A] font-bold text-xs flex items-center gap-2 shadow-xl transition-all">
            <Upload size={16} />
            <span>Upload New Asset to Supabase</span>
            <input
              type="file"
              accept="image/*"
              multiple
              disabled={isUploading}
              onChange={handleFileUpload}
              className="hidden"
            />
          </label>
        </div>
      </div>

      {/* Progress Bar */}
      {isUploading && (
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-2">
          <div className="flex justify-between items-center text-xs font-bold text-[#0B1F3A]">
            <span>Uploading to Supabase Storage ("website-images" bucket)...</span>
            <span className="font-mono text-amber-600">{progress}%</span>
          </div>
          <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden p-0.5 border border-slate-200">
            <div
              className="bg-amber-500 h-full rounded-full transition-all duration-200"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      )}

      {/* Status Messages */}
      {errorMsg && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-2xl text-xs text-red-700 flex items-center justify-between gap-3 animate-fadeIn">
          <div className="flex items-center gap-2">
            <AlertCircle size={18} className="text-red-500 shrink-0" />
            <span>{errorMsg}</span>
          </div>
          <button onClick={() => setErrorMsg(null)} className="font-bold text-red-700 text-sm">
            ×
          </button>
        </div>
      )}

      {successMsg && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl text-xs text-emerald-800 flex items-start gap-2.5 animate-fadeIn">
          <CheckCircle2 size={18} className="text-emerald-600 shrink-0 mt-0.5" />
          <div className="whitespace-pre-line font-medium leading-relaxed">{successMsg}</div>
        </div>
      )}

      {!isConfigured && (
        <div className="p-6 bg-amber-50 border-2 border-amber-300 rounded-3xl text-amber-950 space-y-2">
          <div className="flex items-center gap-2 font-bold text-sm text-amber-900">
            <AlertCircle size={20} className="text-amber-600" />
            <span>Supabase Environment Variables Required</span>
          </div>
          <p className="text-xs leading-relaxed font-medium">
            Please set <code className="bg-amber-200/80 px-1.5 py-0.5 rounded text-amber-900 font-mono">VITE_SUPABASE_URL</code> and{' '}
            <code className="bg-amber-200/80 px-1.5 py-0.5 rounded text-amber-900 font-mono">VITE_SUPABASE_PUBLISHABLE_KEY</code> in AI Studio Settings / Secrets.
          </p>
        </div>
      )}

      {/* Gallery Controls & Search */}
      <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="relative w-full sm:w-72">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search uploaded images..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-300 text-xs bg-slate-50 focus:outline-none focus:ring-2 focus:ring-amber-500"
          />
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
          <span className="text-xs text-slate-500 font-mono font-bold">
            Total Assets: {filteredImages.length}
          </span>

          <button
            onClick={loadGallery}
            disabled={isLoading}
            className="p-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold flex items-center gap-1.5"
            title="Refresh gallery list"
          >
            <RefreshCw size={14} className={isLoading ? 'animate-spin' : ''} />
            <span>Refresh</span>
          </button>
        </div>
      </div>

      {/* Image Grid */}
      {isLoading ? (
        <div className="p-12 text-center text-xs text-slate-500 font-medium">
          Loading Supabase Storage files...
        </div>
      ) : filteredImages.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 border border-slate-200 text-center space-y-3 shadow-sm">
          <div className="w-16 h-16 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
            <Images size={32} />
          </div>
          <h3 className="text-base font-serif font-bold text-[#0B1F3A]">
            No storage images found in <span className="font-mono text-amber-600">website-images</span> bucket
          </h3>
          <p className="text-xs text-slate-500 max-w-md mx-auto">
            Click "Upload New Asset" above to add hero slide banners, team photos, or legal document templates directly to Supabase Cloud Storage.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredImages.map((img) => (
            <div
              key={img.path}
              className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col justify-between group hover:shadow-md transition-shadow"
            >
              <div className="h-44 bg-slate-900 relative overflow-hidden">
                <img
                  src={img.publicUrl}
                  alt={img.name}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=600&q=80';
                  }}
                />
                <div className="absolute top-2 right-2 px-2 py-0.5 rounded-full bg-black/60 backdrop-blur-sm text-white font-mono text-[9px]">
                  {img.metadata?.mimetype || 'image'}
                </div>
              </div>

              <div className="p-4 space-y-3">
                <div>
                  <h4 className="font-mono text-xs font-bold text-[#0B1F3A] truncate" title={img.name}>
                    {img.name}
                  </h4>
                  <p className="text-[10px] text-slate-400 font-mono truncate" title={img.path}>
                    {img.path}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-100">
                  <button
                    onClick={() => handleCopy(img.publicUrl, img.path)}
                    className="flex-1 py-1.5 px-2 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-900 font-bold text-[11px] flex items-center justify-center gap-1 transition-colors"
                  >
                    {copiedPath === img.path ? (
                      <>
                        <FileCheck size={13} className="text-emerald-600" />
                        <span>Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy size={13} />
                        <span>Copy Public URL</span>
                      </>
                    )}
                  </button>

                  <a
                    href={img.publicUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700"
                    title="Open in new tab"
                  >
                    <ExternalLink size={14} />
                  </a>

                  <button
                    onClick={() => handleDeleteImage(img)}
                    className="p-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-600"
                    title="Delete from Supabase Storage"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
