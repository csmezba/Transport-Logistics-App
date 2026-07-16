import React, { useState, useEffect } from 'react';
import { ChevronRight, ChevronLeft, CheckCircle, Info, FileText, Anchor, Truck, Layers, HelpCircle, ArrowRight } from 'lucide-react';
import { Breadcrumb, SectionHeader, GlassCard } from './UIComponents';

interface QuoteViewProps {
  setCurrentTab: (tab: string) => void;
  lang: 'EN' | 'FR';
  darkMode: boolean;
  preSelectedShipmentType: string;
}

export default function QuoteView({ 
  setCurrentTab, 
  lang, 
  darkMode,
  preSelectedShipmentType 
}: QuoteViewProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    companyName: '',
    contactName: '',
    email: '',
    phone: '',
    originCity: '',
    destinationCity: '',
    pickupDate: '',
    deliveryDate: '',
    shipmentType: 'Full Truckload (FTL)',
    weight: '',
    dimensions: '',
    specialRequirements: ''
  });
  
  const [formLoading, setFormLoading] = useState(false);
  const [formError, setFormError] = useState('');
  const [submissionId, setSubmissionId] = useState('');

  useEffect(() => {
    if (preSelectedShipmentType) {
      setFormData(prev => ({ ...prev, shipmentType: preSelectedShipmentType }));
    }
  }, [preSelectedShipmentType]);

  const breadcrumbPaths = [
    { label: lang === 'EN' ? 'HOME' : 'ACCUEIL', tab: 'home' },
    { label: lang === 'EN' ? 'REQUEST COMMERCIAL RATES' : 'SOUMISSION DE TAUX', tab: 'quote' }
  ];

  const shipmentOptions = [
    'Full Truckload (FTL)',
    'Less Than Truckload (LTL)',
    'Cross-Border Transport',
    'Temperature Controlled (Reefer)',
    'Specialized & Flatbed Freight',
    'Enterprise Warehousing & 3PL',
    'Cold Storage Warehousing',
    'Supply Chain Consulting',
    'Elite Freight Brokerage'
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleNextStep = () => {
    if (currentStep === 1) {
      if (!formData.companyName || !formData.contactName || !formData.email || !formData.phone) {
        setFormError('All contact asterisk (*) fields are required to establish an account dossier.');
        return;
      }
    }
    if (currentStep === 2) {
      if (!formData.originCity || !formData.destinationCity || !formData.pickupDate) {
        setFormError('Origin, Destination, and Pickup Target Date are required to schedule dispatch routes.');
        return;
      }
    }
    setFormError('');
    setCurrentStep(prev => prev + 1);
  };

  const handlePrevStep = () => {
    setFormError('');
    setCurrentStep(prev => prev - 1);
  };

  const handleSubmitQuote = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.weight || !formData.dimensions) {
      setFormError('Weight and dimensions specifications must be provided to allocate trailer capacity.');
      return;
    }

    setFormLoading(true);
    setFormError('');

    try {
      const response = await fetch('/api/quotes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await response.json();
      if (data.success) {
        setSubmissionId(data.quote.id);
        setCurrentStep(4);
      } else {
        setFormError(data.message || 'Failed to file rate request.');
      }
    } catch (err) {
      setFormError('Failed to contact Polaris billing servers. Please check your network connection.');
    } finally {
      setFormLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({
      companyName: '',
      contactName: '',
      email: '',
      phone: '',
      originCity: '',
      destinationCity: '',
      pickupDate: '',
      deliveryDate: '',
      shipmentType: 'Full Truckload (FTL)',
      weight: '',
      dimensions: '',
      specialRequirements: ''
    });
    setSubmissionId('');
    setCurrentStep(1);
    setFormError('');
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-24 text-left">
      <Breadcrumb paths={breadcrumbPaths} onNavigate={setCurrentTab} darkMode={darkMode} />
      
      <SectionHeader
        badge={lang === 'EN' ? 'POLARIS COMMERCIAL RATES WIZARD' : 'CALCULATEUR DE TAUX DE FRET'}
        title={lang === 'EN' ? 'REQUEST PREMIUM FREIGHT SCHEDULE' : 'DEMANDE DE TAUX CORPORATIFS'}
        subtitle={lang === 'EN'
          ? 'File a multi-step rate inquiry and cargo parameter report. Our dispatch controller will respond with competitive prices within 2 hours.'
          : 'Saisissez vos caractéristiques de fret. Notre régulateur de répartition vous répondra avec un taux compétitif sous 2 heures.'}
        darkMode={darkMode}
      />

      {/* Progress Stepper Bar */}
      {currentStep < 4 && (
        <div className="mb-12">
          <div className="flex items-center justify-between font-mono text-[10px] font-bold tracking-wider text-slate-400 mb-2">
            <span className={currentStep >= 1 ? 'text-brand-red' : ''}>1. DOSSIER DETAILS</span>
            <span className={currentStep >= 2 ? 'text-brand-red' : ''}>2. ROUTE & DISPATCH TARGETS</span>
            <span className={currentStep >= 3 ? 'text-brand-red' : ''}>3. CARGO DIMENSIONS</span>
          </div>
          
          <div className="h-1.5 w-full bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
            <div 
              className="h-full bg-brand-red transition-all duration-300"
              style={{ width: `${((currentStep - 1) / 2) * 100}%` }}
            />
          </div>
        </div>
      )}

      {/* Quote request form container */}
      <GlassCard darkMode={darkMode} className="p-6 sm:p-8 space-y-6">
        {formError && (
          <div className="bg-red-500/10 border border-red-500/30 text-red-500 rounded-lg p-3.5 text-xs flex items-center gap-2 font-mono">
            <Info className="w-4.5 h-4.5" />
            <span>{formError}</span>
          </div>
        )}

        {/* Step 1: Contact Dossier */}
        {currentStep === 1 && (
          <div className="space-y-6 animate-fade-in text-left">
            <div className="border-b border-slate-100 dark:border-slate-800/80 pb-3">
              <span className="font-mono text-brand-red text-[9px] font-black uppercase tracking-widest">// STEP 01</span>
              <h3 className="font-display font-black text-lg text-slate-900 dark:text-white uppercase leading-none mt-0.5">
                COMMERCIAL CLIENT IDENTIFICATION
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-1.5">
                <label className="text-[10px] font-mono text-slate-500 font-extrabold uppercase tracking-wide">Company Registered Name *</label>
                <input
                  type="text"
                  required
                  name="companyName"
                  value={formData.companyName}
                  onChange={handleInputChange}
                  placeholder="Toyota Motor Manufacturing Canada"
                  className={`w-full px-3.5 py-2.5 text-xs rounded border outline-none focus:ring-1 focus:ring-brand-red/25 ${
                    darkMode ? 'bg-slate-950 border-slate-800 text-white focus:border-brand-red' : 'bg-slate-50 border-slate-200 focus:border-brand-red'
                  }`}
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-mono text-slate-500 font-extrabold uppercase tracking-wide">Contact Person Full Name *</label>
                <input
                  type="text"
                  required
                  name="contactName"
                  value={formData.contactName}
                  onChange={handleInputChange}
                  placeholder="Emily Chen"
                  className={`w-full px-3.5 py-2.5 text-xs rounded border outline-none focus:ring-1 focus:ring-brand-red/25 ${
                    darkMode ? 'bg-slate-950 border-slate-800 text-white focus:border-brand-red' : 'bg-slate-50 border-slate-200 focus:border-brand-red'
                  }`}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-1.5">
                <label className="text-[10px] font-mono text-slate-500 font-extrabold uppercase tracking-wide">Billing Email *</label>
                <input
                  type="email"
                  required
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="e.chen@toyotacanada.co"
                  className={`w-full px-3.5 py-2.5 text-xs rounded border outline-none focus:ring-1 focus:ring-brand-red/25 ${
                    darkMode ? 'bg-slate-950 border-slate-800 text-white focus:border-brand-red' : 'bg-slate-50 border-slate-200 focus:border-brand-red'
                  }`}
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-mono text-slate-500 font-extrabold uppercase tracking-wide">Direct Telephone Number *</label>
                <input
                  type="tel"
                  required
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="+1 (519) 555-0187"
                  className={`w-full px-3.5 py-2.5 text-xs rounded border outline-none focus:ring-1 focus:ring-brand-red/25 ${
                    darkMode ? 'bg-slate-950 border-slate-800 text-white focus:border-brand-red' : 'bg-slate-50 border-slate-200 focus:border-brand-red'
                  }`}
                />
              </div>
            </div>

            <div className="pt-6 border-t border-slate-100 dark:border-slate-800/60 flex justify-end">
              <button
                type="button"
                onClick={handleNextStep}
                className="bg-brand-red hover:bg-brand-red-hover text-white font-display font-black text-xs tracking-wider uppercase px-6 py-3 rounded-lg active:scale-95 transition-all flex items-center gap-1.5 shadow shadow-brand-red/10"
              >
                <span>PROCEED TO ROUTE LOGISTICS</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Step 2: Route Logistics */}
        {currentStep === 2 && (
          <div className="space-y-6 animate-fade-in text-left">
            <div className="border-b border-slate-100 dark:border-slate-800/80 pb-3">
              <span className="font-mono text-brand-red text-[9px] font-black uppercase tracking-widest">// STEP 02</span>
              <h3 className="font-display font-black text-lg text-slate-900 dark:text-white uppercase leading-none mt-0.5">
                ROUTE PLANNING & TIMELINE ENVELOPES
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-1.5">
                <label className="text-[10px] font-mono text-slate-500 font-extrabold uppercase tracking-wide">Pickup Origin City & Province *</label>
                <input
                  type="text"
                  required
                  name="originCity"
                  value={formData.originCity}
                  onChange={handleInputChange}
                  placeholder="Cambridge, ON"
                  className={`w-full px-3.5 py-2.5 text-xs rounded border outline-none focus:ring-1 focus:ring-brand-red/25 ${
                    darkMode ? 'bg-slate-950 border-slate-800 text-white focus:border-brand-red' : 'bg-slate-50 border-slate-200 focus:border-brand-red'
                  }`}
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-mono text-slate-500 font-extrabold uppercase tracking-wide">Destination Target City & State/Prov *</label>
                <input
                  type="text"
                  required
                  name="destinationCity"
                  value={formData.destinationCity}
                  onChange={handleInputChange}
                  placeholder="Detroit, MI (USA)"
                  className={`w-full px-3.5 py-2.5 text-xs rounded border outline-none focus:ring-1 focus:ring-brand-red/25 ${
                    darkMode ? 'bg-slate-950 border-slate-800 text-white focus:border-brand-red' : 'bg-slate-50 border-slate-200 focus:border-brand-red'
                  }`}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-1.5">
                <label className="text-[10px] font-mono text-slate-500 font-extrabold uppercase tracking-wide font-bold">Requested Pickup Date *</label>
                <input
                  type="date"
                  required
                  name="pickupDate"
                  value={formData.pickupDate}
                  onChange={handleInputChange}
                  className={`w-full px-3.5 py-2.5 text-xs rounded border outline-none focus:ring-1 focus:ring-brand-red/25 ${
                    darkMode ? 'bg-slate-950 border-slate-800 text-white focus:border-brand-red' : 'bg-slate-50 border-slate-200 focus:border-brand-red'
                  }`}
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-mono text-slate-500 font-extrabold uppercase tracking-wide">Requested Delivery Date Target</label>
                <input
                  type="date"
                  name="deliveryDate"
                  value={formData.deliveryDate}
                  onChange={handleInputChange}
                  className={`w-full px-3.5 py-2.5 text-xs rounded border outline-none focus:ring-1 focus:ring-brand-red/25 ${
                    darkMode ? 'bg-slate-950 border-slate-800 text-white focus:border-brand-red' : 'bg-slate-50 border-slate-200 focus:border-brand-red'
                  }`}
                />
              </div>
            </div>

            <div className="pt-6 border-t border-slate-100 dark:border-slate-800/60 flex justify-between">
              <button
                type="button"
                onClick={handlePrevStep}
                className="text-slate-500 hover:text-slate-850 dark:hover:text-white font-display font-bold text-xs tracking-wider uppercase flex items-center gap-1"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>BACK</span>
              </button>

              <button
                type="button"
                onClick={handleNextStep}
                className="bg-brand-red hover:bg-brand-red-hover text-white font-display font-black text-xs tracking-wider uppercase px-6 py-3 rounded-lg active:scale-95 transition-all flex items-center gap-1.5 shadow shadow-brand-red/10"
              >
                <span>PROCEED TO SPECIFICATIONS</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Cargo specifications */}
        {currentStep === 3 && (
          <form onSubmit={handleSubmitQuote} className="space-y-6 animate-fade-in text-left">
            <div className="border-b border-slate-100 dark:border-slate-800/80 pb-3">
              <span className="font-mono text-brand-red text-[9px] font-black uppercase tracking-widest">// STEP 03</span>
              <h3 className="font-display font-black text-lg text-slate-900 dark:text-white uppercase leading-none mt-0.5">
                CARGO DETAILS & PHYSICAL ENVELOPE
              </h3>
            </div>

            <div className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-[10px] font-mono text-slate-500 font-extrabold uppercase tracking-wide">Shipment / Trailer Type required *</label>
                <select
                  name="shipmentType"
                  value={formData.shipmentType}
                  onChange={handleInputChange}
                  className={`w-full px-3.5 py-2.5 text-xs rounded border outline-none focus:ring-1 focus:ring-brand-red/25 ${
                    darkMode ? 'bg-slate-950 border-slate-800 text-white focus:border-brand-red' : 'bg-slate-50 border-slate-200 focus:border-brand-red'
                  }`}
                >
                  {shipmentOptions.map((opt, i) => (
                    <option key={i} value={opt}>{opt}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-mono text-slate-500 font-extrabold uppercase tracking-wide">Total Shipment Gross Weight *</label>
                  <input
                    type="text"
                    required
                    name="weight"
                    value={formData.weight}
                    onChange={handleInputChange}
                    placeholder="e.g. 24000 kgs or 52800 lbs"
                    className={`w-full px-3.5 py-2.5 text-xs rounded border outline-none focus:ring-1 focus:ring-brand-red/25 ${
                      darkMode ? 'bg-slate-950 border-slate-800 text-white focus:border-brand-red' : 'bg-slate-50 border-slate-200 focus:border-brand-red'
                    }`}
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-mono text-slate-500 font-extrabold uppercase tracking-wide font-bold">Physical Envelope Dimensions *</label>
                  <input
                    type="text"
                    required
                    name="dimensions"
                    value={formData.dimensions}
                    onChange={handleInputChange}
                    placeholder="e.g. 53ft Standard Dry Van or 12 pallets L-W-H"
                    className={`w-full px-3.5 py-2.5 text-xs rounded border outline-none focus:ring-1 focus:ring-brand-red/25 ${
                      darkMode ? 'bg-slate-950 border-slate-800 text-white focus:border-brand-red' : 'bg-slate-50 border-slate-200 focus:border-brand-red'
                    }`}
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-mono text-slate-500 font-extrabold uppercase tracking-wide">Special Dispatch Requirements / Temperature profiles</label>
                <textarea
                  rows={3}
                  name="specialRequirements"
                  value={formData.specialRequirements}
                  onChange={handleInputChange}
                  placeholder="e.g. Maintain continuous reefer climate at -18 degrees C. Double driver dispatch required. C-TPAT broker pre-notified..."
                  className={`w-full px-3.5 py-2.5 text-xs rounded border outline-none focus:ring-1 focus:ring-brand-red/25 ${
                    darkMode ? 'bg-slate-950 border-slate-800 text-white focus:border-brand-red' : 'bg-slate-50 border-slate-200 focus:border-brand-red'
                  }`}
                />
              </div>
            </div>

            <div className="pt-6 border-t border-slate-100 dark:border-slate-800/60 flex justify-between">
              <button
                type="button"
                onClick={handlePrevStep}
                className="text-slate-500 hover:text-slate-850 dark:hover:text-white font-display font-bold text-xs tracking-wider uppercase flex items-center gap-1"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>BACK</span>
              </button>

              <button
                type="submit"
                disabled={formLoading}
                className="bg-brand-red hover:bg-brand-red-hover text-white font-display font-black text-xs tracking-wider uppercase px-8 py-3 rounded-lg active:scale-95 shadow transition disabled:opacity-50 flex items-center gap-1.5 shadow-brand-red/10"
              >
                <span>{formLoading ? 'TRANSMITTING INTAKE...' : 'DISPATCH RATE INQUIRY'}</span>
                <CheckCircle className="w-4 h-4" />
              </button>
            </div>
          </form>
        )}

        {/* Step 4: Submission success summary Ticket */}
        {currentStep === 4 && (
          <div className="space-y-8 animate-fade-in text-left py-4">
            
            <div className="text-center space-y-3">
              <div className="w-16 h-16 bg-brand-red/10 text-brand-red rounded-full flex items-center justify-center mx-auto border border-brand-red/25">
                <CheckCircle className="w-8 h-8" />
              </div>
              <h2 className="font-display font-black text-2xl uppercase tracking-tight text-slate-900 dark:text-white">
                RATE DOSSIER DISPATCHED SECURELY
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 max-w-lg mx-auto leading-relaxed font-light">
                Your cargo transit request has been registered in our central dispatch system. A regional accounts manager will verify lane capacities and contact you with structured prices.
              </p>
            </div>

            {/* Structured Invoice-style cargo ticket */}
            <div className="bg-slate-950 text-slate-200 rounded-xl border border-slate-800 overflow-hidden font-mono text-[11px] max-w-xl mx-auto shadow-2xl relative">
              
              {/* Ticket header strip */}
              <div className="bg-slate-900 px-6 py-4 border-b border-slate-800 flex justify-between items-center">
                <div>
                  <p className="text-[10px] text-brand-red font-bold uppercase tracking-widest">// POLARIS TRANSPORT TICKET</p>
                  <p className="text-white font-bold uppercase mt-0.5">Dossier ID: {submissionId}</p>
                </div>
                <Anchor className="w-5 h-5 text-brand-red" />
              </div>

              {/* Ticket details body */}
              <div className="p-6 space-y-4">
                
                <div className="grid grid-cols-2 gap-4 pb-3 border-b border-dashed border-slate-800">
                  <div>
                    <span className="text-slate-500 block uppercase">Commercial Client:</span>
                    <span className="text-white font-bold">{formData.companyName}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block uppercase">Accounts Liaison:</span>
                    <span className="text-white font-bold">{formData.contactName}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 pb-3 border-b border-dashed border-slate-800">
                  <div>
                    <span className="text-slate-500 block uppercase">Routing Origin:</span>
                    <span className="text-white font-bold">{formData.originCity}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block uppercase">Routing Destination:</span>
                    <span className="text-white font-bold">{formData.destinationCity}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 pb-3 border-b border-dashed border-slate-800">
                  <div>
                    <span className="text-slate-500 block uppercase">Selected Shipment:</span>
                    <span className="text-brand-red font-bold">{formData.shipmentType}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block uppercase">Dossier Weight:</span>
                    <span className="text-white font-bold">{formData.weight}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <span className="text-slate-500 block uppercase">Pickup Target:</span>
                    <span className="text-white font-bold">{formData.pickupDate}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block uppercase">Dossier Status:</span>
                    <span className="bg-brand-red/20 text-brand-red font-bold px-2 py-0.5 rounded">PENDING REPRISE</span>
                  </div>
                </div>

              </div>

              {/* Ticket Footer strip */}
              <div className="bg-slate-900/45 px-6 py-3.5 border-t border-slate-800 flex justify-between items-center text-[10px] text-slate-500">
                <span>EST RESPONSE TIME: &lt; 120 MINS</span>
                <span>C-TPAT / PIP COMPLIANT TRANSIT</span>
              </div>

            </div>

            {/* Reset buttons */}
            <div className="pt-6 border-t border-slate-100 dark:border-slate-800 flex justify-center gap-4">
              <button
                type="button"
                onClick={resetForm}
                className="bg-[#0b192c] hover:bg-[#15253b] text-white font-mono text-[10px] font-bold px-6 py-3 rounded border border-slate-800 transition"
              >
                REQUEST RATES FOR ANOTHER SHIFT
              </button>
              
              <button
                type="button"
                onClick={() => setCurrentTab('home')}
                className="bg-brand-red hover:bg-brand-red-hover text-white font-display font-black text-xs tracking-wider uppercase px-6 py-3 rounded shadow transition shadow-brand-red/10"
              >
                RETURN HOME
              </button>
            </div>

          </div>
        )}
      </GlassCard>

    </div>
  );
}
