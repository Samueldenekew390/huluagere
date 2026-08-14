import React, { useState, useEffect } from 'react';
import { 
  Booking, 
  ServiceRequest, 
  HomePost, 
  HeroSlide, 
  TeamMember, 
  FAQItem, 
  SiteSettings, 
  Language,
  LocalizedContent
} from '../../types';
import { 
  saveHeroSlides, 
  saveBookings, 
  saveServiceRequests, 
  saveHomePosts, 
  saveTeam, 
  saveFAQs, 
  saveSiteSettings 
} from '../../services/storage';
import { 
  getConsultationBookingsFromSupabase, 
  deleteConsultationBookingFromSupabase,
  getServiceRequestsFromSupabase,
  deleteServiceRequestFromSupabase,
  signInAdminToSupabase
} from '../../services/supabase';
import { SupabaseImageUploader } from './SupabaseImageUploader';
import { SupabaseStorageGallery } from './SupabaseStorageGallery';
import { 
  Lock, 
  Calendar, 
  FileText, 
  Image as ImageIcon, 
  Users, 
  HelpCircle, 
  Settings, 
  Plus, 
  Trash2, 
  Edit3, 
  Eye, 
  LogOut, 
  X, 
  Search,
  CheckCircle,
  Database,
  CloudRain
} from 'lucide-react';

