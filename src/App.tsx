import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import HomeView from './components/HomeView';
import ServicesView from './components/ServicesView';
import AboutView from './components/AboutView';
import CareersView from './components/CareersView';
import NewsView from './components/NewsView';
import ContactView from './components/ContactView';
import QuoteView from './components/QuoteView';
import AdminView from './components/AdminView';
import TrackingView from './components/TrackingView';
import { SERVICES_DATA } from './data';
import { ShieldAlert, AlertTriangle, ArrowUp } from 'lucide-react';

export default function App() {
  const [currentTab, setCurrentTab] = useState<string>('home');
  const [selectedServiceId, setSelectedServiceId] = useState<string | null>(null);
  const [lang, setLang] = useState<'EN' | 'FR'>('EN');
  const [darkMode, setDarkMode] = useState<boolean>(false);
  const [quoteShipmentType, setQuoteShipmentType] = useState<string>('Full Truckload (FTL)');
  const [emergencyBanner, setEmergencyBanner] = useState<string>('');
  const [maintenanceMode, setMaintenanceMode] = useState<boolean>(false);
  const [showScrollTop, setShowScrollTop] = useState<boolean>(false);

  // Scroll to Top Listener
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Sync dark mode class with document body
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // Periodically fetch general server settings (Emergency Banner / Maintenance Mode)
  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const res = await fetch('/api/settings');
        const data = await res.json();
        if (data.success && data.settings) {
          setEmergencyBanner(data.settings.emergencyBanner || '');
          setMaintenanceMode(data.settings.maintenanceMode || false);
        }
      } catch (err) {
        console.warn('Backend settings not fully reachable yet:', err);
      }
    };

    fetchSettings();
    const interval = setInterval(fetchSettings, 10000); // Poll every 10 seconds
    return () => clearInterval(interval);
  }, [currentTab]);

  const handleSearchSelect = (tab: string, serviceId?: string) => {
    setCurrentTab(tab);
    if (serviceId) {
      setSelectedServiceId(serviceId);
    } else {
      setSelectedServiceId(null);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Render current tab component
  const renderActiveView = () => {
    if (maintenanceMode && currentTab !== 'admin') {
      return (
        <div className="max-w-xl mx-auto my-32 p-8 rounded-2xl border text-center space-y-6 bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 shadow-2xl">
          <div className="w-16 h-16 mx-auto bg-brand-red/10 border border-brand-red/20 rounded-full flex items-center justify-center text-brand-red">
            <AlertTriangle className="w-8 h-8" />
          </div>
          <h2 className="font-display font-black text-2xl text-slate-900 dark:text-white uppercase">
            {lang === 'EN' ? 'SYSTEM MAINTENANCE' : 'MAINTENANCE DU SYSTÈME'}
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 leading-relaxed font-light">
            {lang === 'EN' 
              ? 'Our administrative systems are currently synchronizing database records. Please try accessing the portal again in a few minutes.' 
              : 'Nos serveurs effectuent actuellement une synchronisation de la base de données. Veuillez réessayer dans quelques minutes.'}
          </p>
          <div className="pt-4 text-[10px] font-mono text-slate-400">
            Secure Intranet Corridor • Polaris Logistics Ltd.
          </div>
        </div>
      );
    }

    switch (currentTab) {
      case 'home':
        return (
          <HomeView
            setCurrentTab={setCurrentTab}
            setSelectedServiceId={setSelectedServiceId}
            lang={lang}
            darkMode={darkMode}
          />
        );
      case 'services':
        return (
          <ServicesView
            currentTab={currentTab}
            setCurrentTab={setCurrentTab}
            selectedServiceId={selectedServiceId}
            setSelectedServiceId={setSelectedServiceId}
            lang={lang}
            darkMode={darkMode}
            services={SERVICES_DATA}
            setQuoteShipmentType={setQuoteShipmentType}
          />
        );
      case 'about':
        return (
          <AboutView
            setCurrentTab={setCurrentTab}
            lang={lang}
            darkMode={darkMode}
          />
        );
      case 'careers':
        return (
          <CareersView
            setCurrentTab={setCurrentTab}
            lang={lang}
            darkMode={darkMode}
          />
        );
      case 'news':
        return (
          <NewsView
            setCurrentTab={setCurrentTab}
            lang={lang}
            darkMode={darkMode}
          />
        );
      case 'contact':
        return (
          <ContactView
            setCurrentTab={setCurrentTab}
            lang={lang}
            darkMode={darkMode}
          />
        );
      case 'quote':
        return (
          <QuoteView
            setCurrentTab={setCurrentTab}
            lang={lang}
            darkMode={darkMode}
            preSelectedShipmentType={quoteShipmentType}
          />
        );
      case 'tracking':
        return (
          <TrackingView
            setCurrentTab={setCurrentTab}
            lang={lang}
            darkMode={darkMode}
          />
        );
      case 'admin':
        return (
          <AdminView
            lang={lang}
            darkMode={darkMode}
          />
        );
      default:
        return (
          <HomeView
            setCurrentTab={setCurrentTab}
            setSelectedServiceId={setSelectedServiceId}
            lang={lang}
            darkMode={darkMode}
          />
        );
    }
  };

  return (
    <div className={`min-h-screen flex flex-col font-sans transition-colors duration-300 ${
      darkMode ? 'bg-[#030712] text-slate-100' : 'bg-slate-50 text-slate-900'
    }`}>
      {/* Emergency Global Alert Broadcast Banner */}
      {emergencyBanner && (
        <div className="w-full bg-brand-red text-white py-2 px-4 text-center font-mono text-xs font-bold flex items-center justify-center gap-2 animate-pulse z-50">
          <ShieldAlert className="w-4 h-4" />
          <span>{emergencyBanner}</span>
        </div>
      )}

      {/* Main Corporate Header */}
      <Header
        currentTab={currentTab}
        setCurrentTab={setCurrentTab}
        setSelectedServiceId={setSelectedServiceId}
        lang={lang}
        setLang={setLang}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        onSearchSelect={handleSearchSelect}
        services={SERVICES_DATA}
      />

      {/* Main Dynamic Viewport */}
      <main className={`flex-grow ${currentTab === 'home' ? 'pt-0' : 'pt-8'}`}>
        {renderActiveView()}
      </main>

      {/* Corporate Footer */}
      <Footer
        currentTab={currentTab}
        setCurrentTab={setCurrentTab}
        lang={lang}
        darkMode={darkMode}
      />

      {/* Elegant Floating Scroll-To-Top Button */}
      <button
        onClick={scrollToTop}
        className={`fixed bottom-6 right-6 p-3.5 rounded-full bg-brand-red text-white shadow-xl shadow-brand-red/20 z-50 transition-all duration-300 hover:bg-brand-red-hover hover:scale-110 active:scale-95 border border-white/10 ${
          showScrollTop ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
        aria-label="Scroll to top"
      >
        <ArrowUp className="w-5 h-5" />
      </button>
    </div>
  );
}
