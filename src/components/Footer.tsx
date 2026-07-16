import React, { useState } from 'react';
import { Mail, Phone, MapPin, ShieldCheck, ArrowUp, Send, CheckCircle } from 'lucide-react';

interface FooterProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  lang: 'EN' | 'FR';
  darkMode: boolean;
}

export default function Footer({ currentTab, setCurrentTab, lang, darkMode }: FooterProps) {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSuccess, setNewsletterSuccess] = useState(false);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    
    // Simulate successful newsletter subscription
    setNewsletterSuccess(true);
    setNewsletterEmail('');
    setTimeout(() => setNewsletterSuccess(false), 5000);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = {
    services: [
      { id: 'ftl', label: lang === 'EN' ? 'Full Truckload (FTL)' : 'Charge Complète (FTL)' },
      { id: 'ltl', label: lang === 'EN' ? 'Less Than Truckload (LTL)' : 'Charge Partielle (LTL)' },
      { id: 'temperature-controlled', label: lang === 'EN' ? 'Cold Refrigerated reefers' : 'Transport Température Contrôlée' },
      { id: 'warehousing', label: lang === 'EN' ? '3PL Warehousing & Storage' : 'Entreposage 3PL & Distribution' },
      { id: 'supply-chain-consulting', label: lang === 'EN' ? 'Supply Chain Optimization' : 'Optimisation de Réseau' },
    ],
    company: [
      { tab: 'about', label: lang === 'EN' ? 'Our Leadership' : 'Notre Direction' },
      { tab: 'about', label: lang === 'EN' ? 'History & Milestones' : 'Notre Histoire' },
      { tab: 'news', label: lang === 'EN' ? 'Green Fleet & Electric' : 'Flotte Éco-Énergétique' },
      { tab: 'careers', label: lang === 'EN' ? 'Job Listings' : 'Offres d\'Emploi' },
      { tab: 'contact', label: lang === 'EN' ? 'Office Map Locations' : 'Nos Hubs de Transit' },
    ],
    resources: [
      { tab: 'quote', label: lang === 'EN' ? 'Custom Quote Wizard' : 'Calculateur de Taux' },
      { tab: 'about', label: lang === 'EN' ? 'Safety Certifications' : 'Certifications de Sécurité' },
      { tab: 'news', label: lang === 'EN' ? 'Press & Media Center' : 'Espace Presse' },
      { tab: 'admin', label: lang === 'EN' ? 'Enterprise Login' : 'Connexion Admin' },
    ]
  };

  return (
    <footer className={`relative ${
      darkMode ? 'bg-slate-950 text-slate-300 border-t border-slate-900' : 'bg-[#060f1b] text-slate-300'
    } pt-16 pb-8 px-4 sm:px-6 lg:px-8`}>
      
      {/* Floating Back to Top Button */}
      <button
        onClick={scrollToTop}
        className="absolute -top-6 right-8 bg-brand-red hover:bg-brand-red-hover text-white p-3 rounded-full shadow-lg shadow-brand-red/20 hover:scale-105 active:scale-95 transition-all"
        title={lang === 'EN' ? 'Back to Top' : 'Retour en haut'}
      >
        <ArrowUp className="w-5 h-5 stroke-[2.5px]" />
      </button>

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
        
        {/* Brand Column */}
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-gradient-to-br from-brand-red to-blue-900 rounded flex items-center justify-center text-white font-display font-black text-lg">
              P
            </div>
            <div>
              <span className="font-display font-extrabold text-base text-white tracking-tight uppercase">
                POLARIS <span className="text-brand-red font-light">LOGISTICS</span>
              </span>
              <p className="text-[9px] tracking-widest text-slate-400 font-mono">
                CANADA & USA COMMERCIAL CARRIER
              </p>
            </div>
          </div>
          
          <p className="text-xs text-slate-400 leading-relaxed">
            {lang === 'EN' 
              ? 'Serving leading manufacturers, pharmaceuticals, and retail conglomerates across North America with certified safety and carbon-optimized freight infrastructure.'
              : 'Desservant les principaux manufacturiers, distributeurs pharmaceutiques et détaillants d\'Amérique du Nord avec une infrastructure de transport certifiée et décarbonée.'}
          </p>

          <div className="flex flex-wrap gap-2 pt-2">
            <span className="bg-slate-900 text-[10px] text-brand-red font-mono font-bold px-2.5 py-1 rounded border border-slate-800">
              C-TPAT Certified
            </span>
            <span className="bg-slate-900 text-[10px] text-brand-red font-mono font-bold px-2.5 py-1 rounded border border-slate-800">
              PIP Registered
            </span>
            <span className="bg-slate-900 text-[10px] text-brand-red font-mono font-bold px-2.5 py-1 rounded border border-slate-800">
              SmartWay Partner
            </span>
          </div>
        </div>

        {/* Sitemap Columns */}
        <div>
          <h4 className="font-mono text-xs font-bold text-white uppercase tracking-widest mb-4 border-b border-slate-800 pb-2">
            {lang === 'EN' ? 'Our Services' : 'Nos Services'}
          </h4>
          <ul className="space-y-2.5 text-xs">
            {navLinks.services.map((link, i) => (
              <li key={i}>
                <button
                  onClick={() => {
                    setCurrentTab('services');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-brand-red text-slate-400 hover:translate-x-1 transition-all duration-200 text-left"
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-mono text-xs font-bold text-white uppercase tracking-widest mb-4 border-b border-slate-800 pb-2">
            {lang === 'EN' ? 'Corporate' : 'Entreprise'}
          </h4>
          <ul className="space-y-2.5 text-xs">
            {navLinks.company.map((link, i) => (
              <li key={i}>
                <button
                  onClick={() => {
                    setCurrentTab(link.tab);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-brand-red text-slate-400 hover:translate-x-1 transition-all duration-200 text-left"
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Newsletter & Contact Column */}
        <div className="space-y-4">
          <h4 className="font-mono text-xs font-bold text-white uppercase tracking-widest mb-4 border-b border-slate-800 pb-2">
            {lang === 'EN' ? 'Enterprise Dispatch' : 'Abonnement Infolettre'}
          </h4>
          <p className="text-xs text-slate-400">
            {lang === 'EN'
              ? 'Receive certified transport advisory, nearshoring optimization strategies, and seasonal lane capacity alerts.'
              : 'Recevez des conseils de transport certifiés, des stratégies d\'optimisation de réseau et des alertes de capacité.'}
          </p>

          <form onSubmit={handleNewsletterSubmit} className="flex gap-2">
            <input
              type="email"
              required
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              placeholder={lang === 'EN' ? 'Enter corporate email' : 'Adresse courriel corporative'}
              className="bg-slate-900 border border-slate-800 rounded px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-brand-red flex-1"
            />
            <button
              type="submit"
              className="bg-brand-red hover:bg-brand-red-hover text-white p-2 rounded transition active:scale-95 flex items-center justify-center shrink-0"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>

          {newsletterSuccess && (
            <div className="flex items-center gap-1.5 text-xs text-brand-red font-mono">
              <CheckCircle className="w-4 h-4" />
              <span>{lang === 'EN' ? 'Registered for alerts.' : 'Inscrit avec succès.'}</span>
            </div>
          )}

          <div className="space-y-1.5 pt-2 text-xs text-slate-400 font-mono">
            <div className="flex items-center gap-2">
              <Mail className="w-3.5 h-3.5 text-slate-500" />
              <span>ops@polarislogistics.ca</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-3.5 h-3.5 text-slate-500" />
              <span>+1 (514) 555-0198</span>
            </div>
          </div>
        </div>

      </div>

      {/* Compliance / Certification logos footer */}
      <div className="max-w-7xl mx-auto border-t border-slate-900 pt-8 pb-4 flex flex-wrap justify-between items-center gap-6">
        
        {/* Certification Logos (Bespoke Styled Labels) */}
        <div className="flex flex-wrap items-center gap-6 text-[10px] font-mono text-slate-500">
          <span className="flex items-center gap-1 border border-slate-800 px-2 py-0.5 rounded">
            🛡️ FAST CARRIER
          </span>
          <span className="flex items-center gap-1 border border-slate-800 px-2 py-0.5 rounded">
            🍁 CSA LICENSED
          </span>
          <span className="flex items-center gap-1 border border-slate-800 px-2 py-0.5 rounded">
            ❄️ HACCP COMPLIANT
          </span>
          <span className="flex items-center gap-1 border border-slate-800 px-2 py-0.5 rounded">
            ⚡ LEED GOLD WAREHOUSES
          </span>
        </div>

        {/* Legal links */}
        <div className="flex gap-4 text-xs text-slate-500">
          <button 
            onClick={() => {
              setCurrentTab('news');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="hover:text-slate-300 transition"
          >
            {lang === 'EN' ? 'Privacy Policy' : 'Politique de confidentialité'}
          </button>
          <span>•</span>
          <button 
            onClick={() => {
              setCurrentTab('news');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="hover:text-slate-300 transition"
          >
            {lang === 'EN' ? 'Terms & Conditions' : 'Conditions Générales'}
          </button>
        </div>

      </div>

      {/* Copyright branding statement */}
      <div className="max-w-7xl mx-auto pt-4 text-center border-t border-slate-900/30 text-[10px] font-mono text-slate-600">
        <p>
          Polaris Transport, Logistics & Warehousing Solutions Ltd. © 2026. All rights reserved.
        </p>
        <p className="mt-1 text-slate-700">
          Designed and built to premium enterprise grade standards. Registered commercial carrier under US-Canada interstate transport regulations.
        </p>
      </div>

    </footer>
  );
}
