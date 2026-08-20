import React, { useState, useRef, useEffect } from 'react';
import { Truck, ArrowRight, ShieldCheck, Cpu, Zap, Leaf, Award, ChevronDown, ChevronRight, Play, Users, Landmark, MapPin, Building, Phone, Mail, Calendar, TrendingUp, Shield, BadgeCheck, Eye, Warehouse, Snowflake } from 'lucide-react';
import { MetricCounter, SectionHeader, GlassCard } from './UIComponents';
import { OFFICE_LOCATIONS, FAQS_DATA } from '../data';

interface HomeViewProps {
  setCurrentTab: (tab: string) => void;
  setSelectedServiceId: (id: string | null) => void;
  lang: 'EN' | 'FR';
  darkMode: boolean;
}

export default function HomeView({
  setCurrentTab,
  setSelectedServiceId,
  lang,
  darkMode
}: HomeViewProps) {
  const [activeFAQ, setActiveFAQ] = useState<number | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.defaultMuted = true;
      videoRef.current.muted = true;
      const playPromise = videoRef.current.play();
      if (playPromise !== undefined) {
        playPromise.catch((err) => {
          console.warn("Autoplay prevented or video playback error:", err);
        });
      }
    }
  }, []);

  const stats = [
    { value: 1420, prefix: '', suffix: '+', label: lang === 'EN' ? 'Professional Tractors' : 'Tracteurs Professionnels' },
    { value: 1500000, prefix: '', suffix: ' sq.ft.', label: lang === 'EN' ? 'Smart Warehousing' : 'Entreposage Intelligent' },
    { value: 994, prefix: '', suffix: '%', label: lang === 'EN' ? 'On-Time Dispatch Rate' : 'Taux d\'Expédition à Temps' },
    { value: 542900, prefix: '', suffix: ' kg', label: lang === 'EN' ? 'CO2 Emissions Mitigated' : 'Émissions de CO2 Évitées' }
  ];

  const industries = [
    { name: lang === 'EN' ? 'Automotive & JIT' : 'Automobile & JIT', desc: lang === 'EN' ? 'Sequenced parts distribution matching rigorous zero-delay assembly lines.' : 'Distribution de pièces séquencées conforme aux lignes d\'assemblage sans délai.', icon: '🚗' },
    { name: lang === 'EN' ? 'Food & Cold Chain' : 'Alimentaire & Chaîne Froid', desc: lang === 'EN' ? 'HACCP-compliant climate control protecting fresh produce and frozen grids.' : 'Contrôle climatique conforme HACCP protégeant les produits frais et congelés.', icon: '❄️' },
    { name: lang === 'EN' ? 'Life Sciences & Pharma' : 'Sciences de la Vie & Pharma', desc: lang === 'EN' ? 'Insulated distribution complying with Health Canada cold room frameworks.' : 'Distribution isolée conforme aux normes de Santé Canada.', icon: '💊' },
    { name: lang === 'EN' ? 'Industrial Heavy Haul' : 'Industriel & Charge Lourde', desc: lang === 'EN' ? 'Specialized step-decks and permit handling for energy and mining sectors.' : 'Équipements spécialisés et gestion des permis pour l\'énergie et les mines.', icon: '⚙️' },
    { name: lang === 'EN' ? 'Retail & Consumer Goods' : 'Détail & Biens de Consommation', desc: lang === 'EN' ? 'High-density warehousing matching regional multi-dock cross-docking.' : 'Entreposage haute densité combiné au cross-docking régional multi-quais.', icon: '📦' }
  ];

  const corePillars = [
    {
      title: lang === 'EN' ? 'Safety First Mandate' : 'La Sécurité d\'Abord',
      desc: lang === 'EN' ? 'Our zero-accident safety roadmap integrates advanced commercial collision mitigation and continuous driver fatigue monitoring.' : 'Notre plan de sécurité intègre l\'atténuation des collisions et le suivi de la fatigue des conducteurs.',
      icon: <ShieldCheck className="w-8 h-8 text-brand-red" />
    },
    {
      title: lang === 'EN' ? 'AI Logistic Pipelines' : 'Réseau Optimisé par l\'IA',
      desc: lang === 'EN' ? 'We deploy machine-learning dispatch algorithms to forecast lane congestion, rationalizing route densities to save transit fuel.' : 'Nous déployons des algorithmes de répartition par IA pour prévoir la congestion des voies.',
      icon: <Cpu className="w-8 h-8 text-blue-500" />
    },
    {
      title: lang === 'EN' ? 'Decarbonized Corridor' : 'Flotte Électrifiée',
      desc: lang === 'EN' ? 'From all-electric shunts to heavy zero-emissions corridor tractors, we are actively cutting tailpipe metrics from North American freight.' : 'Des tracteurs de cour électriques aux camions lourds à zéro émission.',
      icon: <Leaf className="w-8 h-8 text-brand-red" />
    }
  ];

  const partners = [
    'Toyota Canada', 'Sobeys Group', 'Pfizer Logistics', 'Maple Leaf Foods', 'Bombardier', 'Walmart Canada'
  ];

  const handleServiceCardClick = (serviceId: string) => {
    setCurrentTab('services');
    setSelectedServiceId(serviceId);
  };

  return (
    <div className="pb-20">

      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex flex-col justify-between overflow-hidden bg-slate-950 text-white pt-20 pb-16 px-4 sm:px-6 lg:px-8">
        {/* Background Cinematic Canadian Logistics Video Loop */}
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          defaultMuted
          playsInline
          preload="auto"
          className="absolute inset-0 w-full h-full object-cover opacity-90 pointer-events-none z-0 filter brightness-[0.55] saturate-[0.85]"
        >
          <source src="/video.mp4" type="video/mp4" />
          Your browser does not support HTML5 video.
        </video>

        {/* Background Overlay Graphic & Gradient Shading for high text contrast */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/80 via-slate-950/40 to-transparent z-1 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/50 via-transparent to-slate-950/70 z-1 pointer-events-none" />

        <div className="absolute inset-0 opacity-15 z-1">
          <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />
          <div className="absolute -top-40 -left-40 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl animate-pulse" />
          <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-brand-red/10 rounded-full blur-3xl animate-pulse" />
        </div>

        {/* Left Aligned Content Container */}
        <div className="relative w-full max-w-7xl mx-auto z-10 flex flex-col justify-center flex-grow py-8">
          <div className="max-w-4xl text-left space-y-5 animate-fade-in">
            {/* Red Bullet line pre-heading */}
            <div className="flex items-center gap-3 font-mono text-xs text-slate-300 font-bold uppercase tracking-widest">
              <div className="flex items-center gap-1.5">
                <span className="w-8 h-[2px] bg-brand-red rounded-full inline-block" />
                <span className="w-2.5 h-2.5 bg-brand-red rounded-full animate-pulse inline-block" />
              </div>
              {lang === 'EN' ? 'CANADA & USA ENTERPRISE LOGISTICS' : 'LOGISTIQUE D\'ENTREPRISE CANADA & USA'}
            </div>

            {/* Bold left-aligned Title matching visual design - Medium sized font */}
            <h1 className="font-display font-black text-2xl sm:text-3xl lg:text-4xl xl:text-5xl leading-tight tracking-tight text-white uppercase">
              {lang === 'EN' ? (
                <>
                  Reliable Transportation <br />
                  & Supply Chain Solutions <br />
                  <span className="text-brand-red">Across North America.</span>
                </>
              ) : (
                <>
                  Transport Fiable & <br />
                  Solutions Logistiques <br />
                  <span className="text-brand-red">À Travers l\'Amérique du Nord.</span>
                </>
              )}
            </h1>

            {/* Left Aligned Subtitle */}
            <p className="text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed font-semibold">
              {lang === 'EN'
                ? 'We move your business forward with secure, technology-driven logistics, cross-border expertise, and unmatched reliability.'
                : 'Nous faisons progresser votre entreprise grâce à une logistique sécurisée, technologique, transfrontalière et fiable.'}
            </p>

            {/* Left Aligned Buttons */}
            <div className="flex flex-wrap gap-4 pt-2">
              <button
                onClick={() => setCurrentTab('quote')}
                className="bg-brand-red hover:bg-brand-red-hover text-white font-display font-bold text-xs tracking-wider uppercase px-8 py-4 rounded-lg flex items-center gap-2 shadow-lg shadow-brand-red/20 active:scale-95 transition-all"
              >
                {lang === 'EN' ? 'REQUEST A QUOTE' : 'DEMANDER UNE SOUMISSION'}
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => setCurrentTab('tracking')}
                className="bg-transparent hover:bg-white/10 text-white font-display font-bold text-xs tracking-wider uppercase px-8 py-4 rounded-lg border border-white/30 hover:border-white/50 active:scale-95 transition-all flex items-center gap-2"
              >
                <Truck className="w-4 h-4 text-brand-red" />
                {lang === 'EN' ? 'EXPRESS TRACING' : 'SUIVI EXPRESS'}
              </button>
            </div>

            {/* Left Aligned Compliance Badges with icons */}
            <div className="flex flex-wrap items-center gap-y-4 gap-x-6 sm:gap-x-8 pt-6 border-t border-white/10 text-[10px] font-mono text-slate-300">
              <span className="flex items-center gap-2"><Shield className="w-4 h-4 text-brand-red shrink-0" /> C-TPAT CERTIFIED</span>
              <span className="flex items-center gap-2"><ShieldCheck className="w-4 h-4 text-brand-red shrink-0" /> HACCP CERTIFIED</span>
              <span className="flex items-center gap-2"><ShieldCheck className="w-4 h-4 text-brand-red shrink-0" /> SMARTWAY PARTNER</span>
              <span className="flex items-center gap-2"><Award className="w-4 h-4 text-brand-red shrink-0" /> ISO 9001 CERTIFIED</span>
              <span className="flex items-center gap-2"><BadgeCheck className="w-4 h-4 text-brand-red shrink-0" /> CSA APPROVED</span>
            </div>
          </div>
        </div>

        {/* Floating Stats Glassmorphism Panel spanning full width layout gracefully */}
        <div className="relative w-full max-w-7xl mx-auto z-10 mt-8 mb-6 px-4">
          <div className="bg-slate-900/40 backdrop-blur-md border border-white/10 rounded-2xl p-5 sm:p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 text-left">

            {/* Stat 1 */}
            <div className="flex items-center gap-4">
              <Calendar className="w-10 h-10 text-brand-red shrink-0" strokeWidth={1.5} />
              <div>
                <div className="text-white font-display font-black text-2xl sm:text-3xl tracking-tight leading-none">
                  <MetricCounter value={25} suffix="+" />
                </div>
                <p className="text-slate-400 text-[10px] sm:text-xs font-semibold leading-tight mt-1">
                  {lang === 'EN' ? 'Years of Excellence' : "Années d'Excellence"}
                </p>
              </div>
            </div>

            {/* Stat 2 */}
            <div className="flex items-center gap-4 lg:border-l lg:border-white/10 lg:pl-6">
              <Truck className="w-10 h-10 text-brand-red shrink-0" strokeWidth={1.5} />
              <div>
                <div className="text-white font-display font-black text-2xl sm:text-3xl tracking-tight leading-none">
                  <MetricCounter value={1500} suffix="+" />
                </div>
                <p className="text-slate-400 text-[10px] sm:text-xs font-semibold leading-tight mt-1">
                  {lang === 'EN' ? 'Modern Fleet' : 'Flotte Moderne'}
                </p>
              </div>
            </div>

            {/* Stat 3 */}
            <div className="flex items-center gap-4 lg:border-l lg:border-white/10 lg:pl-6">
              <TrendingUp className="w-10 h-10 text-brand-red shrink-0" strokeWidth={1.5} />
              <div>
                <div className="text-white font-display font-black text-2xl sm:text-3xl tracking-tight leading-none">
                  <MetricCounter value={10} suffix="k+" />
                </div>
                <p className="text-slate-400 text-[10px] sm:text-xs font-semibold leading-tight mt-1">
                  {lang === 'EN' ? 'Shipments Handled' : 'Expéditions Gérées'}
                </p>
              </div>
            </div>

            {/* Stat 4 */}
            <div className="flex items-center gap-4 lg:border-l lg:border-white/10 lg:pl-6">
              <Users className="w-10 h-10 text-brand-red shrink-0" strokeWidth={1.5} />
              <div>
                <div className="text-white font-display font-black text-2xl sm:text-3xl tracking-tight leading-none">
                  <MetricCounter value={500} suffix="+" />
                </div>
                <p className="text-slate-400 text-[10px] sm:text-xs font-semibold leading-tight mt-1">
                  {lang === 'EN' ? 'Active Partners' : 'Partenaires Actifs'}
                </p>
              </div>
            </div>

            {/* Stat 5 */}
            <div className="flex items-center gap-4 lg:border-l lg:border-white/10 lg:pl-6">
              <BadgeCheck className="w-10 h-10 text-brand-red shrink-0" strokeWidth={1.5} />
              <div>
                <div className="text-white font-display font-black text-2xl sm:text-3xl tracking-tight leading-none">
                  <MetricCounter value={99.4} suffix="%" decimals={1} />
                </div>
                <p className="text-slate-400 text-[10px] sm:text-xs font-semibold leading-tight mt-1">
                  {lang === 'EN' ? 'On-Time Delivery' : 'Livraison à Temps'}
                </p>
              </div>
            </div>

          </div>
        </div>

        {/* Curved Wave Bottom Divider with organic down-up-down-up pattern */}
        <div className="absolute bottom-0 left-0 right-0 w-full overflow-hidden leading-none z-10 pointer-events-none">
          <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-full h-[30px] sm:h-[45px] text-white dark:text-[#030712] fill-current">
            <path d="M0,90 C150,110 200,20 400,35 C600,50 650,105 800,95 C950,85 1050,25 1200,40 L1200,120 L0,120 Z"></path>
          </svg>
        </div>
      </section>

      {/* Corporate Leaders Trust Bar (Sits directly underneath curve) */}
      <section className="bg-white dark:bg-[#030712] border-b border-slate-100 dark:border-slate-900/60 py-12 px-4 sm:px-6 lg:px-8 relative z-20">
        <div className="max-w-7xl mx-auto text-center space-y-8">
          <h4 className="text-[10px] sm:text-xs font-mono font-bold uppercase tracking-[0.25em] text-slate-400 dark:text-slate-500">
            {lang === 'EN' ? 'TRUSTED BY INDUSTRY LEADERS' : 'RECONNU PAR LES CHEFS DE FILE DE L\'INDUSTRIE'}
          </h4>

          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12 lg:gap-16 opacity-75 dark:opacity-90">
            {/* Walmart Logo */}
            <div className="flex items-center gap-1 grayscale hover:grayscale-0 transition-all duration-300">
              <span className="font-sans font-black text-lg sm:text-xl tracking-tight text-slate-700 dark:text-slate-300">Walmart</span>
              <span className="text-amber-500 font-bold text-lg">✳</span>
            </div>

            {/* Costco Wholesale */}
            <div className="flex flex-col items-center justify-center grayscale hover:grayscale-0 transition-all duration-300">
              <span className="font-sans font-black text-lg sm:text-xl italic tracking-tight text-red-600 dark:text-red-500 leading-none">COSTCO</span>
              <span className="text-[8px] font-mono tracking-widest text-blue-600 dark:text-blue-400 font-bold leading-none">WHOLESALE</span>
            </div>

            {/* Loblaw Companies Limited */}
            <div className="flex flex-col items-start leading-none grayscale hover:grayscale-0 transition-all duration-300">
              <span className="font-sans font-extrabold text-base sm:text-lg tracking-tight text-slate-800 dark:text-slate-200">Loblaw</span>
              <span className="text-[8px] font-mono text-slate-500 uppercase tracking-widest">Companies Limited</span>
            </div>

            {/* Home Depot */}
            <div className="border-2 border-orange-500 px-2 py-0.5 grayscale hover:grayscale-0 transition-all duration-300">
              <span className="font-sans font-black text-xs sm:text-sm tracking-tighter text-orange-500 uppercase leading-none">THE HOME DEPOT</span>
            </div>

            {/* Toyota */}
            <div className="flex items-center gap-2 grayscale hover:grayscale-0 transition-all duration-300">
              <svg className="w-5 h-5 text-slate-700 dark:text-slate-300" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 12 10 10-4.48 10-12S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z" />
              </svg>
              <span className="font-display font-bold text-base sm:text-lg tracking-wider text-slate-800 dark:text-slate-200 uppercase">TOYOTA</span>
            </div>

            {/* Amazon */}
            <div className="flex flex-col items-center grayscale hover:grayscale-0 transition-all duration-300">
              <span className="font-sans font-black text-lg tracking-tight text-slate-800 dark:text-slate-200 leading-none">amazon</span>
              <svg className="w-12 h-3 text-amber-500 -mt-1" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 50 15">
                <path d="M2 3 Q25 15 48 3" strokeLinecap="round" />
                <path d="M44 3 L48 3 L46 7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>

            {/* FedEx */}
            <div className="flex items-baseline grayscale hover:grayscale-0 transition-all duration-300 font-sans font-black text-lg">
              <span className="text-purple-800 dark:text-purple-400">Fed</span>
              <span className="text-orange-500">Ex</span>
              <span className="text-[8px] font-mono font-bold text-slate-400 ml-1">Express</span>
            </div>
          </div>
        </div>
      </section>

      {/* Spaced Subsequent Content */}
      <div className="space-y-24 mt-24">

        {/* Visual Corridor & Track Showcase Section (Built For Performance) */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">

          {/* Custom Section Header exactly matching the reference layout */}
          <div className="text-center space-y-4">
            <div className="inline-flex items-center gap-2 font-mono text-xs text-brand-red font-bold uppercase tracking-widest">
              <span>—</span>
              <span>{lang === 'EN' ? 'BUILT FOR PERFORMANCE' : 'CONÇU POUR LA PERFORMANCE'}</span>
            </div>

            <h2 className="font-display font-black text-3xl sm:text-4xl md:text-5xl text-slate-900 dark:text-white uppercase tracking-tight leading-tight max-w-4xl mx-auto">
              {lang === 'EN' ? (
                <>
                  MOVING NORTH AMERICA <br />
                  WITH <span className="text-brand-red">PRECISION.</span>
                </>
              ) : (
                <>
                  S'IMPOSER EN AMÉRIQUE DU NORD <br />
                  AVEC <span className="text-brand-red">PRÉCISION.</span>
                </>
              )}
            </h2>

            <p className="text-sm text-slate-500 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed font-semibold">
              {lang === 'EN'
                ? 'Integrated transportation and logistics solutions designed to keep your business moving.'
                : 'Solutions de transport et de logistique intégrées conçues pour assurer la continuité de vos activités.'}
            </p>

            <div className="w-16 h-[2px] bg-brand-red mx-auto mt-2" />
          </div>

          {/* Bento Grid layout as shown in the screenshot */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-4">

            {/* Card 1: Large Cross-Border Freight Solutions Card (Left) */}
            <div className="lg:col-span-8 group relative rounded-2xl overflow-hidden border border-slate-200/50 dark:border-slate-850/80 shadow-xl h-[480px] transition-all duration-300 hover:scale-[1.015] hover:shadow-2xl flex flex-col justify-between p-8 bg-slate-950">
              {/* Background image under maps & trucks */}
              <img
                src="https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&q=80&w=1200"
                alt="Cross-Border Semi-Truck Track"
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 filter brightness-[0.4] saturate-110 pointer-events-none z-0"
                referrerPolicy="no-referrer"
              />

              {/* Overlaid dark gradients for beautiful high text contrast */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent pointer-events-none z-1" />
              <div className="absolute inset-0 bg-gradient-to-r from-slate-950/70 via-transparent to-transparent pointer-events-none z-1" />

              {/* Simulated Live Route Overlay on the background */}
              <div className="absolute inset-0 z-1 pointer-events-none opacity-45">
                {/* Connected Dots */}
                <div className="absolute top-[20%] left-[25%] flex flex-col items-center">
                  <span className="w-2 h-2 bg-brand-red rounded-full animate-pulse" />
                  <span className="font-mono text-[9px] text-slate-300 font-bold uppercase tracking-wider mt-1">Vancouver</span>
                </div>
                <div className="absolute top-[35%] left-[70%] flex flex-col items-center">
                  <span className="w-2 h-2 bg-brand-red rounded-full animate-pulse" />
                  <span className="font-mono text-[9px] text-slate-300 font-bold uppercase tracking-wider mt-1">Toronto</span>
                </div>
                <div className="absolute top-[48%] left-[62%] flex flex-col items-center">
                  <span className="w-2 h-2 bg-brand-red rounded-full animate-pulse" />
                  <span className="font-mono text-[9px] text-slate-300 font-bold uppercase tracking-wider mt-1">Chicago</span>
                </div>
                <div className="absolute top-[60%] left-[45%] flex flex-col items-center">
                  <span className="w-2 h-2 bg-brand-red rounded-full animate-pulse" />
                  <span className="font-mono text-[9px] text-slate-300 font-bold uppercase tracking-wider mt-1">Dallas</span>
                </div>

                {/* Connecting laser routes */}
                <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                  <path d="M 25 20 Q 45 25 70 35 Q 66 42 62 48 Q 53 54 45 60" fill="none" stroke="#c5192d" strokeWidth="0.5" strokeDasharray="1,1" />
                </svg>
              </div>

              {/* Top row of Left Card */}
              <div className="z-10 flex justify-between items-start">
                <span className="inline-flex items-center gap-1.5 bg-black/50 backdrop-blur-md border border-white/10 px-3.5 py-1.5 rounded-full text-[10px] font-mono font-bold tracking-widest text-slate-200">
                  <span className="w-2 h-2 bg-brand-red rounded-full animate-ping" />
                  LIVE NETWORK
                </span>
              </div>

              {/* Bottom Content Area */}
              <div className="z-10 text-left space-y-6">
                <div className="space-y-1">
                  <h3 className="font-display font-black text-3xl sm:text-4xl text-white uppercase tracking-tight">
                    {lang === 'EN' ? 'Cross-Border Freight Solutions' : 'Solutions de Fret Transfrontalier'}
                  </h3>
                  <p className="text-sm font-mono text-brand-red font-bold uppercase tracking-widest">
                    Canada <span className="text-slate-400">•</span> USA <span className="text-slate-400">•</span> Mexico
                  </p>
                </div>

                {/* Bullet list with custom icons */}
                <div className="space-y-3 pt-2 border-t border-white/10 max-w-sm">
                  <div className="flex items-center gap-3">
                    <div className="p-1.5 bg-white/10 rounded-full text-brand-red">
                      <Eye className="w-4 h-4" />
                    </div>
                    <span className="text-xs sm:text-sm font-semibold text-slate-200 uppercase tracking-wider">
                      {lang === 'EN' ? 'Real-time Visibility' : 'Visibilité en temps réel'}
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="p-1.5 bg-white/10 rounded-full text-brand-red">
                      <Shield className="w-4 h-4" />
                    </div>
                    <span className="text-xs sm:text-sm font-semibold text-slate-200 uppercase tracking-wider">
                      {lang === 'EN' ? 'Reliable Capacity' : 'Capacité Fiable'}
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="p-1.5 bg-white/10 rounded-full text-brand-red">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <span className="text-xs sm:text-sm font-semibold text-slate-200 uppercase tracking-wider">
                      {lang === 'EN' ? 'Strategic Coverage' : 'Couverture Stratégique'}
                    </span>
                  </div>
                </div>

                {/* Solid Red Action Button */}
                <div className="pt-2">
                  <button
                    onClick={() => setCurrentTab('services')}
                    className="bg-brand-red hover:bg-brand-red-hover text-white font-display font-bold text-xs tracking-wider uppercase px-6 py-4 rounded-lg flex items-center gap-2.5 transition-all duration-300 hover:scale-105 active:scale-95 shadow-lg shadow-brand-red/20"
                  >
                    {lang === 'EN' ? 'EXPLORE SOLUTIONS' : 'DÉCOUVRIR NOS SOLUTIONS'}
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

            </div>

            {/* Right Column (2 Stacked Bento Cards) */}
            <div className="lg:col-span-4 flex flex-col gap-6">

              {/* Top Right Card: Warehousing & Distribution */}
              <div
                onClick={() => setCurrentTab('services')}
                className="group relative rounded-2xl overflow-hidden border border-slate-200/50 dark:border-slate-850/80 shadow-lg h-[228px] transition-all duration-300 hover:scale-[1.02] hover:-translate-y-1 hover:shadow-xl cursor-pointer flex flex-col justify-between p-6 bg-slate-950"
              >
                <img
                  src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=600"
                  alt="Warehousing Distribution Yard"
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 filter brightness-[0.35] saturate-110 pointer-events-none z-0"
                  referrerPolicy="no-referrer"
                />

                {/* Circular Icon with Warehouse */}
                <div className="z-10">
                  <div className="w-12 h-12 bg-brand-red rounded-full flex items-center justify-center text-white shadow-lg shadow-brand-red/20">
                    <Warehouse className="w-5 h-5" strokeWidth={1.5} />
                  </div>
                </div>

                {/* Text / Footer Area */}
                <div className="z-10 flex items-end justify-between w-full">
                  <div className="text-left space-y-2">
                    <h4 className="font-display font-black text-lg sm:text-xl text-white uppercase tracking-tight leading-snug">
                      {lang === 'EN' ? 'Warehousing &' : 'Entreposage &'} <br />
                      {lang === 'EN' ? 'Distribution' : 'Distribution'}
                    </h4>
                    <div className="w-12 h-[2px] bg-brand-red" />
                  </div>

                  <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white group-hover:bg-brand-red group-hover:border-brand-red group-hover:scale-110 transition-all duration-300">
                    <ChevronRight className="w-5 h-5" />
                  </div>
                </div>
              </div>

              {/* Bottom Right Card: Temperature Controlled */}
              <div
                onClick={() => setCurrentTab('services')}
                className="group relative rounded-2xl overflow-hidden border border-slate-200/50 dark:border-slate-850/80 shadow-lg h-[228px] transition-all duration-300 hover:scale-[1.02] hover:-translate-y-1 hover:shadow-xl cursor-pointer flex flex-col justify-between p-6 bg-slate-950"
              >
                <img
                  src="https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&q=80&w=600"
                  alt="Refrigerated Reefer Truck snowy mountain"
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 filter brightness-[0.35] saturate-110 pointer-events-none z-0"
                  referrerPolicy="no-referrer"
                />

                {/* Circular Icon with Snowflake */}
                <div className="z-10">
                  <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white shadow-lg shadow-blue-600/20">
                    <Snowflake className="w-5 h-5" strokeWidth={1.5} />
                  </div>
                </div>

                {/* Text / Footer Area */}
                <div className="z-10 flex items-end justify-between w-full">
                  <div className="text-left space-y-2">
                    <h4 className="font-display font-black text-lg sm:text-xl text-white uppercase tracking-tight leading-snug">
                      {lang === 'EN' ? 'Temperature' : 'Contrôle de'} <br />
                      {lang === 'EN' ? 'Controlled' : 'Température'}
                    </h4>
                    <div className="w-12 h-[2px] bg-blue-500" />
                  </div>

                  <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white group-hover:bg-blue-600 group-hover:border-blue-600 group-hover:scale-110 transition-all duration-300">
                    <ChevronRight className="w-5 h-5" />
                  </div>
                </div>
              </div>

            </div>

          </div>
        </section>

        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <SectionHeader
            badge="OUR INTEGRATED DISPATCH SERVICES"
            title="END-TO-END SUPPLY PIPELINES"
            subtitle="Explore our core specialized capabilities, operating across primary corridors with absolute compliance."
            centered
            darkMode={darkMode}
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8">

            {/* FTL Card */}
            <div className={`group relative rounded-2xl overflow-hidden border text-left flex flex-col justify-between transition-all duration-500 hover:-translate-y-1.5 hover:shadow-2xl ${darkMode
              ? 'bg-slate-900/65 border-slate-800/80 shadow-[0_4px_30px_rgba(0,0,0,0.4)]'
              : 'bg-white border-slate-200 shadow-[0_4px_24px_rgba(15,23,42,0.04)]'
              }`}>
              {/* Top Image Banner with Gradient Overlay */}
              <div className="h-44 w-full relative overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&q=80&w=600"
                  alt="Commercial Transportation Fleet"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 filter brightness-95 saturate-[0.9]"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent" />

                {/* Floating Badge & Icon */}
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <span className="bg-brand-red text-white text-[9px] font-mono font-bold tracking-widest px-2.5 py-1 rounded-md uppercase">
                  // PRIMARY_CORRIDOR
                  </span>
                  <div className="w-10 h-10 bg-brand-red rounded-xl flex items-center justify-center text-white shadow-lg">
                    <Truck className="w-5 h-5" />
                  </div>
                </div>
              </div>

              {/* Card Content */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div className="space-y-4">
                  <h3 className="font-display font-extrabold text-xl text-slate-900 dark:text-white group-hover:text-brand-red transition-colors duration-300">
                    Commercial Transportation
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-300 leading-relaxed font-normal">
                    Dedicated FTL, dynamic volume consolidated LTL, climate-controlled reefers, and heavy flatbeds servicing all USA-Canada gateway hubs.
                  </p>

                  {/* Micro metrics bar */}
                  <div className="grid grid-cols-2 gap-2 pt-2 pb-1 border-y border-slate-100 dark:border-slate-850">
                    <div>
                      <span className="block text-[8px] font-mono text-slate-400 uppercase tracking-widest">ON-TIME ETA</span>
                      <span className="text-xs font-mono font-black text-slate-800 dark:text-emerald-400">99.8% AUDITED</span>
                    </div>
                    <div>
                      <span className="block text-[8px] font-mono text-slate-400 uppercase tracking-widest">CAPACITY</span>
                      <span className="text-xs font-mono font-black text-slate-800 dark:text-white">COAST-TO-COAST</span>
                    </div>
                  </div>

                  <ul className="text-xs space-y-2 text-slate-600 dark:text-slate-400 font-mono font-medium">
                    <li className="flex items-center gap-2">
                      <span className="text-brand-red font-bold">•</span> Cross-Border Customs Brokerage
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-brand-red font-bold">•</span> Real-Time Smart Telemetry Logs
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-brand-red font-bold">•</span> Bonded & $10M Insured Cargo
                    </li>
                  </ul>
                </div>

                <button
                  onClick={() => handleServiceCardClick('ftl')}
                  className="mt-6 w-full py-2.5 px-4 rounded-xl border border-slate-200 dark:border-slate-800 text-xs text-brand-red font-bold font-mono uppercase flex items-center justify-center gap-2 group/btn transition-all duration-300 hover:bg-brand-red hover:text-white hover:border-brand-red"
                >
                  {lang === 'EN' ? 'VIEW LOGISTICS PORTAL' : 'ACCÉDER AU PORTAIL'}
                  <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1.5 transition-transform" />
                </button>
              </div>
            </div>

            {/* Warehousing Card */}
            <div className={`group relative rounded-2xl overflow-hidden border text-left flex flex-col justify-between transition-all duration-500 hover:-translate-y-1.5 hover:shadow-2xl ${darkMode
              ? 'bg-slate-900/65 border-slate-800/80 shadow-[0_4px_30px_rgba(0,0,0,0.4)]'
              : 'bg-white border-slate-200 shadow-[0_4px_24px_rgba(15,23,42,0.04)]'
              }`}>
              {/* Top Image Banner with Gradient Overlay */}
              <div className="h-44 w-full relative overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=600"
                  alt="Class-A Warehousing"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 filter brightness-95 saturate-[0.9]"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent" />

                {/* Floating Badge & Icon */}
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <span className="bg-blue-600 text-white text-[9px] font-mono font-bold tracking-widest px-2.5 py-1 rounded-md uppercase">
                  // CLIMATE_CONTROLLED
                  </span>
                  <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white shadow-lg">
                    <Warehouse className="w-5 h-5" />
                  </div>
                </div>
              </div>

              {/* Card Content */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div className="space-y-4">
                  <h3 className="font-display font-extrabold text-xl text-slate-900 dark:text-white group-hover:text-blue-500 transition-colors duration-300">
                    Class-A Warehousing
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-300 leading-relaxed font-normal">
                    Secure, state-of-the-art multi-temperature zones in major Canadian transit nodes, equipped with fully digital WMS inventory mapping.
                  </p>

                  {/* Micro metrics bar */}
                  <div className="grid grid-cols-2 gap-2 pt-2 pb-1 border-y border-slate-100 dark:border-slate-850">
                    <div>
                      <span className="block text-[8px] font-mono text-slate-400 uppercase tracking-widest">ACTIVE COOLING</span>
                      <span className="text-xs font-mono font-black text-slate-800 dark:text-blue-400">-18°C TO +4°C</span>
                    </div>
                    <div>
                      <span className="block text-[8px] font-mono text-slate-400 uppercase tracking-widest">CERTIFIED</span>
                      <span className="text-xs font-mono font-black text-slate-800 dark:text-white">HACCP FOOD-GRADE</span>
                    </div>
                  </div>

                  <ul className="text-xs space-y-2 text-slate-600 dark:text-slate-400 font-mono font-medium">
                    <li className="flex items-center gap-2">
                      <span className="text-blue-500 font-bold">•</span> Sub-Zero Freezer & Cooler Storage
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-blue-500 font-bold">•</span> Real-Time API Inventory Audits
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-blue-500 font-bold">•</span> High-Security Cross-Docking
                    </li>
                  </ul>
                </div>

                <button
                  onClick={() => handleServiceCardClick('warehousing')}
                  className="mt-6 w-full py-2.5 px-4 rounded-xl border border-slate-200 dark:border-slate-800 text-xs text-brand-red font-bold font-mono uppercase flex items-center justify-center gap-2 group/btn transition-all duration-300 hover:bg-brand-red hover:text-white hover:border-brand-red"
                >
                  {lang === 'EN' ? 'EXPLORE STORAGE HUBS' : 'RECHERCHER UN HUB'}
                  <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1.5 transition-transform" />
                </button>
              </div>
            </div>

            {/* 3PL/Brokerage Card */}
            <div className={`group relative rounded-2xl overflow-hidden border text-left flex flex-col justify-between transition-all duration-500 hover:-translate-y-1.5 hover:shadow-2xl ${darkMode
              ? 'bg-slate-900/65 border-slate-800/80 shadow-[0_4px_30px_rgba(0,0,0,0.4)]'
              : 'bg-white border-slate-200 shadow-[0_4px_24px_rgba(15,23,42,0.04)]'
              }`}>
              {/* Top Image Banner with Gradient Overlay */}
              <div className="h-44 w-full relative overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=600"
                  alt="Supply Chain Consulting"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 filter brightness-95 saturate-[0.9]"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent" />

                {/* Floating Badge & Icon */}
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <span className="bg-purple-600 text-white text-[9px] font-mono font-bold tracking-widest px-2.5 py-1 rounded-md uppercase">
                  // SYSTEM_OPTIMIZED
                  </span>
                  <div className="w-10 h-10 bg-purple-600 rounded-xl flex items-center justify-center text-white shadow-lg">
                    <Cpu className="w-5 h-5" />
                  </div>
                </div>
              </div>

              {/* Card Content */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div className="space-y-4">
                  <h3 className="font-display font-extrabold text-xl text-slate-900 dark:text-white group-hover:text-purple-500 transition-colors duration-300">
                    Supply Chain Consulting
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-300 leading-relaxed font-normal">
                    Linear route optimizing, automated carbon auditing, and peak season capacity scheduling overseen by logistic specialists.
                  </p>

                  {/* Micro metrics bar */}
                  <div className="grid grid-cols-2 gap-2 pt-2 pb-1 border-y border-slate-100 dark:border-slate-850">
                    <div>
                      <span className="block text-[8px] font-mono text-slate-400 uppercase tracking-widest">CO2 REDUCTION</span>
                      <span className="text-xs font-mono font-black text-slate-800 dark:text-purple-400">-12% AVG SAVING</span>
                    </div>
                    <div>
                      <span className="block text-[8px] font-mono text-slate-400 uppercase tracking-widest">AI DECISIONS</span>
                      <span className="text-xs font-mono font-black text-slate-800 dark:text-white">PREDICTIVE ROUTING</span>
                    </div>
                  </div>

                  <ul className="text-xs space-y-2 text-slate-600 dark:text-slate-400 font-mono font-medium">
                    <li className="flex items-center gap-2">
                      <span className="text-purple-500 font-bold">•</span> ML-Powered Predictive Route Models
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-purple-500 font-bold">•</span> Comprehensive Carbon Audits
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-purple-500 font-bold">•</span> Custom Legacy ERP Integrations
                    </li>
                  </ul>
                </div>

                <button
                  onClick={() => handleServiceCardClick('supply-chain-consulting')}
                  className="mt-6 w-full py-2.5 px-4 rounded-xl border border-slate-200 dark:border-slate-800 text-xs text-brand-red font-bold font-mono uppercase flex items-center justify-center gap-2 group/btn transition-all duration-300 hover:bg-brand-red hover:text-white hover:border-brand-red"
                >
                  {lang === 'EN' ? 'REWRITE NETWORK FLOW' : 'MODÉLISER VOTRE RÉSEAU'}
                  <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1.5 transition-transform" />
                </button>
              </div>
            </div>

          </div>
        </section>

        {/* Real-time Fleet Telemetry & Express Tracking Showcase */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="bg-slate-950 text-white rounded-2xl border border-slate-900 p-8 md:p-12 shadow-2xl relative overflow-hidden">
            {/* Subtle grid backdrop */}
            <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none opacity-20" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 relative items-center">

              {/* Column 1: Info and Live Tracking Simulator Interface */}
              <div className="lg:col-span-5 text-left space-y-6">
                <span className="font-mono text-brand-red text-xs font-bold tracking-widest uppercase">
                // INSTANT CARGO VISIBILITY
                </span>
                <h2 className="font-display font-black text-2xl sm:text-4xl leading-tight uppercase">
                  {lang === 'EN' ? 'EXPRESS TRACKING & TELEMETRY' : 'SUIVI EXPRESS & TÉLÉMÉTRIE'}
                </h2>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-light">
                  {lang === 'EN'
                    ? 'Never wonder where your assets are. Our entire commercial fleet is equipped with dual-redundant global GPS locator beacons, high-fidelity cargo load sensors, and thermal reefer logs updating every 5 seconds.'
                    : 'Une visibilité absolue sur vos marchandises. Notre flotte est équipée de balises GPS mondiales redondantes, de capteurs de charge et de journaux thermiques actualisés toutes les 5 secondes.'}
                </p>

                {/* Quick lookup box mockup */}
                <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-3">
                  <p className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest">
                    {lang === 'EN' ? 'TEST DEMO TRACKING' : 'TESTER LE MODULE DE SUIVI'}
                  </p>
                  <div className="flex gap-2">
                    <div className="flex-1 bg-slate-950 border border-slate-800 rounded px-3 py-2 font-mono text-xs text-brand-red flex items-center justify-between">
                      <span>PROBILL-1010</span>
                      <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                    </div>
                    <button
                      onClick={() => setCurrentTab('tracking')}
                      className="bg-[#eb7b18] hover:bg-[#d66f12] text-white font-display font-black text-xs uppercase tracking-widest px-5 py-2 rounded transition active:scale-95 flex items-center gap-1"
                    >
                      {lang === 'EN' ? 'TRACK' : 'SUIVI'}
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>

                {/* Key indicators list */}
                <div className="grid grid-cols-2 gap-4 pt-2">
                  <div className="border border-slate-800 bg-slate-900/40 rounded-lg p-3 space-y-1">
                    <p className="text-[9px] font-mono text-slate-400 uppercase">SAT-GPS ACCURACY</p>
                    <p className="text-sm font-bold font-mono text-brand-red">&lt; 1.5 METERS</p>
                  </div>
                  <div className="border border-slate-800 bg-slate-900/40 rounded-lg p-3 space-y-1">
                    <p className="text-[9px] font-mono text-slate-400 uppercase">UPDATE FREQUENCY</p>
                    <p className="text-sm font-bold font-mono text-brand-red">5 SECONDS</p>
                  </div>
                </div>
              </div>

              {/* Column 2: Massive, gorgeous tracking image and interactive control panel showcase */}
              <div className="lg:col-span-7 relative">
                <div className="absolute -inset-1 bg-gradient-to-r from-brand-red/30 to-blue-500/20 rounded-2xl blur-xl opacity-30 pointer-events-none" />

                <div className="relative rounded-2xl border border-slate-800 bg-slate-900/80 overflow-hidden shadow-2xl">
                  {/* Simulated window header */}
                  <div className="bg-slate-950 border-b border-slate-800 px-4 py-3 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 bg-red-500 rounded-full" />
                      <span className="w-2.5 h-2.5 bg-yellow-500 rounded-full" />
                      <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full" />
                      <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest ml-2">
                        POLARIS CENTRAL FLEET COMMAND (LIVE_STREAM)
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-950 border border-emerald-800 text-[8px] font-mono text-emerald-400 font-bold uppercase tracking-wider">
                      ● ACTIVE CORRIDOR FEED
                    </span>
                  </div>

                  {/* The Large, High-Tech Visual Image */}
                  <div className="relative h-72 sm:h-96 w-full">
                    <img
                      src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=1200"
                      alt="Polaris Logistics Advanced Telemetry Live Console Map"
                      className="w-full h-full object-cover filter brightness-[0.70] contrast-125"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent pointer-events-none" />

                    {/* Overlaid telemetry status pins & panels */}
                    <div className="absolute top-4 left-4 bg-slate-950/90 border border-slate-800 rounded px-3 py-2 text-left space-y-1 backdrop-blur-md">
                      <p className="text-[8px] font-mono text-slate-400 uppercase font-bold tracking-wider">// TRANSIT ACTIVE</p>
                      <p className="text-xs font-bold font-mono text-white">TRUCK_UNIT_M792</p>
                      <div className="flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping" />
                        <span className="text-[9px] font-mono text-emerald-400">WINDSOR CUSTOMS BYPASS</span>
                      </div>
                    </div>

                    <div className="absolute bottom-4 right-4 bg-slate-950/90 border border-slate-800 rounded px-3 py-2 text-right space-y-1 backdrop-blur-md">
                      <p className="text-[8px] font-mono text-slate-400 uppercase font-bold tracking-wider">// REEFER SENSOR</p>
                      <p className="text-xs font-bold font-mono text-white">-18.4 °C STATUS NORMAL</p>
                      <span className="text-[9px] font-mono text-brand-red">CONTINUOUS THERMAL LOG</span>
                    </div>

                    {/* Aesthetic tracking crosshair overlaid in center */}
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      <div className="relative w-16 h-16 border border-brand-red/40 rounded-full animate-spin duration-[8000ms] flex items-center justify-center">
                        <div className="w-2 h-2 bg-brand-red rounded-full" />
                        <div className="absolute w-0.5 h-full bg-brand-red/20" />
                        <div className="absolute h-0.5 w-full bg-brand-red/20" />
                      </div>
                    </div>
                  </div>

                  {/* Sub-panel detailed information feed */}
                  <div className="p-4 bg-slate-950 grid grid-cols-2 sm:grid-cols-4 gap-4 border-t border-slate-800 text-left font-mono">
                    <div>
                      <span className="block text-[8px] text-slate-500 uppercase tracking-wider">CARGO VOLUME</span>
                      <span className="text-xs font-bold text-white">53ft High Cube</span>
                    </div>
                    <div>
                      <span className="block text-[8px] text-slate-500 uppercase tracking-wider">FUEL AUDIT METRIC</span>
                      <span className="text-xs font-bold text-[#eb7b18]">CO2 -12% OPTIMIZED</span>
                    </div>
                    <div>
                      <span className="block text-[8px] text-slate-500 uppercase tracking-wider">DISPATCH OPERATOR</span>
                      <span className="text-xs font-bold text-white">Central Desk ON</span>
                    </div>
                    <div>
                      <span className="block text-[8px] text-slate-500 uppercase tracking-wider">SECURITY CLEARANCE</span>
                      <span className="text-xs font-bold text-emerald-400">C-TPAT SEAL VERIFIED</span>
                    </div>
                  </div>

                </div>
              </div>

            </div>
          </div>
        </section>

        {/* Industries Served & Specialized Transport */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
          <SectionHeader
            badge="SECTOR-SPECIFIC FULFILLMENT"
            title="INDUSTRIES TRUSTING OUR FLEET"
            subtitle="Our assets operate to match distinct regulatory and manufacturing standards for critical goods."
            centered
            darkMode={darkMode}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 pt-8">
            {industries.map((ind, i) => {
              const indexStr = (i + 1).toString().padStart(2, '0');
              return (
                <div
                  key={i}
                  className={`relative group rounded-2xl border p-6 text-left flex flex-col justify-between overflow-hidden transition-all duration-500 hover:-translate-y-1.5 ${darkMode
                    ? 'bg-slate-900/65 border-slate-850 hover:border-brand-red/40 hover:bg-slate-950/80 shadow-[0_4px_30px_rgba(0,0,0,0.3)]'
                    : 'bg-white border-slate-200/80 hover:border-brand-red/30 shadow-[0_4px_20px_rgba(15,23,42,0.02)] hover:shadow-[0_12px_32px_rgba(15,23,42,0.06)]'
                    }`}
                >
                  {/* Decorative Hover Accent Bar */}
                  <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-brand-red to-red-500 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-500" />

                  {/* Card Number Index */}
                  <span className="absolute top-4 right-5 font-mono text-[10px] font-black tracking-widest text-slate-400 dark:text-slate-600 transition-colors duration-300 group-hover:text-brand-red">
                  // {indexStr}
                  </span>

                  <div className="space-y-5">
                    {/* Icon Backdrop Wrapper */}
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-500 group-hover:scale-110 group-hover:rotate-3 ${darkMode
                      ? 'bg-slate-950 border border-slate-800'
                      : 'bg-slate-50 border border-slate-150'
                      }`}>
                      <span className="text-2xl filter drop-shadow-sm select-none">{ind.icon}</span>
                    </div>

                    <div className="space-y-2">
                      <h4 className="font-display font-extrabold text-sm sm:text-base text-slate-900 dark:text-white leading-snug group-hover:text-brand-red transition-colors duration-300">
                        {ind.name}
                      </h4>
                      <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-normal">
                        {ind.desc}
                      </p>
                    </div>
                  </div>

                  {/* Elegant Hover Accent Line */}
                  <div className="mt-5 pt-1">
                    <div className="w-6 h-[2px] bg-slate-200 dark:bg-slate-800 group-hover:w-12 group-hover:bg-brand-red transition-all duration-500" />
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Sustainability & Technology Strategic Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="bg-slate-950 text-white rounded-2xl border border-slate-900 p-8 md:p-12 shadow-2xl relative overflow-hidden">
            {/* Subtle grid backdrop */}
            <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none opacity-20" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 relative items-center">

              {/* Left Column Text & Pillars list */}
              <div className="lg:col-span-5 text-left space-y-6">
                <span className="font-mono text-brand-red text-xs font-bold tracking-widest uppercase">// CORE ENTERPRISE PILLARS</span>
                <h2 className="font-display font-black text-2xl sm:text-3xl leading-tight uppercase text-white">
                  CARBON RESPONSIBLE, <br /> SAFETY AUTHORIZED
                </h2>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-light">
                  We understand that enterprise networks must stand up to external auditing. That is why our capital assets are structured around green electrification pathways and rigid OSHA safety records.
                </p>

                <div className="space-y-4 pt-2">
                  {corePillars.map((p, i) => (
                    <div
                      key={i}
                      className="flex gap-4 p-4 rounded-xl border border-slate-800 bg-slate-900/60 transition-all duration-300 hover:scale-[1.02] hover:border-brand-red/30 hover:bg-slate-900"
                    >
                      <div className="shrink-0 pt-0.5">{p.icon}</div>
                      <div className="space-y-1 text-left">
                        <h4 className="font-display font-bold text-base text-white">{p.title}</h4>
                        <p className="text-xs text-slate-300 leading-relaxed font-light">{p.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Column Visual layout of fleet/sustainability - Built like a telemetry monitor with images */}
              <div className="lg:col-span-7 relative">
                <div className="absolute -inset-1 bg-gradient-to-r from-emerald-500/20 to-blue-500/20 rounded-2xl blur-xl opacity-30 pointer-events-none" />

                <div className="relative rounded-2xl border border-slate-800 bg-slate-900/80 overflow-hidden shadow-2xl">
                  {/* Simulated window header */}
                  <div className="bg-slate-950 border-b border-slate-800 px-4 py-3 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 bg-red-500 rounded-full" />
                      <span className="w-2.5 h-2.5 bg-yellow-500 rounded-full" />
                      <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full" />
                      <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest ml-2">
                        FLEET SUSTAINABILITY & SAFETY MONITOR
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-950 border border-emerald-800 text-[8px] font-mono text-emerald-400 font-bold uppercase tracking-wider animate-pulse">
                      ● SUSTAINABLE EMISSIONS LEVEL
                    </span>
                  </div>

                  {/* Grid of Images and Stats overlays */}
                  <div className="p-6 space-y-6">
                    <div className="grid grid-cols-2 gap-4">

                      {/* Left Column in Monitor: Image + Award Card */}
                      <div className="space-y-4 text-left">
                        <div className="rounded-xl overflow-hidden shadow-lg h-40 border border-slate-800 relative group/monitor">
                          <img
                            src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=600"
                            alt="Warehousing operations"
                            className="w-full h-full object-cover filter brightness-[0.7] group-hover/monitor:scale-105 transition-transform duration-500"
                            referrerPolicy="no-referrer"
                          />
                          <div className="absolute bottom-3 left-3 bg-slate-950/80 border border-slate-800 rounded px-2 py-0.5 font-mono text-[8px] text-emerald-400">
                          // ECO_FACILITY_UNIT
                          </div>
                        </div>

                        <div className="bg-slate-950 border border-slate-800 rounded-xl p-5 text-left shadow-lg space-y-2">
                          <div className="w-10 h-10 bg-brand-red/15 rounded-lg flex items-center justify-center text-brand-red border border-brand-red/25">
                            <Award className="w-5 h-5" />
                          </div>
                          <h4 className="font-display font-extrabold text-xs text-white uppercase tracking-wider pt-1">Top Carrier 2025</h4>
                          <p className="text-[10px] text-slate-400 font-mono leading-relaxed">Recognized for perfect safety abstracts and route density efficiency.</p>
                        </div>
                      </div>

                      {/* Right Column in Monitor: Stat Card + Image */}
                      <div className="space-y-4 text-left">
                        <div className="bg-brand-red text-white rounded-xl p-5 text-left shadow-lg space-y-2 border border-brand-red/35">
                          <div className="flex justify-between items-start">
                            <h3 className="font-mono font-black text-3xl leading-none">0.00</h3>
                            <span className="bg-white/25 text-white font-mono text-[8px] font-bold px-1.5 py-0.5 rounded tracking-widest uppercase">PERFECT</span>
                          </div>
                          <h4 className="font-display font-extrabold text-[10px] uppercase tracking-wider">LTI Frequency Rate</h4>
                          <p className="text-[9px] leading-relaxed text-white/95 font-mono">Zero lost-time commercial accidents recorded across our central fleet this calendar year.</p>
                        </div>

                        <div className="rounded-xl overflow-hidden shadow-lg h-40 border border-slate-800 relative group/monitor">
                          <img
                            src="https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&q=80&w=600"
                            alt="Forklift operations"
                            className="w-full h-full object-cover filter brightness-[0.7] group-hover/monitor:scale-105 transition-transform duration-500"
                            referrerPolicy="no-referrer"
                          />
                          <div className="absolute bottom-3 left-3 bg-slate-950/80 border border-slate-800 rounded px-2 py-0.5 font-mono text-[8px] text-blue-400">
                          // OSHA_SAFE_LOGS
                          </div>
                        </div>
                      </div>

                    </div>

                    {/* Shared horizontal bar under the grid of images and stats */}
                    <div className="p-4 bg-slate-950 rounded-xl grid grid-cols-2 sm:grid-cols-4 gap-4 border border-slate-800 text-left font-mono">
                      <div>
                        <span className="block text-[8px] text-slate-500 uppercase tracking-wider">EMISSIONS</span>
                        <span className="text-xs font-bold text-emerald-400">-15% CO2 NET</span>
                      </div>
                      <div>
                        <span className="block text-[8px] text-slate-500 uppercase tracking-wider">SMARTWAY</span>
                        <span className="text-xs font-bold text-white">Active Partner</span>
                      </div>
                      <div>
                        <span className="block text-[8px] text-slate-500 uppercase tracking-wider">SAFETY GRADE</span>
                        <span className="text-xs font-bold text-emerald-400">Class-A OSHA</span>
                      </div>
                      <div>
                        <span className="block text-[8px] text-slate-500 uppercase tracking-wider">ZERO EMISSION</span>
                        <span className="text-xs font-bold text-white">Electric Shunts</span>
                      </div>
                    </div>
                  </div>

                </div>
              </div>

            </div>
          </div>
        </section>

        {/* FAQ Accordion Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">

            {/* Left Column: Styled info panel */}
            <div className="lg:col-span-4 text-left space-y-6 flex flex-col justify-between">
              <div className="space-y-4">
                <span className="font-mono text-brand-red text-xs font-bold tracking-widest uppercase">
                // COMPLIANCE & PROTOCOLS
                </span>
                <h2 className="font-display font-black text-2xl sm:text-3xl text-slate-900 dark:text-white uppercase leading-tight">
                  LOGISTICS & <br /> RATES MANUAL
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed font-normal">
                  Frequently answered parameters regarding transit tracking, customs bond protocols, and brokerage capacity limits.
                </p>
              </div>

              {/* Premium Help Card */}
              <div className={`p-6 rounded-2xl border ${darkMode
                ? 'bg-slate-900/60 border-slate-800/80 shadow-2xl'
                : 'bg-slate-50 border-slate-150 shadow-sm'
                }`}>
                <div className="flex items-center gap-3 mb-3">
                  <span className="relative flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
                  </span>
                  <span className="font-mono text-[10px] text-slate-400 dark:text-slate-400 uppercase tracking-widest font-bold">
                    POLARIS LIVE HELP DESK
                  </span>
                </div>
                <h4 className="font-display font-bold text-sm text-slate-900 dark:text-white uppercase mb-2">Need Direct Dispatch assistance?</h4>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed mb-4">
                  Our central network operations command coordinates active shipments and customized supply networks 24/7/365.
                </p>
                <div className="space-y-2">
                  <a href="mailto:dispatch@polaristransport.com" className="flex items-center gap-2 text-xs font-mono font-bold text-brand-red hover:underline">
                    <Mail className="w-4 h-4 shrink-0" />
                    dispatch@polaristransport.com
                  </a>
                  <div className="flex items-center gap-2 text-xs font-mono text-slate-600 dark:text-slate-300">
                    <Phone className="w-4 h-4 shrink-0 text-brand-red" />
                    1-800-555-PLRS
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Dynamic premium accordions */}
            <div className="lg:col-span-8 space-y-4">
              {FAQS_DATA.map((faq, i) => {
                const isOpen = activeFAQ === i;
                const numStr = (i + 1).toString().padStart(2, '0');
                return (
                  <div
                    key={i}
                    className={`group rounded-2xl border transition-all duration-300 overflow-hidden ${isOpen
                      ? darkMode
                        ? 'bg-slate-900/80 border-brand-red/40 shadow-xl'
                        : 'bg-white border-brand-red/30 shadow-md shadow-brand-red/5'
                      : darkMode
                        ? 'bg-slate-900/45 border-slate-850 hover:border-slate-800 hover:bg-slate-900/60'
                        : 'bg-white border-slate-200/80 hover:border-slate-300 shadow-sm'
                      }`}
                  >
                    <button
                      onClick={() => setActiveFAQ(isOpen ? null : i)}
                      className="w-full px-6 py-5 flex items-start gap-4 text-left outline-none transition-colors duration-300"
                    >
                      {/* Index Number */}
                      <span className={`font-mono text-sm font-bold tracking-wider pt-0.5 ${isOpen ? 'text-brand-red' : 'text-slate-400 dark:text-slate-500'
                        }`}>
                        {numStr}
                      </span>

                      {/* Question Text */}
                      <span className={`font-display font-extrabold text-sm sm:text-base flex-1 transition-colors duration-300 ${isOpen
                        ? 'text-slate-900 dark:text-white'
                        : 'text-slate-800 dark:text-slate-200 group-hover:text-slate-950 dark:group-hover:text-white'
                        }`}>
                        {faq.question}
                      </span>

                      {/* Dropdown Chevron indicator */}
                      <div className={`shrink-0 w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-300 ${isOpen
                        ? 'bg-brand-red/10 text-brand-red rotate-180'
                        : 'bg-slate-100 dark:bg-slate-950 text-slate-400 dark:text-slate-500 group-hover:text-slate-600 dark:group-hover:text-slate-300'
                        }`}>
                        <ChevronDown className="w-4 h-4" />
                      </div>
                    </button>

                    {/* Answer Content with clean slide/fade entry */}
                    <div className={`grid transition-all duration-300 ease-in-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0 pointer-events-none'
                      }`}>
                      <div className="overflow-hidden">
                        <div className="px-6 pb-6 pl-12 pr-6 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-normal border-t border-slate-100 dark:border-slate-800/40 pt-4">
                          {faq.answer}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

          </div>
        </section>

        {/* Global Careers Banner */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#0b192c] border border-slate-850 rounded-2xl p-8 sm:p-12 text-left relative overflow-hidden flex flex-wrap lg:flex-nowrap justify-between items-center gap-8">
            {/* Subtle slow spinning graphic */}
            <div className="absolute -right-24 -bottom-24 w-80 h-80 bg-brand-red/10 rounded-full blur-3xl pointer-events-none" />

            <div className="space-y-4 relative">
              <span className="font-mono text-brand-red text-xs font-bold tracking-widest uppercase">// POLARIS CARRIER PORTALS</span>
              <h3 className="font-display font-black text-2xl sm:text-4xl text-white uppercase leading-none">
                WE ARE HIRING PROFESSIONAL DRIVERS
              </h3>
              <p className="text-slate-300 text-xs sm:text-sm max-w-2xl leading-relaxed font-light">
                Excellent mileage pay tiers, family medical benefits from Day 1, and pristine late-model Peterbilts. Apply online today through our safe drivers recruitment portal.
              </p>
            </div>

            <button
              onClick={() => setCurrentTab('careers')}
              className="bg-brand-red hover:bg-brand-red-hover text-white font-display font-black text-xs tracking-wider uppercase px-8 py-4 rounded-lg shadow-lg shadow-brand-red/10 active:scale-95 transition-all shrink-0"
            >
              JOIN OUR COMMERCIAL ROADWAY
            </button>
          </div>
        </section>

      </div>

    </div>
  );
}
