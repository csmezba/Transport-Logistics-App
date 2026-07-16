import React, { useState, useEffect } from 'react';
import { Truck, Package, Globe, ShieldAlert, Thermometer, Warehouse, FlameKindling, Network, Briefcase, ChevronRight, CheckCircle, ArrowRight, X } from 'lucide-react';
import { Breadcrumb, SectionHeader, GlassCard } from './UIComponents';
import { ServiceItem } from '../types';

interface ServicesViewProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  selectedServiceId: string | null;
  setSelectedServiceId: (id: string | null) => void;
  lang: 'EN' | 'FR';
  darkMode: boolean;
  services: ServiceItem[];
  setQuoteShipmentType: (type: string) => void;
}

export default function ServicesView({
  currentTab,
  setCurrentTab,
  selectedServiceId,
  setSelectedServiceId,
  lang,
  darkMode,
  services,
  setQuoteShipmentType,
}: ServicesViewProps) {
  const [activeCategory, setActiveCategory] = useState<'all' | 'transportation' | 'warehousing' | 'logistics'>('all');
  const [activeDetailService, setActiveDetailService] = useState<ServiceItem | null>(null);

  useEffect(() => {
    if (selectedServiceId) {
      const match = services.find(s => s.id === selectedServiceId);
      if (match) {
        setActiveDetailService(match);
      }
    }
  }, [selectedServiceId, services]);

  const breadcrumbPaths = [
    { label: lang === 'EN' ? 'HOME' : 'ACCUEIL', tab: 'home' },
    { label: lang === 'EN' ? 'OUR COMMERCIAL PORTFOLIO' : 'NOS CAPACITÉS COMMERCIALES', tab: 'services' }
  ];

  const categories = [
    { id: 'all', label: lang === 'EN' ? 'All Operations' : 'Toutes les opérations' },
    { id: 'transportation', label: lang === 'EN' ? 'Fleet & Transportation' : 'Flotte & Transport' },
    { id: 'warehousing', label: lang === 'EN' ? 'Class-A Warehousing' : 'Entreposage Classe-A' },
    { id: 'logistics', label: lang === 'EN' ? '3PL & Supply Chain' : 'Logistique & 3PL' }
  ];

  const filteredServices = activeCategory === 'all'
    ? services
    : services.filter(s => s.category === activeCategory);

  const getServiceIcon = (iconName: string) => {
    switch (iconName) {
      case 'Truck': return <Truck className="w-6 h-6" />;
      case 'PackageSearch': return <Package className="w-6 h-6" />;
      case 'Globe': return <Globe className="w-6 h-6" />;
      case 'ThermometerSnowflake': return <Thermometer className="w-6 h-6" />;
      case 'ShieldAlert': return <ShieldAlert className="w-6 h-6" />;
      case 'Warehouse': return <Warehouse className="w-6 h-6" />;
      case 'FlameKindling': return <FlameKindling className="w-6 h-6" />;
      case 'Network': return <Network className="w-6 h-6" />;
      case 'Briefcase': return <Briefcase className="w-6 h-6" />;
      default: return <Truck className="w-6 h-6" />;
    }
  };

  const handleCardClick = (service: ServiceItem) => {
    setActiveDetailService(service);
    setSelectedServiceId(service.id);
  };

  const handleCloseModal = () => {
    setActiveDetailService(null);
    setSelectedServiceId(null);
  };

  const handleQuoteRedirect = (serviceTitle: string) => {
    setQuoteShipmentType(serviceTitle);
    setCurrentTab('quote');
    handleCloseModal();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24 text-left">
      <Breadcrumb paths={breadcrumbPaths} onNavigate={setCurrentTab} darkMode={darkMode} />
      
      <SectionHeader
        badge={lang === 'EN' ? 'OUR COMPLETE SERVICE PORTFOLIO' : 'NOS PORTFOLIO DE SERVICES'}
        title={lang === 'EN' ? 'ELITE CO-ORDINATED SUPPLY PIPELINES' : 'DES PIPELINES LOGISTIQUES DE PREMIER ORDRE'}
        subtitle={lang === 'EN'
          ? 'Browse our modern commercial divisions, managing heavy dry vans, temperature-controlled reefers, and high-density warehouses with certified security.'
          : 'Découvrez nos divisions commerciales, gérant des remorques sèches, des unités frigorifiques et des entrepôts de classe A.'}
        darkMode={darkMode}
      />

      {/* Category filter tabs */}
      <div className="flex flex-wrap gap-2 mb-12 border-b border-slate-200 dark:border-slate-800 pb-4">
        {categories.map(cat => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id as any)}
            className={`px-5 py-2.5 rounded-lg font-mono text-xs font-bold uppercase transition ${
              activeCategory === cat.id
                ? 'bg-brand-red text-white shadow shadow-brand-red/10'
                : 'text-slate-500 hover:text-slate-900 dark:hover:text-white bg-slate-100 dark:bg-slate-900/60'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Services Grid layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 animate-fade-in">
        {filteredServices.map(service => (
          <div
            key={service.id}
            onClick={() => handleCardClick(service)}
            className={`group rounded-xl border p-6 flex flex-col justify-between min-h-[300px] cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:scale-[1.02] active:scale-[0.98] hover:shadow-xl hover:border-brand-red/35 ${
              darkMode 
                ? 'bg-slate-900/40 border-slate-850 text-white' 
                : 'bg-white border-slate-200/70 shadow-sm'
            }`}
          >
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-lg flex items-center justify-center text-brand-red bg-brand-red/10 border border-brand-red/25">
                {getServiceIcon(service.icon)}
              </div>
              <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white group-hover:text-brand-red transition leading-snug">
                {service.title}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-light">
                {service.shortDesc}
              </p>
            </div>
            
            <div className="mt-6 flex items-center justify-between text-xs font-mono font-bold text-brand-red">
              <span className="uppercase tracking-widest text-[10px] text-slate-400 font-normal">
                // {service.category}
              </span>
              <span className="flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                {lang === 'EN' ? 'INSPECT SPECS' : 'VOIR LES SPÉCS'}
                <ChevronRight className="w-4 h-4" />
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Detailed Modal Popover Overlay */}
      {activeDetailService && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div 
            className={`w-full max-w-4xl rounded-2xl shadow-2xl overflow-hidden text-left relative animate-scale-up ${
              darkMode ? 'bg-slate-900 border border-slate-800 text-white' : 'bg-white text-slate-900'
            }`}
          >
            {/* Header banner image */}
            <div className="relative h-48 sm:h-64 bg-slate-950">
              <img 
                src={activeDetailService.image} 
                alt={activeDetailService.title} 
                className="w-full h-full object-cover opacity-80"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
              
              {/* Close Button */}
              <button 
                onClick={handleCloseModal}
                className="absolute top-4 right-4 bg-slate-950/75 text-white hover:text-brand-red p-2.5 rounded-full transition-transform active:scale-95 border border-slate-800"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="absolute bottom-6 left-6 right-6">
                <span className="inline-block bg-brand-red text-white font-mono text-[9px] font-black tracking-widest uppercase px-2.5 py-1 rounded mb-2">
                  // {activeDetailService.category} DIVISION
                </span>
                <h2 className="font-display font-black text-xl sm:text-3xl text-white leading-none uppercase">
                  {activeDetailService.title}
                </h2>
              </div>
            </div>

            {/* Modal Body detail info */}
            <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
              
              {/* Left Column long text and spec features */}
              <div className="lg:col-span-7 space-y-6">
                <div>
                  <h4 className="font-mono text-[10px] text-brand-red font-extrabold tracking-widest uppercase mb-2">// CAPABILITY MATRIX</h4>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-light">
                    {activeDetailService.longDesc}
                  </p>
                </div>

                <div className="space-y-3">
                  <h4 className="font-mono text-[10px] text-brand-red font-extrabold tracking-widest uppercase">// DIVISION SPECIFICATIONS</h4>
                  <ul className="grid grid-cols-1 gap-2.5">
                    {activeDetailService.features.map((feat, i) => (
                      <li key={i} className="flex gap-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                        <CheckCircle className="w-4 h-4 text-brand-red shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Right Column Action card */}
              <div className="lg:col-span-5 bg-slate-950 text-white rounded-xl p-6 flex flex-col justify-between border border-slate-800 shadow">
                <div className="space-y-4">
                  <h4 className="font-mono text-[9px] text-brand-red font-black tracking-widest uppercase">// REAL-TIME COMMERCIAL BOOKING</h4>
                  <h3 className="font-display font-bold text-lg">PROVISION RATE SCHEDULE</h3>
                  <p className="text-[11px] text-slate-400 leading-relaxed font-light">
                    Establish recurring lane capacities, secure temperature-monitored dry reefers, or audit your network density. Our corporate quote engine returns competitive spot rates immediately.
                  </p>
                </div>

                <div className="mt-8 space-y-3">
                  <button
                    onClick={() => handleQuoteRedirect(activeDetailService.title)}
                    className="w-full bg-brand-red hover:bg-brand-red-hover text-white font-display font-black text-xs tracking-wider uppercase py-3.5 rounded-lg transition-all active:scale-95 flex items-center justify-center gap-2 shadow shadow-brand-red/10"
                  >
                    <span>REQUEST RATES NOW</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <p className="text-center text-[10px] font-mono text-slate-500 leading-none">
                    Certified C-TPAT & PIP trans-border logistics guarantee.
                  </p>
                </div>
              </div>

            </div>
          </div>
        </div>
      )}

    </div>
  );
}