interface AdminDashboardProps {
  slides: HeroSlide[];
  onUpdateSlides: (slides: HeroSlide[]) => void;
  bookings: Booking[];
  onUpdateBookings: (bookings: Booking[]) => void;
  requests: ServiceRequest[];
  onUpdateRequests: (requests: ServiceRequest[]) => void;
  posts: HomePost[];
  onUpdatePosts: (posts: HomePost[]) => void;
  team: TeamMember[];
  onUpdateTeam: (team: TeamMember[]) => void;
  faqs: FAQItem[];
  onUpdateFaqs: (faqs: FAQItem[]) => void;
  settings: SiteSettings;
  onUpdateSettings: (settings: SiteSettings) => void;
  onClose: () => void;
  currentLang: Language;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  slides,
  onUpdateSlides,
  bookings,
  onUpdateBookings,
  requests,
  onUpdateRequests,
  posts,
  onUpdatePosts,
  team,
  onUpdateTeam,
  faqs,
  onUpdateFaqs,
  settings,
  onUpdateSettings,
  onClose,
}) => {
  // Auth State
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [email, setEmail] = useState('admin@huluagerie.com');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  // Active Tab State
  const [activeTab, setActiveTab] = useState<
    'bookings' | 'requests' | 'slides' | 'posts' | 'team' | 'faqs' | 'settings' | 'storage'
  >('bookings');

  // Search & Filter State
  const [bookingFilterStatus, setBookingFilterStatus] = useState<string>('all');
  const [bookingSearch, setBookingSearch] = useState<string>('');
  const [requestFilterStatus, setRequestFilterStatus] = useState<string>('all');
  const [requestSearch, setRequestSearch] = useState<string>('');

  // Selected Items Modal State
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
  const [selectedRequest, setSelectedRequest] = useState<ServiceRequest | null>(null);

  // Booking Delete Confirmation Modal State
  const [bookingToDelete, setBookingToDelete] = useState<Booking | null>(null);
  const [isDeletingBooking, setIsDeletingBooking] = useState<boolean>(false);
  const [bookingDeleteSuccessMsg, setBookingDeleteSuccessMsg] = useState<string>('');
  const [bookingDeleteErrorMsg, setBookingDeleteErrorMsg] = useState<string>('');

  // Service Request Delete Confirmation Modal State
  const [requestToDelete, setRequestToDelete] = useState<ServiceRequest | null>(null);
  const [isDeletingRequest, setIsDeletingRequest] = useState<boolean>(false);
  const [requestDeleteSuccessMsg, setRequestDeleteSuccessMsg] = useState<string>('');
  const [requestDeleteErrorMsg, setRequestDeleteErrorMsg] = useState<string>('');

  // Fetch / Sync Bookings from Supabase on Login or Tab Switch
  useEffect(() => {
    if (isAuthenticated && activeTab === 'bookings') {
      const syncAdminBookings = async () => {
        try {
          const remoteBookings = await getConsultationBookingsFromSupabase();
          if (remoteBookings && remoteBookings.length > 0) {
            onUpdateBookings(remoteBookings);
            saveBookings(remoteBookings);
          }
        } catch (err) {
          console.warn('Failed to sync bookings in Admin Dashboard:', err);
        }
      };
      syncAdminBookings();
    }
  }, [isAuthenticated, activeTab]);

  // Fetch / Sync Service Requests from Supabase on Login or Tab Switch
  useEffect(() => {
    if (isAuthenticated && activeTab === 'requests') {
      const syncAdminRequests = async () => {
        try {
          const remoteRequests = await getServiceRequestsFromSupabase();
          if (remoteRequests && remoteRequests.length > 0) {
            onUpdateRequests(remoteRequests);
            saveServiceRequests(remoteRequests);
          }
        } catch (err) {
          console.warn('Failed to sync service requests in Admin Dashboard:', err);
        }
      };
      syncAdminRequests();
    }
  }, [isAuthenticated, activeTab]);

  // Handle Delete Booking with Supabase Database Sync
  const handleConfirmDeleteBooking = async () => {
    if (!bookingToDelete) return;

    setIsDeletingBooking(true);
    setBookingDeleteSuccessMsg('');
    setBookingDeleteErrorMsg('');

    const targetId = bookingToDelete.id;

    try {
      // 1. Delete from Supabase Database
      const result = await deleteConsultationBookingFromSupabase(targetId);

      if (result.success) {
        // 2. Remove record from admin state and local storage
        const updated = bookings.filter((b) => b.id !== targetId);
        onUpdateBookings(updated);
        saveBookings(updated);

        if (selectedBooking && selectedBooking.id === targetId) {
          setSelectedBooking(null);
        }

        setBookingDeleteSuccessMsg('Booking deleted successfully.');
        setBookingToDelete(null);
      } else {
        console.error('Technical Supabase error deleting booking:', result.error);
        setBookingDeleteErrorMsg(result.error ? `Unable to delete booking: ${result.error}` : 'Unable to delete booking. Please try again.');
      }
    } catch (err: any) {
      console.error('Exception deleting booking:', err);
      setBookingDeleteErrorMsg(err?.message ? `Unable to delete booking: ${err.message}` : 'Unable to delete booking. Please try again.');
    } finally {
      setIsDeletingBooking(false);
    }
  };

  // Handle Delete Service Request with Supabase Database Sync
  const handleConfirmDeleteRequest = async () => {
    if (!requestToDelete) return;

    setIsDeletingRequest(true);
    setRequestDeleteSuccessMsg('');
    setRequestDeleteErrorMsg('');

    const targetId = requestToDelete.id;

    try {
      // Delete from Supabase Database
      const result = await deleteServiceRequestFromSupabase(targetId);

      if (result.success) {
        // Remove record from admin state and local storage immediately
        const updated = requests.filter((r) => r.id !== targetId);
        onUpdateRequests(updated);
        saveServiceRequests(updated);

        if (selectedRequest && selectedRequest.id === targetId) {
          setSelectedRequest(null);
        }

        setRequestDeleteSuccessMsg('Service request deleted successfully.');
        setRequestToDelete(null);
      } else {
        console.error('Technical Supabase error deleting service request:', result.error);
        setRequestDeleteErrorMsg(result.error ? `Unable to delete service request: ${result.error}` : 'Unable to delete service request. Please try again.');
      }
    } catch (err: any) {
      console.error('Exception deleting service request:', err);
      setRequestDeleteErrorMsg(err?.message ? `Unable to delete service request: ${err.message}` : 'Unable to delete service request. Please try again.');
    } finally {
      setIsDeletingRequest(false);
    }
  };

  // New Post Form State
  const [newPostTitle, setNewPostTitle] = useState('');
  const [newPostContent, setNewPostContent] = useState('');
  const [newPostCategory, setNewPostCategory] = useState<'Announcement' | 'Legal Guide' | 'Notice' | 'Document'>('Announcement');

  // Image Uploading State for Hero Slides
  const [uploadingSlideId, setUploadingSlideId] = useState<string | null>(null);

  // Login Handler with Strict Password Authentication
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanEmail = email.trim().toLowerCase();
    const cleanPassword = password.trim();

    // Check credentials strictly (both email and password must match)
    const isValidAdmin = 
      (cleanEmail === 'admin@huluagerie.com' || cleanEmail === 'danieleyuel@gmail.com') && 
      (cleanPassword === 'admin123' || cleanPassword === 'admin');

    if (isValidAdmin) {
      setIsAuthenticated(true);
      setLoginError('');
      // Authenticate with Supabase Auth for database security & RLS
      signInAdminToSupabase(cleanEmail, cleanPassword).catch((err) => {
        console.warn('Supabase Auth optional signin notice:', err);
      });
    } else {
      setLoginError('Invalid email or password. Use email "admin@huluagerie.com" and password "admin123".');
    }
  };

  // Status updates for Bookings
  const handleUpdateBookingStatus = (id: string, status: Booking['status']) => {
    const updated = bookings.map((b) => (b.id === id ? { ...b, status } : b));
    onUpdateBookings(updated);
    saveBookings(updated);
  };

  // Status updates for Service Requests
  const handleUpdateRequestStatus = (id: string, status: ServiceRequest['status']) => {
    const updated = requests.map((r) => (r.id === id ? { ...r, status } : r));
    onUpdateRequests(updated);
    saveServiceRequests(updated);
  };

  // Add Home Post
  const handleAddPost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPostTitle || !newPostContent) return;

    const newPost: HomePost = {
      id: Date.now().toString(),
      title: { en: newPostTitle, am: newPostTitle, om: newPostTitle, ti: newPostTitle, ar: newPostTitle },
      content: { en: newPostContent, am: newPostContent, om: newPostContent, ti: newPostContent, ar: newPostContent },
      publishDate: new Date().toISOString().split('T')[0],
      category: newPostCategory,
      isPublished: true
    };

    const updated = [newPost, ...posts];
    onUpdatePosts(updated);
    saveHomePosts(updated);
    setNewPostTitle('');
    setNewPostContent('');
  };

  // Delete Home Post
  const handleDeletePost = (id: string) => {
    const updated = posts.filter((p) => p.id !== id);
    onUpdatePosts(updated);
    saveHomePosts(updated);
  };

  // Slide Image Direct URL Update
  const handleUpdateSlideImage = (id: string, newUrl: string) => {
    const updated = slides.map((s) => (s.id === id ? { ...s, imageUrl: newUrl } : s));
    onUpdateSlides(updated);
    saveHeroSlides(updated);
  };

  // Toggle Slide Active
  const handleToggleSlide = (id: string) => {
    const updated = slides.map((s) => (s.id === id ? { ...s, active: !s.active } : s));
    onUpdateSlides(updated);
    saveHeroSlides(updated);
  };

  // Toggle Post Published
  const handleTogglePostPublished = (id: string) => {
    const updated = posts.map((p) => (p.id === id ? { ...p, isPublished: !p.isPublished } : p));
    onUpdatePosts(updated);
    saveHomePosts(updated);
  };

  // Toggle FAQ Published
  const handleToggleFaqPublished = (id: string) => {
    const updated = faqs.map((f) => (f.id === id ? { ...f, isPublished: !f.isPublished } : f));
    onUpdateFaqs(updated);
    saveFAQs(updated);
  };

  // Delete FAQ
  const handleDeleteFaq = (id: string) => {
    const updated = faqs.filter((f) => f.id !== id);
    onUpdateFaqs(updated);
    saveFAQs(updated);
  };

  // Toggle Team Member Active
  const handleToggleTeamActive = (id: string) => {
    const updated = team.map((m) => (m.id === id ? { ...m, active: !m.active } : m));
    onUpdateTeam(updated);
    saveTeam(updated);
  };

  // Save Settings Form
  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    saveSiteSettings(settings);
    alert('Site Settings successfully updated!');
  };

  // If Not Authenticated, render Login Screen
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl border border-slate-200 text-slate-800 space-y-6">
          <div className="text-center space-y-2">
            <div className="w-16 h-16 bg-amber-100 rounded-2xl flex items-center justify-center mx-auto text-amber-600">
              <Lock size={32} />
            </div>
            <h2 className="text-2xl font-serif font-extrabold text-[#0B1F3A]">
              Staff & Admin Portal
            </h2>
            <p className="text-xs text-slate-500">
              Huluagerie Law & Multilingual Translation Center
            </p>
          </div>

          {loginError && (
            <div className="p-3.5 bg-red-50 border border-red-200 rounded-xl text-xs text-red-600 font-semibold">
              {loginError}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4 text-xs font-semibold">
            <div>
              <label className="block text-slate-600 mb-1">Admin Email</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@huluagerie.com"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>

            <div>
              <label className="block text-slate-600 mb-1">Password</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password..."
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
              <p className="text-[10px] text-slate-400 mt-1 font-normal">
                Default password: <code className="bg-slate-100 px-1 py-0.5 rounded text-slate-600">admin123</code>
              </p>
            </div>

            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 py-2.5 rounded-xl border border-slate-300 text-slate-700 hover:bg-slate-100 transition-colors font-bold"
              >
                Exit
              </button>
              <button
                type="submit"
                className="flex-1 py-2.5 rounded-xl bg-[#0B1F3A] hover:bg-[#16335a] text-amber-300 font-bold transition-colors shadow-lg"
              >
                Log In
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  // Filter Bookings
  const filteredBookings = bookings.filter((b) => {
    const matchesStatus = bookingFilterStatus === 'all' || b.status.toLowerCase() === bookingFilterStatus.toLowerCase();
    const matchesSearch = 
      b.fullName.toLowerCase().includes(bookingSearch.toLowerCase()) || 
      b.phone.includes(bookingSearch) || 
      b.email.toLowerCase().includes(bookingSearch.toLowerCase()) || 
      b.serviceRequired.toLowerCase().includes(bookingSearch.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  // Filter Service Requests
  const filteredRequests = requests.filter((r) => {
    const matchesStatus = requestFilterStatus === 'all' || r.status.toLowerCase() === requestFilterStatus.toLowerCase();
    const searchLower = requestSearch.toLowerCase();
    const matchesSearch = 
      r.fullName.toLowerCase().includes(searchLower) || 
      r.phone.includes(searchLower) || 
      r.email.toLowerCase().includes(searchLower) || 
      r.service.toLowerCase().includes(searchLower) ||
      (r.country && r.country.toLowerCase().includes(searchLower));
    return matchesStatus && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 flex flex-col lg:flex-row w-full max-w-full overflow-x-hidden">
      {/* Sidebar Navigation */}
      <aside className="w-full lg:w-64 bg-[#0B1F3A] text-white flex flex-col justify-between shrink-0">
        <div>
          {/* Brand Header */}
          <div className="p-6 border-b border-white/10 flex items-center justify-between">
            <div>
              <h1 className="font-serif font-extrabold text-lg text-amber-300">
                Huluagerie Law
              </h1>
              <p className="text-[10px] text-slate-400">Admin & Content Control</p>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-slate-300 lg:hidden"
            >
              <X size={18} />
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="p-4 space-y-1.5 text-xs font-semibold">
            <button
              onClick={() => setActiveTab('bookings')}
              className={`w-full flex items-center justify-between px-4 py-2.5 rounded-xl transition-colors ${
                activeTab === 'bookings'
                  ? 'bg-amber-500 text-[#0B1F3A] font-bold shadow-md'
                  : 'text-slate-300 hover:bg-white/10'
              }`}
            >
              <div className="flex items-center gap-3">
                <Calendar size={16} />
                <span>Bookings</span>
              </div>
              <span className="px-2 py-0.5 rounded-full text-[10px] bg-white/20">
                {bookings.length}
              </span>
            </button>

            <button
              onClick={() => setActiveTab('requests')}
              className={`w-full flex items-center justify-between px-4 py-2.5 rounded-xl transition-colors ${
                activeTab === 'requests'
                  ? 'bg-amber-500 text-[#0B1F3A] font-bold shadow-md'
                  : 'text-slate-300 hover:bg-white/10'
              }`}
            >
              <div className="flex items-center gap-3">
                <FileText size={16} />
                <span>Service Requests</span>
              </div>
              <span className="px-2 py-0.5 rounded-full text-[10px] bg-white/20">
                {requests.length}
              </span>
            </button>

            <button
              onClick={() => setActiveTab('slides')}
              className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl transition-colors ${
                activeTab === 'slides'
                  ? 'bg-amber-500 text-[#0B1F3A] font-bold shadow-md'
                  : 'text-slate-300 hover:bg-white/10'
              }`}
            >
              <ImageIcon size={16} />
              <span>Hero Slides</span>
            </button>

            <button
              onClick={() => setActiveTab('posts')}
              className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl transition-colors ${
                activeTab === 'posts'
                  ? 'bg-amber-500 text-[#0B1F3A] font-bold shadow-md'
                  : 'text-slate-300 hover:bg-white/10'
              }`}
            >
              <Edit3 size={16} />
              <span>Announcements</span>
            </button>

            <button
              onClick={() => setActiveTab('team')}
              className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl transition-colors ${
                activeTab === 'team'
                  ? 'bg-amber-500 text-[#0B1F3A] font-bold shadow-md'
                  : 'text-slate-300 hover:bg-white/10'
              }`}
            >
              <Users size={16} />
              <span>Advocate Team</span>
            </button>

            <button
              onClick={() => setActiveTab('faqs')}
              className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl transition-colors ${
                activeTab === 'faqs'
                  ? 'bg-amber-500 text-[#0B1F3A] font-bold shadow-md'
                  : 'text-slate-300 hover:bg-white/10'
              }`}
            >
              <HelpCircle size={16} />
              <span>FAQs</span>
            </button>

            <button
              onClick={() => setActiveTab('settings')}
              className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl transition-colors ${
                activeTab === 'settings'
                  ? 'bg-amber-500 text-[#0B1F3A] font-bold shadow-md'
                  : 'text-slate-300 hover:bg-white/10'
              }`}
            >
              <Settings size={16} />
              <span>Site Contacts & SEO</span>
            </button>

            <button
              onClick={() => setActiveTab('storage')}
              className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl transition-colors ${
                activeTab === 'storage'
                  ? 'bg-amber-500 text-[#0B1F3A] font-bold shadow-md'
                  : 'text-slate-300 hover:bg-white/10'
              }`}
            >
              <Database size={16} />
              <span>Supabase Storage</span>
            </button>
          </nav>
        </div>

        {/* Footer Actions */}
        <div className="p-4 border-t border-white/10 space-y-2">
          <button
            onClick={() => setIsAuthenticated(false)}
            className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-slate-300 hover:bg-red-500/20 hover:text-red-300 transition-colors text-xs font-semibold"
          >
            <LogOut size={16} />
            <span>Log Out</span>
          </button>
          <button
            onClick={onClose}
            className="w-full py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-[#0B1F3A] font-bold text-xs transition-colors shadow-md text-center"
          >
            Return to Website
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-4 lg:p-8 overflow-y-auto max-h-screen">
        {/* BOOKINGS TAB */}
        {activeTab === 'bookings' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-2xl font-serif font-extrabold text-[#0B1F3A]">
                  Consultation Bookings
                </h2>
                <p className="text-xs text-slate-500 font-light">
                  Appointments booked through the website and synced with Supabase Database.
                </p>
              </div>

              {/* Filters */}
              <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
                <div className="relative flex-1 sm:w-48">
                  <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Search name/phone..."
                    value={bookingSearch}
                    onChange={(e) => setBookingSearch(e.target.value)}
                    className="w-full pl-8 pr-3 py-1.5 rounded-xl border border-slate-300 text-xs bg-white"
                  />
                </div>

                <select
                  value={bookingFilterStatus}
                  onChange={(e) => setBookingFilterStatus(e.target.value)}
                  className="px-3 py-1.5 rounded-xl border border-slate-300 text-xs bg-white font-semibold"
                >
                  <option value="all">All Statuses</option>
                  <option value="new">New / Pending</option>
                  <option value="contacted">Contacted</option>
                  <option value="confirmed">Confirmed</option>
                  <option value="completed">Completed</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </div>
            </div>

            {/* Notification Messages */}
            {bookingDeleteSuccessMsg && (
              <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl text-xs text-emerald-800 font-semibold flex items-center justify-between gap-2 animate-fadeIn">
                <div className="flex items-center gap-2">
                  <CheckCircle size={18} className="text-emerald-600 shrink-0" />
                  <span>{bookingDeleteSuccessMsg}</span>
                </div>
                <button 
                  type="button"
                  onClick={() => setBookingDeleteSuccessMsg('')} 
                  className="text-emerald-600 hover:text-emerald-800 p-1"
                >
                  <X size={16} />
                </button>
              </div>
            )}

            {bookingDeleteErrorMsg && !bookingToDelete && (
              <div className="p-4 bg-red-50 border border-red-200 rounded-2xl text-xs text-red-800 font-semibold flex items-center justify-between gap-2 animate-fadeIn">
                <div className="flex items-center gap-2">
                  <X size={18} className="text-red-600 shrink-0" />
                  <span>{bookingDeleteErrorMsg}</span>
                </div>
                <button 
                  type="button"
                  onClick={() => setBookingDeleteErrorMsg('')} 
                  className="text-red-600 hover:text-red-800 p-1"
                >
                  <X size={16} />
                </button>
              </div>
            )}

            {filteredBookings.length === 0 ? (
              <div className="p-8 bg-white rounded-2xl border border-slate-200 text-center text-xs text-slate-500 italic">
                No matching bookings found.
              </div>
            ) : (
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 font-bold">
                      <tr>
                        <th className="p-3.5">Client</th>
                        <th className="p-3.5">Contact</th>
                        <th className="p-3.5">Service Requested</th>
                        <th className="p-3.5">Date & Time</th>
                        <th className="p-3.5">Type</th>
                        <th className="p-3.5">Status</th>
                        <th className="p-3.5 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {filteredBookings.map((b) => (
                        <tr key={b.id} className="hover:bg-slate-50/80 transition-colors">
                          <td className="p-3.5 font-bold text-[#0B1F3A]">
                            <div>{b.fullName}</div>
                            <span className="text-[10px] font-mono text-slate-400">
                              {b.id.length > 18 ? b.id.substring(0, 10) + '...' : b.id}
                            </span>
                          </td>
                          <td className="p-3.5 text-slate-600">
                            <div>{b.phone}</div>
                            <div className="text-[11px] text-slate-400">{b.email}</div>
                          </td>
                          <td className="p-3.5 font-semibold text-slate-700">
                            {b.serviceRequired}
                          </td>
                          <td className="p-3.5 text-slate-600">
                            <div className="font-semibold">{b.preferredDate}</div>
                            <div className="text-[11px] text-slate-400">{b.preferredTime}</div>
                          </td>
                          <td className="p-3.5">
                            <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-slate-100 text-slate-700">
                              {b.consultationType}
                            </span>
                          </td>
                          <td className="p-3.5">
                            <select
                              value={b.status}
                              onChange={(e) => handleUpdateBookingStatus(b.id, e.target.value as Booking['status'])}
                              className={`px-2.5 py-1 rounded-lg text-xs font-bold border transition-colors ${
                                b.status === 'New' || b.status === 'pending'
                                  ? 'bg-amber-100 border-amber-300 text-amber-800'
                                  : b.status === 'Contacted'
                                  ? 'bg-blue-100 border-blue-300 text-blue-800'
                                  : b.status === 'Confirmed'
                                  ? 'bg-emerald-100 border-emerald-300 text-emerald-800'
                                  : b.status === 'Completed'
                                  ? 'bg-purple-100 border-purple-300 text-purple-800'
                                  : 'bg-red-100 border-red-300 text-red-800'
                              }`}
                            >
                              <option value="New">New</option>
                              <option value="Contacted">Contacted</option>
                              <option value="Confirmed">Confirmed</option>
                              <option value="Completed">Completed</option>
                              <option value="Cancelled">Cancelled</option>
                            </select>
                          </td>
                          <td className="p-3.5 text-right space-x-1.5 whitespace-nowrap">
                            <button
                              type="button"
                              onClick={() => setSelectedBooking(b)}
                              className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
                              title="View Details"
                            >
                              <Eye size={14} />
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setBookingToDelete(b);
                                setBookingDeleteSuccessMsg('');
                                setBookingDeleteErrorMsg('');
                              }}
                              disabled={isDeletingBooking && bookingToDelete?.id === b.id}
                              className="p-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-600 transition-colors disabled:opacity-50"
                              title="Delete Booking Record"
                            >
                              <Trash2 size={14} />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        )}

        {/* SERVICE REQUESTS TAB */}
        {activeTab === 'requests' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-2xl font-serif font-extrabold text-[#0B1F3A]">
                  Service Requests Management
                </h2>
                <p className="text-xs text-slate-500 font-light">
                  Review submitted requests, language requirements, uploaded documents, and manage records.
                </p>
              </div>

              {/* Filters */}
              <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
                <div className="relative flex-1 sm:w-48">
                  <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Search name/phone/service..."
                    value={requestSearch}
                    onChange={(e) => setRequestSearch(e.target.value)}
                    className="w-full pl-8 pr-3 py-1.5 rounded-xl border border-slate-300 text-xs bg-white"
                  />
                </div>

                <select
                  value={requestFilterStatus}
                  onChange={(e) => setRequestFilterStatus(e.target.value)}
                  className="px-3 py-1.5 rounded-xl border border-slate-300 text-xs bg-white font-semibold"
                >
                  <option value="all">All Statuses</option>
                  <option value="new">New</option>
                  <option value="under review">Under Review</option>
                  <option value="in progress">In Progress</option>
                  <option value="completed">Completed</option>
                  <option value="rejected">Rejected</option>
                </select>
              </div>
            </div>

            {/* Notification Messages */}
            {requestDeleteSuccessMsg && (
              <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl text-xs text-emerald-800 font-semibold flex items-center justify-between gap-2 animate-fadeIn">
                <div className="flex items-center gap-2">
                  <CheckCircle size={18} className="text-emerald-600 shrink-0" />
                  <span>{requestDeleteSuccessMsg}</span>
                </div>
                <button 
                  type="button"
                  onClick={() => setRequestDeleteSuccessMsg('')} 
                  className="text-emerald-600 hover:text-emerald-800 p-1"
                >
                  <X size={16} />
                </button>
              </div>
            )}

            {requestDeleteErrorMsg && !requestToDelete && (
              <div className="p-4 bg-red-50 border border-red-200 rounded-2xl text-xs text-red-800 font-semibold flex items-center justify-between gap-2 animate-fadeIn">
                <div className="flex items-center gap-2">
                  <X size={18} className="text-red-600 shrink-0" />
                  <span>{requestDeleteErrorMsg}</span>
                </div>
                <button 
                  type="button"
                  onClick={() => setRequestDeleteErrorMsg('')} 
                  className="text-red-600 hover:text-red-800 p-1"
                >
                  <X size={16} />
                </button>
              </div>
            )}

            {filteredRequests.length === 0 ? (
              <div className="p-8 bg-white rounded-2xl border border-slate-200 text-center text-xs text-slate-500 italic">
                No matching service requests found.
              </div>
            ) : (
              <div className="space-y-4">
                {filteredRequests.map((r) => (
                  <div key={r.id} className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-3 text-xs">
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-bold text-base text-[#0B1F3A]">{r.fullName}</span>
                          <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 font-medium text-[11px] border border-slate-200">
                            {r.country}
                          </span>
                          <span className="px-2 py-0.5 rounded bg-slate-50 text-slate-500 font-mono text-[10px] border border-slate-200">
                            ID: {r.id.length > 18 ? r.id.substring(0, 12) + '...' : r.id}
                          </span>
                        </div>
                        {r.createdAt && (
                          <p className="text-slate-400 text-[11px]">
                            <strong>Submitted:</strong> {new Date(r.createdAt).toLocaleString()}
                          </p>
                        )}
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => setSelectedRequest(r)}
                          className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs flex items-center gap-1 transition-colors"
                          title="View Request Detail"
                        >
                          <Eye size={14} />
                          <span className="hidden sm:inline">View</span>
                        </button>

                        <select
                          value={r.status}
                          onChange={(e) => handleUpdateRequestStatus(r.id, e.target.value as ServiceRequest['status'])}
                          className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors ${
                            r.status === 'New' ? 'bg-amber-100 border-amber-300 text-amber-800' :
                            r.status === 'Under Review' ? 'bg-blue-100 border-blue-300 text-blue-800' :
                            r.status === 'In Progress' ? 'bg-purple-100 border-purple-300 text-purple-800' :
                            r.status === 'Completed' ? 'bg-emerald-100 border-emerald-300 text-emerald-800' :
                            'bg-red-100 border-red-300 text-red-800'
                          }`}
                        >
                          <option value="New">New</option>
                          <option value="Under Review">Under Review</option>
                          <option value="In Progress">In Progress</option>
                          <option value="Completed">Completed</option>
                          <option value="Rejected">Rejected</option>
                        </select>

                        <button
                          type="button"
                          onClick={() => {
                            setRequestToDelete(r);
                            setRequestDeleteSuccessMsg('');
                            setRequestDeleteErrorMsg('');
                          }}
                          disabled={isDeletingRequest && requestToDelete?.id === r.id}
                          className="px-3.5 py-1.5 rounded-xl bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 font-bold text-xs flex items-center gap-1.5 transition-colors disabled:opacity-50"
                          title="Delete service request"
                        >
                          <Trash2 size={14} className="text-red-600" />
                          <span>Delete</span>
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-slate-600">
                      <p><strong>Phone:</strong> <a href={`tel:${r.phone}`} className="text-blue-600 hover:underline">{r.phone}</a></p>
                      <p><strong>Email:</strong> <a href={`mailto:${r.email}`} className="text-blue-600 hover:underline break-all">{r.email}</a></p>
                      <p><strong>Service Required:</strong> {r.service}</p>
                      {(r.sourceLang || r.targetLang) && (
                        <p><strong>Language Pair:</strong> {r.sourceLang || 'Any'} → {r.targetLang || 'Any'}</p>
                      )}
                    </div>

                    {r.description && (
                      <div className="text-slate-600 italic bg-slate-50 p-2.5 rounded-xl border border-slate-100 text-[11px]">
                        <strong>Description:</strong> "{r.description}"
                      </div>
                    )}

                    {r.fileName && (
                      <div className="p-3 bg-amber-50 rounded-xl border border-amber-200 flex items-center justify-between text-amber-900">
                        <span className="font-bold">Attached Document: {r.fileName}</span>
                        {r.fileDataUrl && (
                          <a
                            href={r.fileDataUrl}
                            download={r.fileName}
                            className="px-3 py-1 rounded-lg bg-amber-500 hover:bg-amber-600 text-[#0B1F3A] font-bold text-[11px] transition-colors"
                          >
                            Download Attachment
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* HERO SLIDES TAB */}
        {activeTab === 'slides' && (
          <div className="space-y-6 animate-fadeIn">
            <div>
              <h2 className="text-2xl font-serif font-extrabold text-[#0B1F3A]">
                Hero Slideshow & Image Management
              </h2>
              <p className="text-xs text-slate-500 font-light">
                Configure background photos, headlines, and call-to-actions on the homepage slideshow.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {slides.map((s, idx) => (
                <div key={s.id} className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-4 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-sm text-[#0B1F3A]">Slide #{idx + 1}</span>
                    <button
                      onClick={() => handleToggleSlide(s.id)}
                      className={`px-3 py-1 rounded-full text-[10px] font-bold ${
                        s.active ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-200 text-slate-600'
                      }`}
                    >
                      {s.active ? 'Active' : 'Disabled'}
                    </button>
                  </div>

                  <div className="relative aspect-video rounded-xl overflow-hidden bg-slate-100 border border-slate-200">
                    <img
                      src={s.imageUrl}
                      alt={s.title.en}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Supabase Image Uploader */}
                  <div className="space-y-2 pt-2 border-t border-slate-100">
                    <label className="block text-[11px] font-bold text-slate-700">
                      Upload New Image to Supabase:
                    </label>
                    <SupabaseImageUploader
                      folder="hero-slides"
                      onUploadSuccess={(url) => {
                        handleUpdateSlideImage(s.id, url);
                        setUploadingSlideId(null);
                      }}
                      buttonLabel="Upload & Replace Image"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="block text-[11px] font-bold text-slate-700">
                      Or Paste Image URL directly:
                    </label>
                    <input
                      type="text"
                      value={s.imageUrl}
                      onChange={(e) => handleUpdateSlideImage(s.id, e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-mono"
                    />
                  </div>

                  <div className="space-y-1 bg-slate-50 p-3 rounded-xl border border-slate-200">
                    <p className="font-bold text-slate-800">{s.title.en}</p>
                    <p className="text-slate-500">{s.subtitle.en}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* POSTS TAB */}
        {activeTab === 'posts' && (
          <div className="space-y-6 animate-fadeIn">
            <div>
              <h2 className="text-2xl font-serif font-extrabold text-[#0B1F3A]">
                Latest Announcements & News
              </h2>
              <p className="text-xs text-slate-500 font-light">
                Publish bulletins, notices, legal guidance notes, and court updates.
              </p>
            </div>

            {/* Create New Post Card */}
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
              <h3 className="font-serif font-bold text-base text-[#0B1F3A] flex items-center gap-2">
                <Plus size={16} />
                <span>Create New Announcement</span>
              </h3>

              <form onSubmit={handleAddPost} className="space-y-4 text-xs font-semibold">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="md:col-span-2">
                    <label className="block text-slate-600 mb-1">Title</label>
                    <input
                      type="text"
                      required
                      value={newPostTitle}
                      onChange={(e) => setNewPostTitle(e.target.value)}
                      placeholder="e.g., Ethiopian Diaspora Legal Documentation Notice..."
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-300"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-600 mb-1">Category</label>
                    <select
                      value={newPostCategory}
                      onChange={(e) => setNewPostCategory(e.target.value as any)}
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-300 bg-white"
                    >
                      <option value="Announcement">Announcement</option>
                      <option value="Legal Guide">Legal Guide</option>
                      <option value="Notice">Notice</option>
                      <option value="Document">Document</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-slate-600 mb-1">Content / Summary</label>
                  <textarea
                    rows={3}
                    required
                    value={newPostContent}
                    onChange={(e) => setNewPostContent(e.target.value)}
                    placeholder="Write detailed summary..."
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-300"
                  />
                </div>

                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-[#0B1F3A] hover:bg-[#16335a] text-amber-300 font-bold transition-colors shadow-md"
                >
                  Publish Announcement
                </button>
              </form>
            </div>

            {/* Existing Posts */}
            <div className="space-y-4">
              {posts.map((p) => (
                <div key={p.id} className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex items-start justify-between gap-4 text-xs">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-800">
                        {p.category}
                      </span>
                      <span className="text-slate-400">{p.publishDate}</span>
                    </div>
                    <h4 className="font-bold text-sm text-[#0B1F3A]">{p.title.en}</h4>
                    <p className="text-slate-600 line-clamp-2">{p.content.en}</p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={() => handleTogglePostPublished(p.id)}
                      className={`px-3 py-1.5 rounded-xl font-bold text-xs ${
                        p.isPublished ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-200 text-slate-600'
                      }`}
                    >
                      {p.isPublished ? 'Published' : 'Draft'}
                    </button>
                    <button
                      onClick={() => handleDeletePost(p.id)}
                      className="p-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-600 transition-colors"
                      title="Delete post"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TEAM TAB */}
        {activeTab === 'team' && (
          <div className="space-y-6 animate-fadeIn">
            <div>
              <h2 className="text-2xl font-serif font-extrabold text-[#0B1F3A]">
                Advocate & Team Directory
              </h2>
              <p className="text-xs text-slate-500 font-light">
                Manage advocate biographies, licenses, and sworn translator profiles.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {team.map((m) => (
                <div key={m.id} className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-4 text-xs">
                  <div className="flex items-center gap-4">
                    <img
                      src={m.photoUrl}
                      alt={m.name}
                      className="w-16 h-16 rounded-2xl object-cover border border-slate-200 shrink-0"
                    />
                    <div>
                      <h4 className="font-bold text-base text-[#0B1F3A]">{m.name}</h4>
                      <p className="text-amber-700 font-semibold">{m.title}</p>
                      <p className="text-slate-500 text-[11px]">{m.position.en}</p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="block text-[11px] font-bold text-slate-700">
                      Upload New Photo to Supabase:
                    </label>
                    <SupabaseImageUploader
                      folder="team"
                      onUploadSuccess={(url) => {
                        const updated = team.map((tm) => tm.id === m.id ? { ...tm, photoUrl: url } : tm);
                        onUpdateTeam(updated);
                        saveTeam(updated);
                      }}
                      buttonLabel="Upload Team Photo"
                    />
                  </div>

                  <p className="text-slate-600 bg-slate-50 p-3 rounded-xl border border-slate-200 line-clamp-3">
                    {m.bio.en}
                  </p>

                  <div className="flex items-center justify-between border-t border-slate-100 pt-3">
                    <span className="text-[11px] text-slate-400">
                      Languages: {m.languages.join(', ')}
                    </span>
                    <button
                      onClick={() => handleToggleTeamActive(m.id)}
                      className={`px-3 py-1 rounded-full text-[10px] font-bold ${
                        m.active ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-200 text-slate-600'
                      }`}
                    >
                      {m.active ? 'Active Profile' : 'Hidden'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* FAQS TAB */}
        {activeTab === 'faqs' && (
          <div className="space-y-6 animate-fadeIn">
            <div>
              <h2 className="text-2xl font-serif font-extrabold text-[#0B1F3A]">
                Frequently Asked Questions (FAQs)
              </h2>
              <p className="text-xs text-slate-500 font-light">
                Manage client questions and answers displayed across the website.
              </p>
            </div>

            <div className="space-y-4">
              {faqs.map((f) => (
                <div key={f.id} className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-2 text-xs">
                  <div className="flex items-start justify-between gap-4">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-700 uppercase">
                      {f.category}
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleToggleFaqPublished(f.id)}
                        className={`px-3 py-1 rounded-xl text-[11px] font-bold ${
                          f.isPublished ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-200 text-slate-600'
                        }`}
                      >
                        {f.isPublished ? 'Published' : 'Hidden'}
                      </button>
                      <button
                        onClick={() => handleDeleteFaq(f.id)}
                        className="p-1.5 rounded-xl bg-red-50 hover:bg-red-100 text-red-600"
                        title="Delete FAQ"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>

                  <h4 className="font-bold text-sm text-[#0B1F3A]">{f.question.en}</h4>
                  <p className="text-slate-600 bg-slate-50 p-3 rounded-xl border border-slate-200">
                    {f.answer.en}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SETTINGS TAB */}
        {activeTab === 'settings' && (
          <div className="space-y-6 animate-fadeIn">
            <div>
              <h2 className="text-2xl font-serif font-extrabold text-[#0B1F3A]">
                Site Settings & Direct Contacts
              </h2>
              <p className="text-xs text-slate-500 font-light">
                Update phone numbers, telegram channel, email, and Bahir Dar physical address notes.
              </p>
            </div>

            <form onSubmit={handleSaveSettings} className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-5 text-xs font-semibold">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-600 mb-1">Direct Phone / Hotline</label>
                  <input
                    type="text"
                    value={settings.phone}
                    onChange={(e) => onUpdateSettings({ ...settings, phone: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-300"
                  />
                </div>

                <div>
                  <label className="block text-slate-600 mb-1">Official Email</label>
                  <input
                    type="email"
                    value={settings.email}
                    onChange={(e) => onUpdateSettings({ ...settings, email: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-300"
                  />
                </div>

                <div>
                  <label className="block text-slate-600 mb-1">Telegram Personal Link</label>
                  <input
                    type="text"
                    value={settings.telegramUser}
                    onChange={(e) => onUpdateSettings({ ...settings, telegramUser: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-300"
                  />
                </div>

                <div>
                  <label className="block text-slate-600 mb-1">Telegram Channel / Group</label>
                  <input
                    type="text"
                    value={settings.telegramPage}
                    onChange={(e) => onUpdateSettings({ ...settings, telegramPage: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-300"
                  />
                </div>

                <div>
                  <label className="block text-slate-600 mb-1">WhatsApp URL</label>
                  <input
                    type="text"
                    value={settings.whatsapp}
                    onChange={(e) => onUpdateSettings({ ...settings, whatsapp: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-300"
                  />
                </div>

                <div>
                  <label className="block text-slate-600 mb-1">Facebook Page</label>
                  <input
                    type="text"
                    value={settings.facebook}
                    onChange={(e) => onUpdateSettings({ ...settings, facebook: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-300"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-600 mb-1">Office Address Description (English)</label>
                <input
                  type="text"
                  value={settings.officeNote.en}
                  onChange={(e) => onUpdateSettings({
                    ...settings,
                    officeNote: { ...settings.officeNote, en: e.target.value }
                  })}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-300"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-[#0B1F3A] hover:bg-[#16335a] text-amber-300 font-bold transition-colors shadow-md"
                >
                  Save Settings
                </button>
              </div>
            </form>
          </div>
        )}

        {/* SUPABASE STORAGE TAB */}
        {activeTab === 'storage' && (
          <div className="space-y-6 animate-fadeIn">
            <div>
              <h2 className="text-2xl font-serif font-extrabold text-[#0B1F3A]">
                Supabase Storage Bucket Browser
              </h2>
              <p className="text-xs text-slate-500 font-light">
                Directly upload, browse, copy URLs, and delete image files stored in Supabase Storage.
              </p>
            </div>

            <SupabaseStorageGallery />
          </div>
        )}
      </main>

      {/* Selected Booking Modal Detail */}
      {selectedBooking && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 animate-fadeIn">
          <div className="bg-white rounded-3xl p-6 max-w-lg w-full space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b pb-3">
              <h3 className="font-serif font-bold text-lg text-[#0B1F3A]">
                Booking Appointment Detail
              </h3>
              <button onClick={() => setSelectedBooking(null)} className="p-1 rounded bg-slate-100 hover:bg-slate-200">
                <X size={18} />
              </button>
            </div>

            <div className="space-y-2 text-xs text-slate-700">
              <p><strong>Database Record ID:</strong> <code className="font-mono text-[10px] bg-slate-100 px-1 py-0.5 rounded">{selectedBooking.id}</code></p>
              <p><strong>Client Name:</strong> {selectedBooking.fullName}</p>
              <p><strong>Phone:</strong> {selectedBooking.phone}</p>
              <p><strong>Email:</strong> {selectedBooking.email}</p>
              <p><strong>Service Requested:</strong> {selectedBooking.serviceRequired}</p>
              <p><strong>Preferred Date:</strong> {selectedBooking.preferredDate}</p>
              <p><strong>Preferred Time:</strong> {selectedBooking.preferredTime}</p>
              <p><strong>Consultation Type:</strong> {selectedBooking.consultationType}</p>
              <p><strong>Status:</strong> <span className="font-bold">{selectedBooking.status}</span></p>
              <p><strong>Client Description / Note:</strong> {selectedBooking.briefDescription || 'None'}</p>
              {selectedBooking.createdAt && (
                <p><strong>Submission Date:</strong> {new Date(selectedBooking.createdAt).toLocaleString()}</p>
              )}
            </div>

            <div className="flex items-center justify-between gap-3 pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => {
                  const toDelete = selectedBooking;
                  setSelectedBooking(null);
                  setBookingToDelete(toDelete);
                  setBookingDeleteSuccessMsg('');
                  setBookingDeleteErrorMsg('');
                }}
                className="px-4 py-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 font-bold text-xs flex items-center gap-1.5 transition-colors"
              >
                <Trash2 size={14} className="text-red-600" />
                <span>Delete Booking</span>
              </button>

              <button
                onClick={() => setSelectedBooking(null)}
                className="px-5 py-2 rounded-xl bg-[#0B1F3A] hover:bg-[#16335a] text-amber-300 font-bold text-xs transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Confirmation Dialog for Deleting a Booking */}
      {bookingToDelete && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl border border-slate-200 space-y-5">
            <div className="flex items-start justify-between gap-4">
              <div className="p-3 bg-red-100 rounded-2xl text-red-600">
                <Trash2 size={24} />
              </div>
              <button
                type="button"
                onClick={() => {
                  if (!isDeletingBooking) {
                    setBookingToDelete(null);
                    setBookingDeleteErrorMsg('');
                  }
                }}
                disabled={isDeletingBooking}
                className="text-slate-400 hover:text-slate-600 p-1 rounded-lg"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-1.5">
              <h3 className="text-xl font-serif font-bold text-[#0B1F3A]">
                Delete Booking Record
              </h3>
              <p className="text-sm font-semibold text-slate-700">
                Are you sure you want to delete this booking?
              </p>
              <p className="text-xs text-slate-500">
                This action will permanently remove the appointment record from Supabase database.
              </p>
            </div>

            <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200 text-xs space-y-1 text-slate-700 font-medium">
              <p><strong>Client:</strong> {bookingToDelete.fullName}</p>
              <p><strong>Email:</strong> {bookingToDelete.email}</p>
              <p><strong>Phone:</strong> {bookingToDelete.phone}</p>
              <p><strong>Date & Time:</strong> {bookingToDelete.preferredDate} at {bookingToDelete.preferredTime}</p>
              <p><strong>Service:</strong> {bookingToDelete.serviceRequired}</p>
            </div>

            {bookingDeleteErrorMsg && (
              <div className="p-3.5 bg-red-50 border border-red-200 rounded-xl text-xs font-semibold text-red-700">
                {bookingDeleteErrorMsg}
              </div>
            )}

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  setBookingToDelete(null);
                  setBookingDeleteErrorMsg('');
                }}
                disabled={isDeletingBooking}
                className="px-5 py-2.5 rounded-xl border border-slate-300 text-xs font-bold text-slate-700 hover:bg-slate-100 transition-colors disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleConfirmDeleteBooking}
                disabled={isDeletingBooking}
                className="px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold shadow-md flex items-center gap-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isDeletingBooking ? (
                  <>
                    <span className="animate-spin text-white">⌛</span>
                    <span>Deleting...</span>
                  </>
                ) : (
                  <>
                    <Trash2 size={14} />
                    <span>Delete</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Selected Service Request Modal Detail */}
      {selectedRequest && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 animate-fadeIn">
          <div className="bg-white rounded-3xl p-6 max-w-lg w-full space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b pb-3">
              <h3 className="font-serif font-bold text-lg text-[#0B1F3A]">
                Service Request Detail
              </h3>
              <button onClick={() => setSelectedRequest(null)} className="p-1 rounded bg-slate-100 hover:bg-slate-200">
                <X size={18} />
              </button>
            </div>

            <div className="space-y-2 text-xs text-slate-700">
              <p><strong>Database Record ID:</strong> <code className="font-mono text-[10px] bg-slate-100 px-1 py-0.5 rounded">{selectedRequest.id}</code></p>
              <p><strong>Client Name:</strong> {selectedRequest.fullName}</p>
              <p><strong>Phone:</strong> {selectedRequest.phone}</p>
              <p><strong>Email:</strong> {selectedRequest.email}</p>
              <p><strong>Country / Region:</strong> {selectedRequest.country}</p>
              <p><strong>Service Requested:</strong> {selectedRequest.service}</p>
              {(selectedRequest.sourceLang || selectedRequest.targetLang) && (
                <p><strong>Language Pair:</strong> {selectedRequest.sourceLang || 'Any'} → {selectedRequest.targetLang || 'Any'}</p>
              )}
              <p><strong>Status:</strong> <span className="font-bold">{selectedRequest.status}</span></p>
              <p><strong>Description / Requirements:</strong> {selectedRequest.description || 'None'}</p>
              {selectedRequest.createdAt && (
                <p><strong>Submission Date:</strong> {new Date(selectedRequest.createdAt).toLocaleString()}</p>
              )}
              {selectedRequest.fileName && (
                <div className="p-3 bg-amber-50 rounded-xl border border-amber-200 mt-2 space-y-2 text-amber-900">
                  <p className="font-bold">Attached Document: {selectedRequest.fileName}</p>
                  {selectedRequest.fileDataUrl && (
                    <a
                      href={selectedRequest.fileDataUrl}
                      download={selectedRequest.fileName}
                      className="inline-block px-3.5 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-600 text-[#0B1F3A] font-bold text-xs transition-colors"
                    >
                      Download File
                    </a>
                  )}
                </div>
              )}
            </div>

            <div className="flex items-center justify-between gap-3 pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => {
                  const toDelete = selectedRequest;
                  setSelectedRequest(null);
                  setRequestToDelete(toDelete);
                  setRequestDeleteSuccessMsg('');
                  setRequestDeleteErrorMsg('');
                }}
                className="px-4 py-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 font-bold text-xs flex items-center gap-1.5 transition-colors"
              >
                <Trash2 size={14} className="text-red-600" />
                <span>Delete Request</span>
              </button>

              <button
                onClick={() => setSelectedRequest(null)}
                className="px-5 py-2 rounded-xl bg-[#0B1F3A] hover:bg-[#16335a] text-amber-300 font-bold text-xs transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Confirmation Dialog for Deleting a Service Request */}
      {requestToDelete && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl border border-slate-200 space-y-5">
            <div className="flex items-start justify-between gap-4">
              <div className="p-3 bg-red-100 rounded-2xl text-red-600">
                <Trash2 size={24} />
              </div>
              <button
                type="button"
                onClick={() => {
                  if (!isDeletingRequest) {
                    setRequestToDelete(null);
                    setRequestDeleteErrorMsg('');
                  }
                }}
                disabled={isDeletingRequest}
                className="text-slate-400 hover:text-slate-600 p-1 rounded-lg"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-1.5">
              <h3 className="text-xl font-serif font-bold text-[#0B1F3A]">
                Delete Service Request
              </h3>
              <p className="text-sm font-semibold text-slate-700">
                Are you sure you want to delete this service request?
              </p>
              <p className="text-xs text-slate-500">
                This action will permanently remove the request record from Supabase database.
              </p>
            </div>

            <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200 text-xs space-y-1 text-slate-700 font-medium">
              <p><strong>Client:</strong> {requestToDelete.fullName}</p>
              <p><strong>Email:</strong> {requestToDelete.email}</p>
              <p><strong>Phone:</strong> {requestToDelete.phone}</p>
              <p><strong>Service:</strong> {requestToDelete.service}</p>
              {requestToDelete.fileName && (
                <p><strong>Attachment:</strong> {requestToDelete.fileName}</p>
              )}
            </div>

            {requestDeleteErrorMsg && (
              <div className="p-3.5 bg-red-50 border border-red-200 rounded-xl text-xs font-semibold text-red-700">
                {requestDeleteErrorMsg}
              </div>
            )}

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  setRequestToDelete(null);
                  setRequestDeleteErrorMsg('');
                }}
                disabled={isDeletingRequest}
                className="px-5 py-2.5 rounded-xl border border-slate-300 text-xs font-bold text-slate-700 hover:bg-slate-100 transition-colors disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleConfirmDeleteRequest}
                disabled={isDeletingRequest}
                className="px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold shadow-md flex items-center gap-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isDeletingRequest ? (
                  <>
                    <span className="animate-spin text-white">⌛</span>
                    <span>Deleting...</span>
                  </>
                ) : (
                  <>
                    <Trash2 size={14} />
                    <span>Delete</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
