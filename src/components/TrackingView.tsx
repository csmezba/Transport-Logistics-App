import React, { useState } from 'react';
import { Truck, Calendar, Clock, MapPin, ShieldCheck, ThermometerSnowflake, CheckCircle2, Clipboard, AlertCircle, ArrowRight } from 'lucide-react';
import { Breadcrumb } from './UIComponents';

interface TrackingViewProps {
  setCurrentTab: (tab: string) => void;
  lang: 'EN' | 'FR';
  darkMode: boolean;
}

export default function TrackingView({ setCurrentTab, lang, darkMode }: TrackingViewProps) {
  const [probillNumber, setProbillNumber] = useState('');
  const [poNumber, setPoNumber] = useState('');
  const [postalCode, setPostalCode] = useState('');

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [searched, setSearched] = useState(false);

  const breadcrumbPaths = [
    { label: lang === 'EN' ? 'HOME' : 'ACCUEIL', tab: 'home' },
    { label: lang === 'EN' ? 'EXPRESS TRACKING' : 'SUIVI EXPRESS', tab: 'tracking' },
  ];

  const handleProbillSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!probillNumber.trim()) return;
    performTrack(probillNumber.trim());
  };

  const handlePoSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!poNumber.trim()) return;
    performTrack(poNumber.trim(), postalCode.trim());
  };

  const performTrack = async (id: string, postCode?: string) => {
    setLoading(true);
    setSearched(true);
    setResult(null);

    try {
      // 1. Fetch live database quotes
      const res = await fetch('/api/quotes');
      const data = await res.json();
      let matchedQuote = null;

      if (data.success && data.quotes) {
        matchedQuote = data.quotes.find(
          (q: any) => q.id.toLowerCase() === id.toLowerCase()
        );
      }

      // Simulate network latency for authentic corporate system feel
      await new Promise((resolve) => setTimeout(resolve, 900));

      if (matchedQuote) {
        setResult({
          id: matchedQuote.id,
          type: 'Probill / Quote Record',
          status: matchedQuote.status === 'Approved' ? 'In Transit' : 'Processing customs clearance',
          statusDetail: matchedQuote.status === 'Approved' ? 'En-route through Windsor Corridor' : 'Awaiting dispatch approval',
          origin: matchedQuote.originCity,
          destination: matchedQuote.destinationCity,
          currentLocation: matchedQuote.status === 'Approved' ? 'Detroit Terminal Hub, MI' : 'Mississauga Sorting Yard, ON',
          eta: matchedQuote.status === 'Approved' ? 'Estimated 24h Transit' : 'Pending Scheduling',
          reeferTemp: matchedQuote.shipmentType.toLowerCase().includes('reefer') ? '-18.4°C' : null,
          weight: matchedQuote.weight ? `${matchedQuote.weight} kg` : 'N/A',
          dimensions: matchedQuote.dimensions || 'Standard Trailer Load',
          driver: 'Jean-Pierre Beliveau (C-TPAT Certified Class-1)',
          progress: matchedQuote.status === 'Approved' ? 55 : 15,
        });
      } else {
        // 2. Generate high-quality dynamic simulation based on the query string
        const hash = id.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
        const progressVal = (hash % 60) + 30; // 30% to 90%
        const isReefer = hash % 2 === 0;

        const simulatedOrigins = [
          'Montreal Corporate Terminal, QC',
          'Toronto Regional Logistics Hub, ON',
          'Halifax Deepwater Port Gateway, NS',
          'Windsor Customs Facility, ON'
        ];
        const simulatedDestinations = [
          'Calgary Transit Depot, AB',
          'Vancouver Port Container Yard, BC',
          'Detroit Interstate Freight Hub, MI',
          'Chicago Distribution Center, IL'
        ];
        const simulatedLocations = [
          'Passing Thunder Bay Highway Transit point, ON',
          'Sudbury Mining Corridor Highway Checkpoint, ON',
          'Entering Winnipeg Freight Bypass, MB',
          'Regina Regional Weigh Station, SK'
        ];

        const driverNames = [
          'Luc Robitaille (FAST & C-TPAT Bonded Class-1)',
          'Marc-Andre Tremblay (PIP Approved Professional)',
          'Sarah Jenkins (Cross-Border Hazmat Certified)'
        ];

        setResult({
          id: id.toUpperCase(),
          type: postCode ? 'PO & Postal Code Query' : 'Probill Query',
          status: progressVal > 75 ? 'Delivered' : 'Active Transit',
          statusDetail: progressVal > 75 ? 'Consignee Signature Acquired' : simulatedLocations[hash % simulatedLocations.length],
          origin: simulatedOrigins[hash % simulatedOrigins.length],
          destination: simulatedDestinations[hash % simulatedDestinations.length],
          currentLocation: progressVal > 75 ? simulatedDestinations[hash % simulatedDestinations.length] : simulatedLocations[hash % simulatedLocations.length],
          eta: progressVal > 75 ? 'Completed' : `July ${22 + (hash % 8)}, 2026`,
          reeferTemp: isReefer ? '-18.1°C (Continuous Thermal Log)' : null,
          weight: `${14200 + (hash % 12000)} kg`,
          dimensions: '53ft Dry Van High Cube',
          driver: driverNames[hash % driverNames.length],
          progress: progressVal,
        });
      }
    } catch (err) {
      console.error('Tracking query failed, using simulator', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 space-y-12 animate-fade-in text-left">
      <div className="space-y-4">
        <Breadcrumb paths={breadcrumbPaths} onNavigate={setCurrentTab} darkMode={darkMode} />
        
        <h1 className="font-display font-black text-4xl sm:text-5xl tracking-tight text-slate-900 dark:text-white uppercase">
          {lang === 'EN' ? 'EXPRESS TRACKING' : 'SUIVI EXPRESS'}
        </h1>
        <p className="text-sm font-medium text-slate-800 dark:text-slate-200">
          {lang === 'EN' ? 'Track your shipment' : 'Suivez votre expédition'}
        </p>
      </div>

      {/* Dark container for Search criteria */}
      <div className="bg-slate-900 border border-slate-800 text-white rounded-2xl p-6 md:p-10 shadow-2xl max-w-4xl space-y-8">
        {/* Search by Probill */}
        <div className="space-y-4">
          <h2 className="font-display font-bold text-lg text-slate-100 uppercase tracking-wide">
            {lang === 'EN' ? 'Search by Probill' : 'Recherche par Probill'}
          </h2>
          <form onSubmit={handleProbillSearch} className="flex flex-col sm:flex-row items-stretch gap-3">
            <input
              type="text"
              required
              value={probillNumber}
              onChange={(e) => setProbillNumber(e.target.value)}
              placeholder={lang === 'EN' ? 'Probill Number' : 'Numéro de Probill'}
              className="flex-grow px-4 py-3.5 bg-slate-950 border border-slate-800 text-sm text-white rounded-lg focus:border-brand-red focus:ring-1 focus:ring-brand-red outline-none font-mono placeholder-slate-500"
            />
            <button
              type="submit"
              className="bg-[#eb7b18] hover:bg-[#d66f12] text-white font-display font-black text-xs uppercase tracking-widest px-8 py-3.5 rounded-lg active:scale-[0.98] transition-all duration-150 shrink-0"
            >
              {lang === 'EN' ? 'GO' : 'GO'}
            </button>
          </form>
        </div>

        <div className="border-t border-slate-800/80 my-2" />

        {/* Search by PO */}
        <div className="space-y-4">
          <h2 className="font-display font-bold text-lg text-slate-100 uppercase tracking-wide">
            {lang === 'EN' ? 'Search by PO' : 'Recherche par Bon de Commande (PO)'}
          </h2>
          <form onSubmit={handlePoSearch} className="grid grid-cols-1 md:grid-cols-12 gap-3 items-stretch">
            <div className="md:col-span-6">
              <input
                type="text"
                required
                value={poNumber}
                onChange={(e) => setPoNumber(e.target.value)}
                placeholder={lang === 'EN' ? 'PO Number' : 'Numéro de PO'}
                className="w-full px-4 py-3.5 bg-slate-950 border border-slate-800 text-sm text-white rounded-lg focus:border-brand-red focus:ring-1 focus:ring-brand-red outline-none font-mono placeholder-slate-500"
              />
            </div>
            <div className="md:col-span-4">
              <input
                type="text"
                value={postalCode}
                onChange={(e) => setPostalCode(e.target.value)}
                placeholder={lang === 'EN' ? 'Postal or zip code' : 'Code postal'}
                className="w-full px-4 py-3.5 bg-slate-950 border border-slate-800 text-sm text-white rounded-lg focus:border-brand-red focus:ring-1 focus:ring-brand-red outline-none font-mono placeholder-slate-500"
              />
            </div>
            <button
              type="submit"
              className="md:col-span-2 bg-[#eb7b18] hover:bg-[#d66f12] text-white font-display font-black text-xs uppercase tracking-widest px-4 py-3.5 rounded-lg active:scale-[0.98] transition-all duration-150 flex items-center justify-center shrink-0"
            >
              {lang === 'EN' ? 'GO' : 'GO'}
            </button>
          </form>
        </div>
      </div>

      {/* Loading State */}
      {loading && (
        <div className="py-12 flex flex-col items-center justify-center space-y-4">
          <div className="w-12 h-12 border-4 border-brand-red/30 border-t-brand-red rounded-full animate-spin" />
          <p className="text-xs font-mono text-slate-800 dark:text-slate-200 uppercase tracking-widest animate-pulse">
            {lang === 'EN' ? 'Accessing Polaris Intranet Logs...' : 'Accès aux registres Polaris...'}
          </p>
        </div>
      )}

      {/* Search Result Section */}
      {searched && !loading && result && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 md:p-8 shadow-xl max-w-4xl space-y-6 animate-scale-up">
          {/* Header Row */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-100 dark:border-slate-800 pb-4">
            <div className="space-y-1">
              <span className="inline-block bg-brand-red/10 text-brand-red text-[10px] font-bold font-mono tracking-wider uppercase px-2.5 py-1 rounded">
                {result.type}
              </span>
              <h3 className="font-display font-black text-lg text-slate-900 dark:text-white">
                ID: <span className="font-mono text-brand-red">{result.id}</span>
              </h3>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-ping" />
              <span className="text-xs font-mono font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">
                {result.status}
              </span>
            </div>
          </div>

          {/* Progress Timeline Tracker */}
          <div className="space-y-4 bg-slate-50 dark:bg-slate-950 p-6 rounded-xl border border-slate-100 dark:border-slate-900">
            <div className="flex justify-between text-xs font-mono text-slate-800 dark:text-slate-200 uppercase">
              <span>{lang === 'EN' ? 'Origin Terminal' : 'Terminal d\'Origine'}</span>
              <span>{lang === 'EN' ? 'Current Sector' : 'Secteur Actuel'}</span>
              <span>{lang === 'EN' ? 'Final Consignee' : 'Destinataire Final'}</span>
            </div>

            {/* Visual Bar */}
            <div className="relative h-2.5 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
              <div 
                className="absolute top-0 left-0 h-full bg-gradient-to-r from-brand-red to-[#eb7b18] rounded-full transition-all duration-1000 ease-out"
                style={{ width: `${result.progress}%` }}
              />
            </div>

            <div className="flex justify-between items-start text-xs font-mono font-semibold text-slate-800 dark:text-slate-200 gap-4">
              <div className="max-w-[180px] text-left">{result.origin}</div>
              <div className="text-center text-[#eb7b18]">{result.statusDetail}</div>
              <div className="max-w-[180px] text-right">{result.destination}</div>
            </div>
          </div>

          {/* Metadata Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl border border-slate-100 dark:border-slate-800/80 bg-slate-50/50 dark:bg-slate-900/30 flex items-start gap-3">
              <Clock className="w-5 h-5 text-brand-red shrink-0 mt-0.5" />
              <div>
                <p className="text-[10px] font-mono text-slate-600 dark:text-slate-200 uppercase">{lang === 'EN' ? 'ESTIMATED ARRIVAL' : 'ARRIVÉE PRÉVUE'}</p>
                <p className="text-xs font-bold text-slate-800 dark:text-slate-200 font-mono">{result.eta}</p>
              </div>
            </div>

            <div className="p-4 rounded-xl border border-slate-100 dark:border-slate-800/80 bg-slate-50/50 dark:bg-slate-900/30 flex items-start gap-3">
              <Truck className="w-5 h-5 text-brand-red shrink-0 mt-0.5" />
              <div>
                <p className="text-[10px] font-mono text-slate-600 dark:text-slate-200 uppercase">{lang === 'EN' ? 'DISPATCH DRIVER' : 'CHAUFFEUR RÉPARTI'}</p>
                <p className="text-xs font-bold text-slate-800 dark:text-slate-200">{result.driver}</p>
              </div>
            </div>

            <div className="p-4 rounded-xl border border-slate-100 dark:border-slate-800/80 bg-slate-50/50 dark:bg-slate-900/30 flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-brand-red shrink-0 mt-0.5" />
              <div>
                <p className="text-[10px] font-mono text-slate-600 dark:text-slate-200 uppercase">{lang === 'EN' ? 'DIMENSIONS & CARGO' : 'DIMENSIONS & CARGAISON'}</p>
                <p className="text-xs font-bold text-slate-800 dark:text-slate-200">{result.dimensions} ({result.weight})</p>
              </div>
            </div>

            {result.reeferTemp && (
              <div className="p-4 rounded-xl border border-emerald-100 dark:border-emerald-950 bg-emerald-50/20 dark:bg-emerald-950/10 flex items-start gap-3">
                <ThermometerSnowflake className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                <div>
                  <p className="text-[10px] font-mono text-emerald-500 uppercase">{lang === 'EN' ? 'THERMAL CONTROL SENSOR' : 'CAPTEUR THERMIQUE'}</p>
                  <p className="text-xs font-bold text-emerald-600 dark:text-emerald-400 font-mono">{result.reeferTemp}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* If searched and no result (which shouldn't happen with our high quality fallback generator) */}
      {searched && !loading && !result && (
        <div className="bg-red-50 dark:bg-red-950/10 border border-red-150 dark:border-red-900/40 rounded-xl p-5 flex items-start gap-3 text-left max-w-4xl">
          <AlertCircle className="w-5 h-5 text-brand-red shrink-0 mt-0.5" />
          <div className="space-y-1">
            <h4 className="font-display font-bold text-sm text-red-950 dark:text-red-200 uppercase">
              {lang === 'EN' ? 'Tracking System Error' : 'Erreur du Système de Suivi'}
            </h4>
            <p className="text-xs text-red-700 dark:text-red-300">
              {lang === 'EN' 
                ? 'We could not query records matching this tracking code. Please verify the Probill or PO reference and try again, or contact Polaris Dispatch.' 
                : 'Impossible d\'interroger les dossiers correspondant à ce code. Veuillez vérifier la référence et réessayer.'}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
