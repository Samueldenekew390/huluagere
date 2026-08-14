import React, { useState, useEffect } from 'react';
import { 
  Language, 
  PageView, 
  HeroSlide, 
  Booking, 
  ServiceRequest, 
  HomePost, 
  TeamMember, 
  FAQItem, 
  SiteSettings 
} from './types';
import { 
  loadHeroSlides, 
  loadBookings, 
  loadServiceRequests, 
  loadHomePosts, 
  loadTeam, 
  loadFAQs, 
  loadSiteSettings,
  saveBookings,
  saveServiceRequests 
} from './services/storage';
import { getConsultationBookingsFromSupabase } from './services/supabase';
import { Header } from './components/Header';
import { HeroSlideshow } from './components/HeroSlideshow';
import { ServicesSection } from './components/ServicesSection';
import { BusinessRetainerSection } from './components/BusinessRetainerSection';
import { LanguageShowcase } from './components/LanguageShowcase';
import { HowItWorks } from './components/HowItWorks';
import { LatestAnnouncements } from './components/LatestAnnouncements';
import { TeamSection } from './components/TeamSection';
import { FAQSection } from './components/FAQSection';
import { ContactSection } from './components/ContactSection';
import { BookingSystem } from './components/BookingSystem';
import { ServiceRequestModal } from './components/ServiceRequestModal';
import { PrivacyTermsModals } from './components/PrivacyTermsModals';
import { FloatingButtons } from './components/FloatingButtons';
import { Footer } from './components/Footer';
import { AdminDashboard } from './components/admin/AdminDashboard';

// Subpages
import { AboutPage } from './components/pages/AboutPage';
import { LegalServicesPage } from './components/pages/LegalServicesPage';
import { BusinessServicesPage } from './components/pages/BusinessServicesPage';
import { EmigrationPage } from './components/pages/EmigrationPage';
import { TranslationPage } from './components/pages/TranslationPage';
import { DocumentServicesPage } from './components/pages/DocumentServicesPage';
import { X } from 'lucide-react';

