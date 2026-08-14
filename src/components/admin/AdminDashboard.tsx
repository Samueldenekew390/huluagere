import React, { useState, useEffect } from 'react';
import { Logo } from '../Logo';
import { 
  HeroSlide, 
  Booking, 
  ServiceRequest, 
  HomePost, 
  TeamMember, 
  FAQItem, 
  SiteSettings, 
  Language, 
  PageView 
} from '../../types';
import { 
  saveHeroSlides, 
  saveBookings, 
  saveServiceRequests, 
  saveHomePosts, 
  saveTeam, 
  saveFAQs, 
  saveSiteSettings,
  uploadImageFile 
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
  LayoutDashboard, 
  Calendar, 
  FileText, 
  Images, 
  Newspaper, 
  Users, 
  HelpCircle, 
  Settings, 
  LogOut, 
  Lock, 
  Search, 
  Plus, 
  Trash2, 
  CheckCircle, 
  X, 
  Eye, 
  Upload, 
  ExternalLink,
  ShieldCheck,
  Database
} from 'lucide-react';

interface AdminDashboardProps {
  currentLang: Language;
  onPageChange: (page: PageView) => void;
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
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  currentLang,
  onPageChange,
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
}) => {
  // Auth state
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [email, setEmail] = useState('admin@huluagerie.com');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  // Tab State
  const [activeTab, setActiveTab] = useState<'overview' | 'bookings' | 'requests' | 'slides' | 'storage' | 'posts' | 'team' | 'faqs' | 'settings'>('overview');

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
      // Delete from Supabase Database
      const result = await deleteConsultationBookingFromSupabase(targetId);

      if (result.success) {
        // Remove record from admin state and local storage immediately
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

  // Status Updaters
  const handleUpdateBookingStatus = (id: string, status: Booking['status']) => {
    const updated = bookings.map((b) => (b.id === id ? { ...b, status } : b));
    onUpdateBookings(updated);
    saveBookings(updated);
    if (selectedBooking && selectedBooking.id === id) {
      setSelectedBooking({ ...selectedBooking, status });
    }
  };

  const handleUpdateRequestStatus = (id: string, status: ServiceRequest['status']) => {
    const updated = requests.map((r) => (r.id === id ? { ...r, status } : r));
    onUpdateRequests(updated);
    saveServiceRequests(updated);
    if (selectedRequest && selectedRequest.id === id) {
      setSelectedRequest({ ...selectedRequest, status });
    }
  };

  // Hero Slide Updater
  const handleSlideChange = (id: string, field: string, value: any) => {
    const updated = slides.map((s) => {
      if (s.id === id) {
        if (field === 'title' || field === 'subtitle' || field === 'buttonText') {
          return {
            ...s,
            [field]: { ...s[field], [currentLang]: value, en: value },
          };
        }
        return { ...s, [field]: value };
      }
      return s;
    });
    onUpdateSlides(updated);
    saveHeroSlides(updated);
  };

  // Slide Image Upload Handler
  const handleSlideImageUpload = async (id: string, file: File) => {
    setUploadingSlideId(id);
    const imageUrl = await uploadImageFile(file);
    handleSlideChange(id, 'image', imageUrl);
    setUploadingSlideId(null);
  };

  // Create Post Handler
  const handleCreatePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPostTitle.trim() || !newPostContent.trim()) return;

    const newPost: HomePost = {
      id: 'post-' + Date.now(),
      title: { en: newPostTitle, am: newPostTitle, om: newPostTitle, ti: newPostTitle, ar: newPostTitle },
      content: { en: newPostContent, am: newPostContent, om: newPostContent, ti: newPostContent, ar: newPostContent },
      category: newPostCategory,
      publishDate: new Date().toISOString().split('T')[0],
      isPublished: true,
    };

    const updated = [newPost, ...posts];
    onUpdatePosts(updated);
    saveHomePosts(updated);
    setNewPostTitle('');
    setNewPostContent('');
  };

  const handleDeletePost = (id: string) => {
    const updated = posts.filter((p) => p.id !== id);
    onUpdatePosts(updated);
    saveHomePosts(updated);
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center bg-slate-900 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full bg-white rounded-3xl p-8 shadow-2xl border border-slate-700 space-y-6 animate-scaleIn">
          <div className="text-center space-y-2">
            <Logo size="lg" variant="dark" className="justify-center" />
            <h2 className="text-xl font-serif font-bold text-[#0B1F3A]">
              Huluagerie Admin Portal
            </h2>
            <p className="text-xs text-slate-500 font-light">
              Enter your credentials to manage consultations, hero slides, and publications.
            </p>
          </div>

          {loginError && (
            <div className="p-3.5 bg-red-50 border border-red-200 rounded-xl text-xs font-semibold text-red-700 text-center">
              {loginError}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Admin Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Password
              </label>
              <input
                type="password"
                required
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-[#0B1F3A] hover:bg-slate-800 text-amber-300 font-bold text-sm shadow-xl flex items-center justify-center gap-2 transition-all"
            >
              <Lock size={16} />
              <span>Access Admin Dashboard</span>
            </button>
          </form>

          <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-[11px] text-slate-500 text-center">
            Demo Credentials: <strong>admin@huluagerie.com</strong> / <strong>admin123</strong>
          </div>
        </div>
      </div>
    );
  }

  // Filter Bookings
  const filteredBookings = bookings.filter((b) => {
    const matchesStatus = bookingFilterStatus === 'all' || b.status.toLowerCase() === bookingFilterStatus.toLowerCase();
    const matchesSearch = b.clientName.toLowerCase().includes(bookingSearch.toLowerCase()) || b.phone.includes(bookingSearch) || b.service.toLowerCase().includes(bookingSearch.toLowerCase());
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
      <aside className="w-full lg:w-64 bg-[#0B1F3A] text-slate-300 shrink-0 p-4 sm:p-6 flex flex-col justify-between border-r border-slate-800">
        <div className="space-y-6">
          <Logo size="md" variant="light" />

          <div className="text-[10px] uppercase font-mono tracking-widest text-amber-400 bg-amber-500/10 px-2.5 py-1 rounded border border-amber-500/30">
            Admin Workspace
          </div>

          <nav className="space-y-1.5 text-xs font-semibold">
            <button
              onClick={() => setActiveTab('overview')}
              className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl transition-colors ${
                activeTab === 'overview' ? 'bg-amber-500 text-[#0B1F3A] font-bold' : 'hover:bg-slate-800 text-slate-200'
              }`}
            >
              <LayoutDashboard size={16} />
              <span>Dashboard Overview</span>
            </button>

            <button
              onClick={() => setActiveTab('bookings')}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl transition-colors ${
                activeTab === 'bookings' ? 'bg-amber-500 text-[#0B1F3A] font-bold' : 'hover:bg-slate-800 text-slate-200'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Calendar size={16} />
                <span>Bookings</span>
              </div>
              {bookings.filter(b => b.status === 'New').length > 0 && (
                <span className="px-2 py-0.5 rounded-full bg-red-500 text-white text-[10px] font-bold">
                  {bookings.filter(b => b.status === 'New').length}
                </span>
              )}
            </button>

            <button
              onClick={() => setActiveTab('requests')}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl transition-colors ${
                activeTab === 'requests' ? 'bg-amber-500 text-[#0B1F3A] font-bold' : 'hover:bg-slate-800 text-slate-200'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <FileText size={16} />
                <span>Service Requests</span>
              </div>
              {requests.filter(r => r.status === 'New').length > 0 && (
                <span className="px-2 py-0.5 rounded-full bg-amber-500 text-[#0B1F3A] text-[10px] font-bold">
                  {requests.filter(r => r.status === 'New').length}
                </span>
              )}
            </button>

            <button
              onClick={() => setActiveTab('slides')}
              className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl transition-colors ${
                activeTab === 'slides' ? 'bg-amber-500 text-[#0B1F3A] font-bold' : 'hover:bg-slate-800 text-slate-200'
              }`}
            >
              <Images size={16} />
              <span>5 Hero Slides</span>
            </button>

            <button
              onClick={() => setActiveTab('storage')}
              className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl transition-colors ${
                activeTab === 'storage' ? 'bg-amber-500 text-[#0B1F3A] font-bold' : 'hover:bg-slate-800 text-slate-200'
              }`}
            >
              <Database size={16} />
              <span>Supabase Storage</span>
            </button>

            <button
              onClick={() => setActiveTab('posts')}
              className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl transition-colors ${
                activeTab === 'posts' ? 'bg-amber-500 text-[#0B1F3A] font-bold' : 'hover:bg-slate-800 text-slate-200'
              }`}
            >
              <Newspaper size={16} />
              <span>News & Documents</span>
            </button>

            <button
              onClick={() => setActiveTab('team')}
              className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl transition-colors ${
                activeTab === 'team' ? 'bg-amber-500 text-[#0B1F3A] font-bold' : 'hover:bg-slate-800 text-slate-200'
              }`}
            >
              <Users size={16} />
              <span>Team Faculty</span>
            </button>

            <button
              onClick={() => setActiveTab('faqs')}
              className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl transition-colors ${
                activeTab === 'faqs' ? 'bg-amber-500 text-[#0B1F3A] font-bold' : 'hover:bg-slate-800 text-slate-200'
              }`}
            >
              <HelpCircle size={16} />
              <span>FAQs Manager</span>
            </button>

            <button
              onClick={() => setActiveTab('settings')}
              className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl transition-colors ${
                activeTab === 'settings' ? 'bg-amber-500 text-[#0B1F3A] font-bold' : 'hover:bg-slate-800 text-slate-200'
              }`}
            >
              <Settings size={16} />
              <span>Contact & Site Settings</span>
            </button>
          </nav>
        </div>

        <div className="pt-6 border-t border-slate-800 space-y-3">
          <button
            onClick={() => {
              onPageChange('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="w-full text-left text-xs font-semibold text-amber-300 hover:underline flex items-center gap-1.5"
          >
            <ExternalLink size={14} />
            <span>Return to Public Website</span>
          </button>

          <button
            onClick={() => setIsAuthenticated(false)}
            className="w-full py-2 rounded-xl bg-red-950/60 hover:bg-red-900/80 text-red-200 font-bold text-xs flex items-center justify-center gap-1.5 transition-colors"
          >
            <LogOut size={14} />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-4 sm:p-8 max-w-6xl mx-auto space-y-8 w-full min-w-0">
        {/* OVERVIEW TAB */}
        {activeTab === 'overview' && (
          <div className="space-y-8 animate-fadeIn">
            <div>
              <h2 className="text-2xl font-serif font-extrabold text-[#0B1F3A]">
                Huluagerie Admin Dashboard
              </h2>
              <p className="text-xs text-slate-500 font-light">
                Overview of appointments, client service requests, hero banners, and published legal bulletins.
              </p>
            </div>

            {/* Metrics Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-2">
                <div className="flex items-center justify-between text-xs font-bold text-slate-500 uppercase">
                  <span>New Bookings</span>
                  <Calendar size={18} className="text-amber-500" />
                </div>
                <div className="text-3xl font-serif font-extrabold text-[#0B1F3A]">
                  {bookings.filter((b) => b.status === 'New').length}
                </div>
                <div className="text-[11px] text-slate-400">Total Bookings: {bookings.length}</div>
              </div>

              <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-2">
                <div className="flex items-center justify-between text-xs font-bold text-slate-500 uppercase">
                  <span>Pending Requests</span>
                  <FileText size={18} className="text-blue-500" />
                </div>
                <div className="text-3xl font-serif font-extrabold text-[#0B1F3A]">
                  {requests.filter((r) => r.status === 'New').length}
                </div>
                <div className="text-[11px] text-slate-400">Total Requests: {requests.length}</div>
              </div>

              <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-2">
                <div className="flex items-center justify-between text-xs font-bold text-slate-500 uppercase">
                  <span>Active Hero Slides</span>
                  <Images size={18} className="text-emerald-500" />
                </div>
                <div className="text-3xl font-serif font-extrabold text-[#0B1F3A]">
                  {slides.filter((s) => s.active).length} / 5
                </div>
                <div className="text-[11px] text-slate-400">Editable in Slides Tab</div>
              </div>

              <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-2">
                <div className="flex items-center justify-between text-xs font-bold text-slate-500 uppercase">
                  <span>Published Bulletins</span>
                  <Newspaper size={18} className="text-purple-500" />
                </div>
                <div className="text-3xl font-serif font-extrabold text-[#0B1F3A]">
                  {posts.filter((p) => p.isPublished).length}
                </div>
                <div className="text-[11px] text-slate-400">Total Posts: {posts.length}</div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
              <h3 className="text-lg font-serif font-bold text-[#0B1F3A]">
                Recent Client Appointments
              </h3>

              {bookings.length === 0 ? (
                <div className="p-8 text-center text-xs text-slate-500 italic bg-slate-50 rounded-xl">
                  No bookings received yet. Test the booking system on the public homepage!
                </div>
              ) : (
                <div className="space-y-3">
                  {bookings.slice(0, 5).map((b) => (
                    <div key={b.id} className="p-4 bg-slate-50 rounded-xl border border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs">
                      <div>
                        <span className="font-bold text-[#0B1F3A]">{b.clientName}</span> ({b.phone})
                        <div className="text-slate-500">{b.service} - {b.preferredDate} @ {b.preferredTime} ({b.consultationType})</div>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className={`px-2.5 py-0.5 rounded-full font-bold uppercase text-[10px] ${
                          b.status === 'New' ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800'
                        }`}>
                          {b.status}
                        </span>

                        <button
                          onClick={() => setSelectedBooking(b)}
                          className="p-1.5 rounded-lg bg-slate-200 hover:bg-slate-300 text-slate-800"
                        >
                          <Eye size={14} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* BOOKINGS TAB */}
        {activeTab === 'bookings' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-2xl font-serif font-extrabold text-[#0B1F3A]">
                  Client Bookings Management
                </h2>
                <p className="text-xs text-slate-500 font-light">
                  View, manage, and delete consultation appointments.
                </p>
              </div>

              {/* Filters */}
              <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
                <div className="relative flex-1 sm:w-48">
                  <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Search name/phone/email..."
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
                  <option value="new">New</option>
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

            {/* Bookings Cards/Table */}
            {filteredBookings.length === 0 ? (
              <div className="p-8 bg-white rounded-2xl border border-slate-200 text-center text-xs text-slate-500 italic">
                No matching bookings found.
              </div>
            ) : (
              <div className="space-y-4">
                {filteredBookings.map((b) => (
                  <div key={b.id} className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs">
                    <div className="space-y-1.5 flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-bold text-base text-[#0B1F3A] break-all">{b.clientName}</span>
                        <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 font-medium text-[11px] border border-slate-200">
                          {b.consultationType}
                        </span>
                        <span className="px-2 py-0.5 rounded bg-slate-50 text-slate-500 font-mono text-[10px] border border-slate-200">
                          ID: {b.id.length > 18 ? b.id.substring(0, 12) + '...' : b.id}
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1 text-slate-600">
                        <p><strong>Email:</strong> <a href={`mailto:${b.email}`} className="text-blue-600 hover:underline break-all">{b.email}</a></p>
                        <p><strong>Phone:</strong> <a href={`tel:${b.phone}`} className="text-blue-600 hover:underline">{b.phone}</a></p>
                        <p><strong>Service Requested:</strong> {b.service}</p>
                        <p><strong>Preferred Date & Time:</strong> {b.preferredDate} at {b.preferredTime}</p>
                        {b.createdAt && (
                          <p className="text-slate-400 text-[11px] sm:col-span-2">
                            <strong>Created Date:</strong> {new Date(b.createdAt).toLocaleString()}
                          </p>
                        )}
                      </div>

                      {b.description && (
                        <div className="text-slate-600 italic bg-slate-50 p-2.5 rounded-xl border border-slate-100 text-[11px]">
                          <strong>Description:</strong> "{b.description}"
                        </div>
                      )}
                    </div>

                    <div className="flex items-center gap-2 shrink-0 w-full sm:w-auto justify-end pt-3 sm:pt-0 border-t sm:border-t-0 border-slate-100">
                      <button
                        type="button"
                        onClick={() => setSelectedBooking(b)}
                        className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs flex items-center gap-1 transition-colors"
                        title="View Full Detail"
                      >
                        <Eye size={14} />
                        <span className="hidden sm:inline">View</span>
                      </button>

                      <select
                        value={b.status}
                        onChange={(e) => handleUpdateBookingStatus(b.id, e.target.value as Booking['status'])}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors ${
                          b.status === 'New' ? 'bg-amber-100 border-amber-300 text-amber-800' :
                          b.status === 'Confirmed' ? 'bg-blue-100 border-blue-300 text-blue-800' :
                          b.status === 'Completed' ? 'bg-emerald-100 border-emerald-300 text-emerald-800' :
                          'bg-slate-100 border-slate-300 text-slate-700'
                        }`}
                      >
                        <option value="New">New</option>
                        <option value="Contacted">Contacted</option>
                        <option value="Confirmed">Confirmed</option>
                        <option value="Completed">Completed</option>
                        <option value="Cancelled">Cancelled</option>
                      </select>

                      <button
                        type="button"
                        onClick={() => {
                          setBookingToDelete(b);
                          setBookingDeleteSuccessMsg('');
                          setBookingDeleteErrorMsg('');
                        }}
                        disabled={isDeletingBooking && bookingToDelete?.id === b.id}
                        className="px-3.5 py-1.5 rounded-xl bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 font-bold text-xs flex items-center gap-1.5 transition-colors disabled:opacity-50"
                        title="Delete consultation booking"
                      >
                        <Trash2 size={14} className="text-red-600" />
                        <span>Delete</span>
                      </button>
                    </div>
                  </div>
                ))}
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
                      <div className="p-2.5 bg-amber-50 rounded-xl border border-amber-200 flex items-center justify-between text-amber-900">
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

        {/* 5 HERO SLIDES MANAGER TAB */}
        {activeTab === 'slides' && (
          <div className="space-y-6 animate-fadeIn">
            <div>
              <h2 className="text-2xl font-serif font-extrabold text-[#0B1F3A]">
                5-Slide Hero Image & Content Manager
              </h2>
              <p className="text-xs text-slate-500 font-light">
                Independently update images, titles, subtitles, and CTAs for each of the 5 hero slide slots using Supabase Storage or direct image URLs.
              </p>
            </div>

            <div className="space-y-6">
              {slides.map((slide, idx) => (
                <div key={slide.id} className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                    <span className="font-serif font-bold text-lg text-[#0B1F3A]">
                      Hero Slide #{idx + 1} ({slide.id})
                    </span>

                    <label className="flex items-center gap-2 cursor-pointer text-xs font-bold text-slate-700">
                      <input
                        type="checkbox"
                        checked={slide.active}
                        onChange={(e) => handleSlideChange(slide.id, 'active', e.target.checked)}
                        className="rounded text-amber-500 focus:ring-amber-500"
                      />
                      <span>Active on Homepage</span>
                    </label>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Supabase Image Uploader */}
                    <div>
                      <SupabaseImageUploader
                        currentImageUrl={slide.image}
                        onImageUploaded={(url) => handleSlideChange(slide.id, 'image', url)}
                        onImageDeleted={() => handleSlideChange(slide.id, 'image', '')}
                        label={`Hero Slide #${idx + 1} Image`}
                        aspectRatio="landscape"
                      />

                      <div className="mt-2">
                        <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">
                          Direct Image URL Override
                        </label>
                        <input
                          type="text"
                          value={slide.image}
                          onChange={(e) => handleSlideChange(slide.id, 'image', e.target.value)}
                          placeholder="https://..."
                          className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-mono"
                        />
                      </div>
                    </div>

                    {/* Titles and Subtitles Fields */}
                    <div className="md:col-span-2 space-y-3">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                          Slide Title ({currentLang.toUpperCase()})
                        </label>
                        <input
                          type="text"
                          value={slide.title[currentLang] || slide.title['en']}
                          onChange={(e) => handleSlideChange(slide.id, 'title', e.target.value)}
                          className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-serif font-bold text-[#0B1F3A]"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                          Subtitle ({currentLang.toUpperCase()})
                        </label>
                        <textarea
                          rows={2}
                          value={slide.subtitle[currentLang] || slide.subtitle['en']}
                          onChange={(e) => handleSlideChange(slide.id, 'subtitle', e.target.value)}
                          className="w-full p-3 rounded-xl border border-slate-300 text-xs text-slate-700"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                            CTA Button Text
                          </label>
                          <input
                            type="text"
                            value={slide.buttonText[currentLang] || slide.buttonText['en']}
                            onChange={(e) => handleSlideChange(slide.id, 'buttonText', e.target.value)}
                            className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-xs"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                            Button Link Page
                          </label>
                          <select
                            value={slide.buttonLink}
                            onChange={(e) => handleSlideChange(slide.id, 'buttonLink', e.target.value as PageView)}
                            className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-xs bg-white"
                          >
                            <option value="book">Book Consultation</option>
                            <option value="legal-services">Legal Services</option>
                            <option value="business">Business Services</option>
                            <option value="emigration">Emigration Docs</option>
                            <option value="translation">Translation</option>
                          </select>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SUPABASE STORAGE GALLERY TAB */}
        {activeTab === 'storage' && <SupabaseStorageGallery />}

        {/* NEWS & DOCUMENTS TAB */}
        {activeTab === 'posts' && (
          <div className="space-y-6 animate-fadeIn">
            <div>
              <h2 className="text-2xl font-serif font-extrabold text-[#0B1F3A]">
                Homepage News & Documents Manager
              </h2>
              <p className="text-xs text-slate-500 font-light">
                Publish announcements, legal notices, and downloadable public document guidelines.
              </p>
            </div>

            {/* Create Post Form */}
            <form onSubmit={handleCreatePost} className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
              <h3 className="text-base font-serif font-bold text-[#0B1F3A] flex items-center gap-2">
                <Plus size={18} className="text-amber-500" />
                <span>Create New Homepage Bulletin Post</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="sm:col-span-2 space-y-1">
                  <label className="block text-xs font-bold text-slate-700 uppercase">
                    Bulletin Title
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Guidance on Embassy Document Authentication"
                    value={newPostTitle}
                    onChange={(e) => setNewPostTitle(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-bold text-[#0B1F3A]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-bold text-slate-700 uppercase">
                    Category
                  </label>
                  <select
                    value={newPostCategory}
                    onChange={(e) => setNewPostCategory(e.target.value as any)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white"
                  >
                    <option value="Announcement">Announcement</option>
                    <option value="Legal Guide">Legal Guide</option>
                    <option value="Notice">Notice</option>
                    <option value="Document">Document</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-bold text-slate-700 uppercase">
                  Content
                </label>
                <textarea
                  rows={3}
                  required
                  placeholder="Write post content..."
                  value={newPostContent}
                  onChange={(e) => setNewPostContent(e.target.value)}
                  className="w-full p-3 rounded-xl border border-slate-300 text-xs text-slate-700"
                />
              </div>

              <button
                type="submit"
                className="px-6 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-[#0B1F3A] font-bold text-xs shadow"
              >
                Publish Bulletin
              </button>
            </form>

            {/* List Existing Posts */}
            <div className="space-y-3">
              {posts.map((p) => (
                <div key={p.id} className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex items-center justify-between gap-4 text-xs">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="px-2 py-0.5 rounded bg-amber-100 text-amber-800 font-bold text-[10px]">
                        {p.category}
                      </span>
                      <span className="text-slate-400 text-[10px]">{p.publishDate}</span>
                    </div>
                    <h4 className="font-bold text-sm text-[#0B1F3A]">
                      {p.title['en'] || p.title[currentLang]}
                    </h4>
                    <p className="text-slate-600 line-clamp-2">
                      {p.content['en'] || p.content[currentLang]}
                    </p>
                  </div>

                  <button
                    onClick={() => handleDeletePost(p.id)}
                    className="p-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 shrink-0"
                    title="Delete Post"
                  >
                    <Trash2 size={16} />
                  </button>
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
                Contact Information & Site Settings
              </h2>
              <p className="text-xs text-slate-500 font-light">
                Update phone, email, social links, working hours, and office notes.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    Phone Number
                  </label>
                  <input
                    type="text"
                    value={settings.phone}
                    onChange={(e) => {
                      const updated = { ...settings, phone: e.target.value };
                      onUpdateSettings(updated);
                      saveSiteSettings(updated);
                    }}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-mono font-bold"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={settings.email}
                    onChange={(e) => {
                      const updated = { ...settings, email: e.target.value };
                      onUpdateSettings(updated);
                      saveSiteSettings(updated);
                    }}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-bold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    Telegram Direct Contact
                  </label>
                  <input
                    type="text"
                    value={settings.telegramUser}
                    onChange={(e) => {
                      const updated = { ...settings, telegramUser: e.target.value };
                      onUpdateSettings(updated);
                      saveSiteSettings(updated);
                    }}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-mono"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    Telegram Page Link
                  </label>
                  <input
                    type="text"
                    value={settings.telegramPage}
                    onChange={(e) => {
                      const updated = { ...settings, telegramPage: e.target.value };
                      onUpdateSettings(updated);
                      saveSiteSettings(updated);
                    }}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    Facebook Page Link
                  </label>
                  <input
                    type="text"
                    value={settings.facebook}
                    onChange={(e) => {
                      const updated = { ...settings, facebook: e.target.value };
                      onUpdateSettings(updated);
                      saveSiteSettings(updated);
                    }}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-mono"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    WhatsApp Link
                  </label>
                  <input
                    type="text"
                    value={settings.whatsapp}
                    onChange={(e) => {
                      const updated = { ...settings, whatsapp: e.target.value };
                      onUpdateSettings(updated);
                      saveSiteSettings(updated);
                    }}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-mono"
                  />
                </div>
              </div>

              <div className="p-3 bg-emerald-50 text-emerald-800 rounded-xl text-xs font-bold flex items-center gap-2">
                <CheckCircle size={16} />
                <span>Settings automatically update across the entire public website.</span>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Selected Booking Modal Detail */}
      {selectedBooking && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 animate-fadeIn">
          <div className="bg-white rounded-3xl p-6 max-w-lg w-full space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b pb-3">
              <h3 className="font-serif font-bold text-lg text-[#0B1F3A]">
                Appointment Detail
              </h3>
              <button onClick={() => setSelectedBooking(null)} className="p-1 rounded bg-slate-100 hover:bg-slate-200">
                <X size={18} />
              </button>
            </div>

            <div className="space-y-2 text-xs text-slate-700">
              <p><strong>Database Record ID:</strong> <code className="font-mono text-[10px] bg-slate-100 px-1 py-0.5 rounded">{selectedBooking.id}</code></p>
              <p><strong>Client Name:</strong> {selectedBooking.clientName}</p>
              <p><strong>Phone:</strong> {selectedBooking.phone}</p>
              <p><strong>Email:</strong> {selectedBooking.email}</p>
              <p><strong>Service Requested:</strong> {selectedBooking.service}</p>
              <p><strong>Preferred Date & Time:</strong> {selectedBooking.preferredDate} @ {selectedBooking.preferredTime}</p>
              <p><strong>Consultation Format:</strong> {selectedBooking.consultationType}</p>
              <p><strong>Status:</strong> <span className="font-bold">{selectedBooking.status}</span></p>
              <p><strong>Description / Notes:</strong> {selectedBooking.description || 'None'}</p>
              {selectedBooking.createdAt && (
                <p><strong>Created Date:</strong> {new Date(selectedBooking.createdAt).toLocaleString()}</p>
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
                Delete Booking
              </h3>
              <p className="text-sm font-semibold text-slate-700">
                Are you sure you want to delete this booking?
              </p>
              <p className="text-xs text-slate-500">
                This action will permanently remove the record from Supabase database.
              </p>
            </div>

            <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200 text-xs space-y-1 text-slate-700 font-medium">
              <p><strong>Client:</strong> {bookingToDelete.clientName}</p>
              <p><strong>Email:</strong> {bookingToDelete.email}</p>
              <p><strong>Service:</strong> {bookingToDelete.service}</p>
              <p><strong>Date & Time:</strong> {bookingToDelete.preferredDate} at {bookingToDelete.preferredTime}</p>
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
