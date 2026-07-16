import React, { useState, useEffect } from 'react';
import { Search, Globe, Moon, Sun, Menu, X, ChevronDown, Phone, Mail, Clock, ArrowRight, ShieldCheck, Truck, MapPin, ThermometerSnowflake, CheckCircle2 } from 'lucide-react';
import { ServiceItem } from '../types';

interface HeaderProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  setSelectedServiceId: (id: string | null) => void;
  lang: 'EN' | 'FR';
  setLang: (lang: 'EN' | 'FR') => void;
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
  onSearchSelect: (tab: string, serviceId?: string) => void;
  services: ServiceItem[];
}

export default function Header({
  currentTab,
  setCurrentTab,
  setSelectedServiceId,
  lang,
  setLang,
  darkMode,
  setDarkMode,
  onSearchSelect,
  services,
}: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<{ label: string; tab: string; serviceId?: string; type: string }[]>([]);

  // Express Tracking States
  const [trackingId, setTrackingId] = useState('');
  const [trackingModalOpen, setTrackingModalOpen] = useState(false);
  const [trackingResult, setTrackingResult] = useState<any>(null);
  const [trackingLoading, setTrackingLoading] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Handle Global Search
  useEffect(() => {
    if (!searchQuery.trim()) {
      setSearchResults([]);
      return;
    }
    const q = searchQuery.toLowerCase();
    const results: typeof searchResults = [];

    // Search Services
    services.forEach(s => {
      if (s.title.toLowerCase().includes(q) || s.shortDesc.toLowerCase().includes(q)) {
        results.push({
          label: s.title,
          tab: 'services',
          serviceId: s.id,
          type: lang === 'EN' ? 'Service' : 'Service'
        });
      }
    });

    // Static page terms
    const tabs = [
      { label: lang === 'EN' ? 'About Our Fleet & Leadership' : 'À Propos de Notre Flotte', tab: 'about' },
      { label: lang === 'EN' ? 'Career Listings & Drivers Portal' : 'Offres d\'Emploi & Portail Chauffeurs', tab: 'careers' },
      { label: lang === 'EN' ? 'Sustainability & Press Releases' : 'Développement Durable & Communiqués', tab: 'news' },
      { label: lang === 'EN' ? 'Inquiry Form & Location Addresses' : 'Formulaire d\'Enquête & Adresses', tab: 'contact' },
    ];

    tabs.forEach(t => {
      if (t.label.toLowerCase().includes(q)) {
        results.push({
          label: t.label,
          tab: t.tab,
          type: lang === 'EN' ? 'Page' : 'Page'
        });
      }
    });

    setSearchResults(results.slice(0, 5));
  }, [searchQuery, services, lang]);

  const navItems = [
    { id: 'home', label: lang === 'EN' ? 'Home' : 'Accueil' },
    { id: 'services', label: lang === 'EN' ? 'Services' : 'Services', hasSub: true },
    { id: 'about', label: lang === 'EN' ? 'About' : 'À Propos' },
    { id: 'careers', label: lang === 'EN' ? 'Careers' : 'Carrières' },
    { id: 'news', label: lang === 'EN' ? 'News' : 'Nouvelles' },
    { id: 'contact', label: lang === 'EN' ? 'Contact' : 'Contact' },
  ];

  const handleNavClick = (tabId: string) => {
    setCurrentTab(tabId);
    setMobileMenuOpen(false);
    setMegaMenuOpen(false);
    if (tabId !== 'services') {
      setSelectedServiceId(null);
    }
  };

  const handleResultClick = (res: { tab: string; serviceId?: string }) => {
    onSearchSelect(res.tab, res.serviceId);
    setSearchOpen(false);
    setSearchQuery('');
  };

  // Express Tracking Action
  const handleTrack = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!trackingId.trim()) return;

    setTrackingLoading(true);
    setTrackingModalOpen(true);
    setMobileMenuOpen(false);

    try {
      // 1. Check if the entered ID exists in our live database of quote requests
      const res = await fetch('/api/quotes');
      const data = await res.json();
      let matchedQuote = null;

      if (data.success && data.quotes) {
        matchedQuote = data.quotes.find((q: any) => q.id.toLowerCase() === trackingId.trim().toLowerCase());
      }

      // Simulate network latency for corporate feel
      await new Promise((resolve) => setTimeout(resolve, 800));

      if (matchedQuote) {
        setTrackingResult({
          id: matchedQuote.id,
          status: matchedQuote.status === 'Approved' ? 'In Transit' : 'Processing customs clearance',
          origin: matchedQuote.originCity,
          destination: matchedQuote.destinationCity,
          currentLocation: matchedQuote.status === 'Approved' ? 'En-route through Windsor Corridor' : 'Awaiting dispatch approval',
          eta: matchedQuote.status === 'Approved' ? 'Estimated 24h Transit' : 'Pending Scheduling',
          reeferTemp: matchedQuote.shipmentType.toLowerCase().includes('reefer') ? '-18.4°C' : null,
          weight: matchedQuote.weight,
          driver: 'Jean-Pierre Beliveau (C-TPAT Certified Class-1)',
          progress: matchedQuote.status === 'Approved' ? 45 : 15,
        });
      } else {
        // 2. Fallback to high-quality dynamic simulation based on entered code
        // Generate robust simulated records for any custom user query so they never get an empty state
        const hash = trackingId.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
        const progressVal = (hash % 60) + 30; // 30% to 90%
        const isReefer = hash % 2 === 0;

        const simulatedOrigins = ['Montreal Terminal, QC', 'Toronto Hub, ON', 'Halifax Port Gateway, NS'];
        const simulatedDestinations = ['Calgary Gateway, AB', 'Vancouver Gateway, BC', 'Detroit Interstate Hub, MI'];
        const simulatedLocations = ['Thunder Bay Transit point, ON', 'Sudbury Highway Corridor, ON', 'Passing Winnipeg Link, MB'];

        setTrackingResult({
          id: trackingId.toUpperCase(),
          status: 'Active Transit',
          origin: simulatedOrigins[hash % simulatedOrigins.length],
          destination: simulatedDestinations[hash % simulatedDestinations.length],
          currentLocation: simulatedLocations[hash % simulatedLocations.length],
          eta: `July ${20 + (hash % 10)}, 2026`,
          reeferTemp: isReefer ? '-18.1°C (Thermal Log Certified)' : null,
          weight: `${12000 + (hash % 10000)} kg`,
          driver: 'Luc Robitaille (FAST & C-TPAT Bonded Driver)',
          progress: progressVal,
        });
      }
    } catch (err) {
      console.error('Tracking query failed, displaying simulation', err);
    } finally {
      setTrackingLoading(false);
    }
  };

  return (
    <>
      {/* Top Contact & Compliance Bar */}
      <div className={`w-full text-xs transition-all duration-300 ${
        darkMode ? 'bg-slate-950 text-slate-300 border-b border-slate-900' : 'bg-[#0f1e36] text-slate-200'
      } py-2.5 px-4 md:px-8 flex flex-wrap justify-between items-center gap-3`}>
        <div className="flex items-center gap-6 text-slate-300">
          <span className="flex items-center gap-1.5 font-mono">
            <Phone className="w-3.5 h-3.5 text-brand-red" />
            +1 (800) 555-POLARIS (7652)
          </span>
          <span className="hidden sm:flex items-center gap-1.5 font-mono">
            <Clock className="w-3.5 h-3.5 text-brand-red" />
            24/7 Dispatch Control
          </span>
          <span className="hidden md:flex items-center gap-1.5 text-brand-red font-medium">
            <ShieldCheck className="w-4 h-4" />
            C-TPAT & PIP Bonded Carrier
          </span>
        </div>
        
        <div className="flex items-center gap-4">
          {/* Language Switch */}
          <button 
            onClick={() => setLang(lang === 'EN' ? 'FR' : 'EN')} 
            className="flex items-center gap-1 hover:text-brand-red font-mono font-bold uppercase transition"
          >
            <Globe className="w-3.5 h-3.5" />
            {lang === 'EN' ? 'FRANÇAIS' : 'ENGLISH'}
          </button>
          
          <span className="text-slate-500">|</span>

          {/* Theme Toggle */}
          <button 
            onClick={() => setDarkMode(!darkMode)}
            className="p-1 rounded-full hover:bg-slate-800 hover:text-brand-red transition"
            title={lang === 'EN' ? 'Toggle Dark Mode' : 'Basculer le mode sombre'}
          >
            {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Main Navbar */}
      <header className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled 
          ? (darkMode ? 'bg-slate-900/95 border-b border-slate-800 shadow-lg' : 'bg-white/95 border-b border-slate-200 shadow-md') + ' backdrop-blur-md py-3' 
          : (darkMode ? 'bg-slate-950/40 border-b border-transparent' : 'bg-[#0b192c] text-white border-b border-transparent') + ' py-5'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          
          {/* Logo Branding (Left) */}
          <div className="flex items-center justify-start shrink-0">
            <div 
              onClick={() => handleNavClick('home')} 
              className="flex items-center gap-3 cursor-pointer group shrink-0"
            >
              <div className="relative w-10 h-10 bg-gradient-to-br from-brand-red to-blue-900 rounded-lg flex items-center justify-center text-white shadow-md shadow-brand-red/10 group-hover:scale-105 transition-transform duration-300">
                <span className="font-display font-black text-xl tracking-wider">P</span>
                <div className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-brand-red rounded-full animate-ping" />
              </div>
              <div>
                <div className="flex items-center gap-1">
                  <span className={`font-display font-black text-lg tracking-tight uppercase ${
                    scrolled ? (darkMode ? 'text-white' : 'text-slate-900') : 'text-white'
                  }`}>
                    POLARIS
                  </span>
                  <span className="font-display font-light text-lg text-brand-red tracking-tight">
                    TRANSPORT
                  </span>
                </div>
                <p className="text-[9px] tracking-widest font-mono text-brand-red uppercase font-bold">
                  Canada & USA Enterprise Logistics
                </p>
              </div>
            </div>
          </div>

          {/* Desktop Navigation (Center) */}
          <nav className="hidden lg:flex items-center justify-center gap-4 xl:gap-8">
            {navItems.map(item => (
              <div key={item.id} className="relative group">
                {item.hasSub ? (
                  <button
                    onClick={() => {
                      handleNavClick('services');
                      setMegaMenuOpen(!megaMenuOpen);
                    }}
                    onMouseEnter={() => setMegaMenuOpen(true)}
                    className={`flex items-center gap-1 text-[13px] xl:text-sm font-semibold tracking-wide hover:text-brand-red hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer py-2 ${
                      currentTab === item.id 
                        ? 'text-brand-red border-b-2 border-brand-red' 
                        : (scrolled ? (darkMode ? 'text-slate-300' : 'text-slate-700') : 'text-slate-100')
                    }`}
                  >
                    {item.label}
                    <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-300 ${megaMenuOpen ? 'rotate-180' : ''}`} />
                  </button>
                ) : (
                  <button
                    onClick={() => handleNavClick(item.id)}
                    className={`text-[13px] xl:text-sm font-semibold tracking-wide hover:text-brand-red hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer py-2 ${
                      currentTab === item.id 
                        ? 'text-brand-red border-b-2 border-brand-red' 
                        : (scrolled ? (darkMode ? 'text-slate-300' : 'text-slate-700') : 'text-slate-100')
                    }`}
                  >
                    {item.label}
                  </button>
                )}
              </div>
            ))}
          </nav>

          {/* Express Tracking & Request Quote buttons (Right) */}
          <div className="hidden lg:flex items-center justify-end gap-3 xl:gap-4 shrink-0">
            {/* Express Tracking Button */}
            <button
              onClick={() => handleNavClick('tracking')}
              className={`font-display font-bold text-[11px] xl:text-xs tracking-wider uppercase px-4 xl:px-5 py-2.5 xl:py-3 rounded-lg border hover:scale-105 active:scale-95 transition-all duration-300 flex items-center gap-1.5 shrink-0 ${
                currentTab === 'tracking'
                  ? 'bg-brand-red border-brand-red text-white'
                  : (scrolled
                      ? (darkMode ? 'bg-slate-900 border-slate-800 hover:border-slate-700 text-slate-100' : 'bg-slate-100 border-slate-200 hover:bg-slate-200 text-slate-800')
                      : 'bg-white/10 border-white/20 hover:bg-white/20 text-white')
              }`}
            >
              <Truck className="w-3.5 h-3.5 text-brand-red shrink-0" />
              {lang === 'EN' ? 'Express Tracking' : 'Suivi Express'}
            </button>

            {/* Request Quote Button */}
            <button
              onClick={() => handleNavClick('quote')}
              className="bg-brand-red hover:bg-brand-red-hover text-white font-display font-bold text-[11px] xl:text-xs tracking-wider uppercase px-4 xl:px-5 py-2.5 xl:py-3 rounded-lg shadow-md shadow-brand-red/10 hover:shadow-brand-red/20 hover:scale-105 active:scale-95 transition-all duration-300 flex items-center gap-1.5 shrink-0"
            >
              {lang === 'EN' ? 'Request Quote' : 'Demander un taux'}
              <ArrowRight className="w-3 h-3 xl:w-3.5 xl:h-3.5" />
            </button>
          </div>

          {/* Mobile Menu Buttons */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-2 rounded-lg focus:outline-none ${
                scrolled ? (darkMode ? 'text-white hover:bg-slate-800' : 'text-slate-900 hover:bg-slate-100') : 'text-white hover:bg-slate-800/40'
              }`}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>

        {/* Mega Menu Dropdown */}
        {megaMenuOpen && (
          <div 
            onMouseLeave={() => setMegaMenuOpen(false)}
            className={`absolute top-full left-0 w-full border-b shadow-2xl animate-fade-in ${
              darkMode ? 'bg-slate-900 border-slate-800 text-white' : 'bg-white border-slate-200 text-slate-900'
            } hidden lg:block`}
          >
            <div className="max-w-7xl mx-auto px-8 py-8 grid grid-cols-3 gap-8">
              <div>
                <h3 className="font-mono text-xs text-brand-red font-bold tracking-widest uppercase mb-4 border-b pb-1">
                  {lang === 'EN' ? 'Commercial Transportation' : 'Transport Commercial'}
                </h3>
                <ul className="space-y-3">
                  {services.filter(s => s.category === 'transportation').map(s => (
                    <li key={s.id}>
                      <button
                        onClick={() => {
                          handleNavClick('services');
                          setSelectedServiceId(s.id);
                          setMegaMenuOpen(false);
                        }}
                        className="text-left text-sm hover:text-brand-red font-medium flex items-center gap-1 group transition"
                      >
                        <span className="w-1.5 h-1.5 bg-brand-red rounded-full scale-0 group-hover:scale-100 transition-transform duration-200" />
                        {s.title}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div>
                <h3 className="font-mono text-xs text-brand-red font-bold tracking-widest uppercase mb-4 border-b pb-1">
                  {lang === 'EN' ? 'Enterprise Warehousing' : 'Entreposage d\'Entreprise'}
                </h3>
                <ul className="space-y-3">
                  {services.filter(s => s.category === 'warehousing').map(s => (
                    <li key={s.id}>
                      <button
                        onClick={() => {
                          handleNavClick('services');
                          setSelectedServiceId(s.id);
                          setMegaMenuOpen(false);
                        }}
                        className="text-left text-sm hover:text-brand-red font-medium flex items-center gap-1 group transition"
                      >
                        <span className="w-1.5 h-1.5 bg-brand-red rounded-full scale-0 group-hover:scale-100 transition-transform duration-200" />
                        {s.title}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col justify-between bg-slate-950 p-6 rounded-xl text-slate-200">
                <div>
                  <h4 className="font-display font-extrabold text-white text-base mb-2">
                    {lang === 'EN' ? 'Supply Chain Optimization' : 'Optimisation du Supply Chain'}
                  </h4>
                  <p className="text-xs text-slate-400 leading-relaxed mb-4">
                    {lang === 'EN' 
                      ? 'Leverage our class-leading network modeling, C-TPAT cross-border brokerage, and carbon-reduction fleet services.'
                      : 'Profitez de notre modélisation réseau de pointe, de notre courtage frontalier C-TPAT et de nos services de réduction carbone.'}
                  </p>
                </div>
                <button
                  onClick={() => {
                    handleNavClick('services');
                    setSelectedServiceId('supply-chain-consulting');
                    setMegaMenuOpen(false);
                  }}
                  className="text-brand-red hover:text-red-400 font-mono text-xs font-bold flex items-center gap-1 group transition self-start"
                >
                  {lang === 'EN' ? 'Consult Our Advisors' : 'Consultez Nos Conseillers'}
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className={`fixed inset-0 z-50 lg:hidden flex flex-col ${
          darkMode ? 'bg-slate-950 text-white' : 'bg-[#0b192c] text-white'
        } p-6 overflow-y-auto`}>
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-brand-red rounded flex items-center justify-center text-white">
                <span className="font-display font-extrabold text-base">P</span>
              </div>
              <span className="font-display font-bold text-base uppercase">Polaris Navigation</span>
            </div>
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="p-2 text-slate-400 hover:text-white"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Mobile Express Tracking Button */}
          <div className="mb-6">
            <button
              onClick={() => handleNavClick('tracking')}
              className="w-full bg-slate-900 border border-slate-800 text-white font-display font-bold py-3.5 rounded-lg text-sm tracking-wide uppercase transition flex items-center justify-center gap-2"
            >
              <Truck className="w-4 h-4 text-brand-red" />
              {lang === 'EN' ? 'Express Tracking' : 'Suivi Express'}
            </button>
          </div>

          <div className="flex-1 space-y-4">
            <div className="flex flex-col space-y-3">
              {navItems.map(item => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`text-left text-base font-bold tracking-wide py-2 border-b border-slate-800/60 ${
                    currentTab === item.id ? 'text-brand-red font-extrabold' : 'text-slate-300'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <button
                onClick={() => handleNavClick('admin')}
                className={`text-left text-base font-bold tracking-wide py-2 border-b border-slate-800/60 ${
                  currentTab === 'admin' ? 'text-brand-red font-extrabold' : 'text-slate-300'
                }`}
              >
                {lang === 'EN' ? 'Admin Portal' : 'Portail Administrateur'}
              </button>
            </div>
          </div>

          <div className="pt-6 border-t border-slate-850 space-y-4">
            <button
              onClick={() => handleNavClick('quote')}
              className="w-full bg-brand-red hover:bg-brand-red-hover text-white font-display font-bold text-center py-3.5 rounded-lg text-sm tracking-wide uppercase transition"
            >
              {lang === 'EN' ? 'Request Immediate Quote' : 'Demande Immediate de Taux'}
            </button>
            <p className="text-center text-xs text-slate-500 font-mono">
              Polaris Transport & Logistics © 2026
            </p>
          </div>
        </div>
      )}

      {/* Express Tracking Modal Popover */}
      {trackingModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className={`w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden border ${
            darkMode ? 'bg-slate-900 border-slate-800 text-white' : 'bg-white border-slate-200 text-slate-900'
          } animate-scale-up text-left`}>
            
            {/* Modal Header */}
            <div className="p-6 bg-[#0b192c] text-white flex justify-between items-center border-b border-slate-800">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-brand-red/15 rounded-lg flex items-center justify-center text-brand-red border border-brand-red/30">
                  <Truck className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display font-black text-sm uppercase tracking-wide">
                    {lang === 'EN' ? 'EXPRESS TRANSACT DECODER' : 'DÉCODEUR DE SUIVI EXPRESS'}
                  </h3>
                  <p className="text-[10px] font-mono text-slate-400">
                    {lang === 'EN' ? 'Secure Intermodal GPS Query System' : 'Système sécurisé de géolocalisation'}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setTrackingModalOpen(false)}
                className="text-slate-400 hover:text-white p-2 rounded-full hover:bg-slate-800 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 space-y-6">
              {trackingLoading ? (
                <div className="flex flex-col items-center justify-center py-16 gap-3">
                  <div className="w-10 h-10 border-4 border-brand-red border-t-transparent rounded-full animate-spin" />
                  <p className="text-xs font-mono text-slate-400 uppercase tracking-widest">
                    {lang === 'EN' ? 'Connecting to active telemetry grid...' : 'Connexion à la télémétrie active...'}
                  </p>
                </div>
              ) : trackingResult ? (
                <div className="space-y-6 font-mono text-xs">
                  {/* Status Banner */}
                  <div className="flex justify-between items-center p-4 bg-brand-red/10 border border-brand-red/20 rounded-xl">
                    <div>
                      <span className="text-[10px] text-slate-400 block font-mono font-bold uppercase tracking-wider">// SHIPMENT STATUS</span>
                      <span className="text-sm font-bold text-slate-900 dark:text-white uppercase">{trackingResult.status}</span>
                    </div>
                    <div className="text-right">
                      <span className="text-[10px] text-slate-400 block font-mono font-bold uppercase tracking-wider">// UNIT CODE</span>
                      <span className="text-sm font-black text-brand-red">{trackingResult.id}</span>
                    </div>
                  </div>

                  {/* Shipment Details Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-slate-600 dark:text-slate-300">
                    <div className="space-y-1">
                      <span className="text-slate-400 block font-bold">// ROUTING SUMMARY</span>
                      <p className="flex justify-between border-b dark:border-slate-800 pb-1">
                        <span>Origin Node:</span>
                        <span className="font-bold text-slate-900 dark:text-white">{trackingResult.origin}</span>
                      </p>
                      <p className="flex justify-between border-b dark:border-slate-800 pb-1">
                        <span>Destination Node:</span>
                        <span className="font-bold text-slate-900 dark:text-white">{trackingResult.destination}</span>
                      </p>
                    </div>

                    <div className="space-y-1">
                      <span className="text-slate-400 block font-bold">// ACTIVE TELEMETRY</span>
                      <p className="flex justify-between border-b dark:border-slate-800 pb-1">
                        <span>Current Fix:</span>
                        <span className="font-bold text-slate-900 dark:text-white">{trackingResult.currentLocation}</span>
                      </p>
                      <p className="flex justify-between border-b dark:border-slate-800 pb-1">
                        <span>Estimated Arrival:</span>
                        <span className="font-bold text-brand-red">{trackingResult.eta}</span>
                      </p>
                    </div>
                  </div>

                  {/* Progress Line */}
                  <div className="space-y-2">
                    <div className="flex justify-between text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                      <span>ORIGIN DISPATCH</span>
                      <span>ACTIVE TRANSIT ({trackingResult.progress}%)</span>
                      <span>DESTINATION GATEWAY</span>
                    </div>
                    <div className="w-full bg-slate-200 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                      <div 
                        className="bg-brand-red h-full rounded-full transition-all duration-1000" 
                        style={{ width: `${trackingResult.progress}%` }}
                      />
                    </div>
                  </div>

                  {/* Secondary Specs Panel */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-50 dark:bg-slate-950 p-4 rounded-xl border dark:border-slate-800">
                    <div className="space-y-1">
                      <p className="text-slate-500 font-bold block text-[9px] uppercase">// FLEET ASSETS & COMPLIANCE</p>
                      <p className="font-sans text-slate-700 dark:text-slate-300">
                        {trackingResult.driver}
                      </p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-slate-500 font-bold block text-[9px] uppercase">// SPECIAL THERMAL LOGS</p>
                      <div className="flex items-center gap-1.5 font-sans">
                        <span className="inline-block w-2.5 h-2.5 bg-green-500 rounded-full animate-pulse" />
                        <span className="text-slate-700 dark:text-slate-300 font-mono">
                          {trackingResult.reeferTemp ? trackingResult.reeferTemp : 'Dry Cargo Ambient certified'}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-[10px] text-slate-400 justify-center">
                    <ShieldCheck className="w-4 h-4 text-brand-red" />
                    <span>SECURE DIRECT-LINK VERIFIED BY CBSA & SATELLITE DISPATCH</span>
                  </div>
                </div>
              ) : (
                <div className="text-center py-12 text-sm text-slate-500 font-mono">
                  {lang === 'EN' ? 'No active tracking logs registered for this ID.' : 'Aucun journal de suivi pour cet identifiant.'}
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="p-4 bg-slate-50 dark:bg-slate-950 border-t dark:border-slate-850 text-right">
              <button
                onClick={() => setTrackingModalOpen(false)}
                className="px-4 py-2 bg-slate-900 dark:bg-white text-white dark:text-slate-950 hover:bg-slate-800 dark:hover:bg-slate-100 font-mono font-bold text-xs rounded transition"
              >
                {lang === 'EN' ? 'CLOSE PORTAL' : 'FERMER'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Search Overlay Modal */}
      {searchOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-start justify-center pt-24 px-4">
          <div className={`w-full max-w-2xl rounded-xl shadow-2xl p-6 ${
            darkMode ? 'bg-slate-900 border border-slate-800' : 'bg-white border border-slate-200'
          }`}>
            <div className="flex items-center justify-between mb-4 pb-2 border-b border-slate-200 dark:border-slate-800">
              <span className={`font-mono text-xs uppercase font-bold tracking-wider ${
                darkMode ? 'text-brand-red' : 'text-brand-red'
              }`}>
                {lang === 'EN' ? 'Global Enterprise Search' : 'Recherche Globale d\'Entreprise'}
              </span>
              <button 
                onClick={() => setSearchOpen(false)}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative">
              <Search className="absolute left-4 top-4 text-slate-400 w-5 h-5" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={lang === 'EN' ? 'Search services, careers, news, and hubs...' : 'Rechercher des services, carrières, nouvelles, hubs...'}
                className={`w-full pl-12 pr-4 py-3.5 rounded-lg border-2 text-base outline-none focus:ring-2 focus:ring-brand-red/20 transition ${
                  darkMode 
                    ? 'bg-slate-950 border-slate-800 text-white focus:border-brand-red' 
                    : 'bg-slate-50 border-slate-200 focus:border-brand-red'
                }`}
                autoFocus
              />
            </div>

            {/* Results */}
            <div className="mt-4 space-y-2 font-sans">
              {searchResults.length > 0 ? (
                searchResults.map((res, i) => (
                  <button
                    key={i}
                    onClick={() => handleResultClick(res)}
                    className={`w-full text-left p-3.5 rounded-lg flex items-center justify-between transition ${
                      darkMode ? 'hover:bg-slate-800 text-slate-300' : 'hover:bg-slate-50 text-slate-700'
                    }`}
                  >
                    <div>
                      <p className="font-semibold text-sm">{res.label}</p>
                      <span className="text-[10px] uppercase tracking-widest font-mono text-slate-500">{res.type}</span>
                    </div>
                    <ArrowRight className="w-4 h-4 text-brand-red" />
                  </button>
                ))
              ) : searchQuery.trim() ? (
                <p className="text-center py-6 text-sm text-slate-500 font-mono">
                  {lang === 'EN' ? 'No records matching search query' : 'Aucun résultat trouvé'}
                </p>
              ) : (
                <p className="text-xs text-slate-400 py-3 font-mono leading-relaxed">
                  {lang === 'EN' 
                    ? 'Suggestions: "FTL", "Cold Storage", "Driver Jobs", "Sustainability"' 
                    : 'Suggestions: "FTL", "Frigo", "Emploi Chauffeur", "Électrification"'}
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