export function App() {
  const [currentLang, setCurrentLang] = useState<Language>('en');
  const [currentPage, setCurrentPage] = useState<PageView>('home');

  // Core Data States
  const [slides, setSlides] = useState<HeroSlide[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [requests, setRequests] = useState<ServiceRequest[]>([]);
  const [posts, setPosts] = useState<HomePost[]>([]);
  const [team, setTeam] = useState<TeamMember[]>([]);
  const [faqs, setFaqs] = useState<FAQItem[]>([]);
  const [settings, setSettings] = useState<SiteSettings>(loadSiteSettings());

  // Modal States
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [isServiceRequestModalOpen, setIsServiceRequestModalOpen] = useState(false);
  const [isPrivacyModalOpen, setIsPrivacyModalOpen] = useState(false);
  const [isTermsModalOpen, setIsTermsModalOpen] = useState(false);

  // Initialize data on mount
  useEffect(() => {
    setSlides(loadHeroSlides());
    const initialLocalBookings = loadBookings();
    setBookings(initialLocalBookings);
    setRequests(loadServiceRequests());
    setPosts(loadHomePosts());
    setTeam(loadTeam());
    setFaqs(loadFAQs());
    setSettings(loadSiteSettings());

    // Sync latest bookings from Supabase if available
    const syncBookings = async () => {
      try {
        const remoteBookings = await getConsultationBookingsFromSupabase();
        if (remoteBookings && remoteBookings.length > 0) {
          // Remote Supabase database is source of truth
          setBookings(remoteBookings);
          saveBookings(remoteBookings);
        }
      } catch (err) {
        console.warn('Could not sync bookings from Supabase:', err);
      }
    };

    syncBookings();
  }, []);

  // Update document text direction for RTL languages (Arabic)
  useEffect(() => {
    document.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = currentLang;
  }, [currentLang]);

  const handleLanguageChange = (lang: Language) => {
    setCurrentLang(lang);
  };

  const handlePageChange = (page: PageView) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans selection:bg-amber-500 selection:text-[#0B1F3A] w-full max-w-full overflow-x-clip">
      {/* Header */}
      <Header
        currentLang={currentLang}
        onLanguageChange={handleLanguageChange}
        currentPage={currentPage}
        onPageChange={handlePageChange}
        onOpenBooking={() => setIsBookingModalOpen(true)}
        onOpenServiceRequest={() => setIsServiceRequestModalOpen(true)}
        phone={settings.phone}
      />

      {/* Page Routing Body */}
      <div className="flex-1">
        {currentPage === 'home' && (
          <main>
            {/* 5-Slide Hero Banner */}
            <HeroSlideshow
              slides={slides}
              currentLang={currentLang}
              onPageChange={handlePageChange}
              onOpenBooking={() => setIsBookingModalOpen(true)}
            />

            {/* 6 Core Services */}
            <ServicesSection
              currentLang={currentLang}
              onPageChange={handlePageChange}
              onOpenBooking={() => setIsBookingModalOpen(true)}
              onOpenServiceRequest={() => setIsServiceRequestModalOpen(true)}
            />

            {/* Business Retainer & NGO Support */}
            <BusinessRetainerSection
              currentLang={currentLang}
              onPageChange={handlePageChange}
              onOpenBooking={() => setIsBookingModalOpen(true)}
            />

            {/* 5-Language Translation Center Showcase */}
            <LanguageShowcase
              currentLang={currentLang}
              onLanguageChange={handleLanguageChange}
              onOpenServiceRequest={() => setIsServiceRequestModalOpen(true)}
            />

            {/* How It Works 5-Step Process */}
            <HowItWorks
              currentLang={currentLang}
              onOpenBooking={() => setIsBookingModalOpen(true)}
            />

            {/* Latest Announcements & News */}
            <LatestAnnouncements posts={posts} currentLang={currentLang} />

            {/* FAQs Section */}
            <FAQSection faqs={faqs} currentLang={currentLang} />

            {/* Direct Contact Channels Section */}
            <ContactSection
              currentLang={currentLang}
              settings={settings}
              onOpenBooking={() => setIsBookingModalOpen(true)}
            />
          </main>
        )}

        {currentPage === 'about' && (
          <div>
            <AboutPage
              currentLang={currentLang}
              onOpenBooking={() => setIsBookingModalOpen(true)}
            />
            <TeamSection team={team} currentLang={currentLang} />
            <FAQSection faqs={faqs} currentLang={currentLang} />
          </div>
        )}

        {currentPage === 'legal-services' && (
          <div>
            <LegalServicesPage
              currentLang={currentLang}
              onOpenBooking={() => setIsBookingModalOpen(true)}
              onOpenServiceRequest={() => setIsServiceRequestModalOpen(true)}
            />
            <ServicesSection
              currentLang={currentLang}
              onPageChange={handlePageChange}
              onOpenBooking={() => setIsBookingModalOpen(true)}
              onOpenServiceRequest={() => setIsServiceRequestModalOpen(true)}
            />
          </div>
        )}

        {currentPage === 'business' && (
          <div>
            <BusinessServicesPage
              currentLang={currentLang}
              onOpenBooking={() => setIsBookingModalOpen(true)}
              onOpenServiceRequest={() => setIsServiceRequestModalOpen(true)}
            />
            <BusinessRetainerSection
              currentLang={currentLang}
              onPageChange={handlePageChange}
              onOpenBooking={() => setIsBookingModalOpen(true)}
            />
          </div>
        )}

        {currentPage === 'emigration' && (
          <div>
            <EmigrationPage
              currentLang={currentLang}
              onOpenBooking={() => setIsBookingModalOpen(true)}
              onOpenServiceRequest={() => setIsServiceRequestModalOpen(true)}
            />
            <FAQSection faqs={faqs} currentLang={currentLang} />
          </div>
        )}

        {currentPage === 'translation' && (
          <div>
            <TranslationPage
              currentLang={currentLang}
              onOpenBooking={() => setIsBookingModalOpen(true)}
              onOpenServiceRequest={() => setIsServiceRequestModalOpen(true)}
            />
            <LanguageShowcase
              currentLang={currentLang}
              onLanguageChange={handleLanguageChange}
              onOpenServiceRequest={() => setIsServiceRequestModalOpen(true)}
            />
          </div>
        )}

        {currentPage === 'document-services' && (
          <DocumentServicesPage
            currentLang={currentLang}
            onOpenBooking={() => setIsBookingModalOpen(true)}
            onOpenServiceRequest={() => setIsServiceRequestModalOpen(true)}
          />
        )}

        {currentPage === 'resources' && (
          <div className="py-12">
            <LatestAnnouncements posts={posts} currentLang={currentLang} />
            <FAQSection faqs={faqs} currentLang={currentLang} />
          </div>
        )}

        {currentPage === 'contact' && (
          <ContactSection
            currentLang={currentLang}
            settings={settings}
            onOpenBooking={() => setIsBookingModalOpen(true)}
          />
        )}

        {currentPage === 'faq' && (
          <div className="py-12">
            <FAQSection faqs={faqs} currentLang={currentLang} />
          </div>
        )}

        {currentPage === 'book' && (
          <div className="py-12 sm:py-16 bg-slate-100">
            <div className="max-w-4xl mx-auto px-4 sm:px-6">
              <BookingSystem
                currentLang={currentLang}
                onSuccess={() => {
                  setBookings(loadBookings());
                }}
              />
            </div>
          </div>
        )}

        {currentPage === 'admin' && (
          <AdminDashboard
            currentLang={currentLang}
            onPageChange={handlePageChange}
            slides={slides}
            onUpdateSlides={setSlides}
            bookings={bookings}
            onUpdateBookings={setBookings}
            requests={requests}
            onUpdateRequests={setRequests}
            posts={posts}
            onUpdatePosts={setPosts}
            team={team}
            onUpdateTeam={setTeam}
            faqs={faqs}
            onUpdateFaqs={setFaqs}
            settings={settings}
            onUpdateSettings={setSettings}
          />
        )}
      </div>

      {/* Floating Action Buttons (Phone, WhatsApp, Telegram, Scroll-To-Top) */}
      {currentPage !== 'admin' && (
        <FloatingButtons
          phone={settings.phone}
          whatsapp={settings.whatsapp}
          telegram={settings.telegramUser}
        />
      )}

      {/* Footer */}
      {currentPage !== 'admin' && (
        <Footer
          currentLang={currentLang}
          onPageChange={handlePageChange}
          onOpenBooking={() => setIsBookingModalOpen(true)}
          onOpenPrivacy={() => setIsPrivacyModalOpen(true)}
          onOpenTerms={() => setIsTermsModalOpen(true)}
          settings={settings}
        />
      )}

      {/* Booking Modal Overlay */}
      {isBookingModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/75 backdrop-blur-sm p-3 sm:p-4 flex min-h-full items-center justify-center">
          <div className="relative w-full max-w-3xl my-auto py-4">
            <button
              onClick={() => setIsBookingModalOpen(false)}
              className="absolute right-4 top-4 z-10 p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700"
            >
              <X size={20} />
            </button>
            <BookingSystem
              currentLang={currentLang}
              isModal={true}
              onCloseModal={() => setIsBookingModalOpen(false)}
              onSuccess={() => {
                setBookings(loadBookings());
              }}
            />
          </div>
        </div>
      )}

      {/* Request Service Modal Overlay */}
      <ServiceRequestModal
        currentLang={currentLang}
        isOpen={isServiceRequestModalOpen}
        onClose={() => {
          setIsServiceRequestModalOpen(false);
          setRequests(loadServiceRequests());
        }}
      />

      {/* Privacy Policy & Terms Modals */}
      <PrivacyTermsModals
        currentLang={currentLang}
        privacyOpen={isPrivacyModalOpen}
        termsOpen={isTermsModalOpen}
        onClosePrivacy={() => setIsPrivacyModalOpen(false)}
        onCloseTerms={() => setIsTermsModalOpen(false)}
      />
    </div>
  );
}

export default App;
