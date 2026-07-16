import React, { useState } from 'react';
import { Mail, Phone, Clock, MapPin, Building, ShieldAlert, CheckCircle, Info, Send } from 'lucide-react';
import { Breadcrumb, SectionHeader, GlassCard } from './UIComponents';
import { OFFICE_LOCATIONS } from '../data';

interface ContactViewProps {
  setCurrentTab: (tab: string) => void;
  lang: 'EN' | 'FR';
  darkMode: boolean;
}

export default function ContactView({ setCurrentTab, lang, darkMode }: ContactViewProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    subject: lang === 'EN' ? 'General Commercial Inquiry' : 'Demande générale',
    message: ''
  });
  const [formSuccess, setFormSuccess] = useState(false);
  const [formLoading, setFormLoading] = useState(false);
  const [formError, setFormError] = useState('');

  const breadcrumbPaths = [
    { label: lang === 'EN' ? 'HOME' : 'ACCUEIL', tab: 'home' },
    { label: lang === 'EN' ? 'CONTACT CHANNELS' : 'CONTACT & ADRESSES', tab: 'contact' }
  ];

  const subjects = [
    lang === 'EN' ? 'General Commercial Inquiry' : 'Demande Commerciale Générale',
    lang === 'EN' ? 'Emergency Reefer Divert' : 'Dérivation d\'Urgence Réfrigérée',
    lang === 'EN' ? 'Intermodal / Ocean Freight Rates' : 'Tarifs Intermodaux / Fret Maritime',
    lang === 'EN' ? 'Warehouse & 3PL Integration' : 'Intégration d\'Entrepôt & 3PL',
    lang === 'EN' ? 'Driver Recruitment Queries' : 'Recrutement des Chauffeurs Class 1'
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone || !formData.message) {
      setFormError(lang === 'EN' ? 'Please fill out all required fields.' : 'Veuillez remplir tous les champs obligatoires.');
      return;
    }

    setFormLoading(true);
    setFormError('');

    try {
      const res = await fetch('/api/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await res.json();
      if (data.success) {
        setFormSuccess(true);
        setFormData({
          name: '',
          email: '',
          phone: '',
          company: '',
          subject: lang === 'EN' ? 'General Commercial Inquiry' : 'Demande générale',
          message: ''
        });
      } else {
        setFormError(data.message || 'Submission failed');
      }
    } catch (err) {
      setFormError(lang === 'EN' ? 'Connection to server failed. Please try again.' : 'Échec de la connexion. Veuillez réessayer.');
    } finally {
      setFormLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24 text-left">
      <Breadcrumb paths={breadcrumbPaths} onNavigate={setCurrentTab} darkMode={darkMode} />

      <SectionHeader
        badge={lang === 'EN' ? 'SECURE DISPATCH CHANNELS' : 'COORDONNÉES & COMMUNICATIONS'}
        title={lang === 'EN' ? 'CONNECT WITH DISPATCH AND ADVISORS' : 'COMMUNIQUEZ AVEC NOS CONSEILLERS'}
        subtitle={lang === 'EN'
          ? 'Initiate commercial inquiries, audit existing routing schedules, or connect directly with our regional trans-border dispatch hubs.'
          : 'Initiez des demandes de tarifs, auditez vos calendriers de transit ou contactez nos terminaux frontaliers.'}
        darkMode={darkMode}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pt-6">
        
        {/* Left Column: Form Inquiry */}
        <div className="lg:col-span-7">
          <GlassCard darkMode={darkMode} className="p-8">
            <span className="font-mono text-brand-red text-[10px] font-bold tracking-widest uppercase">// SECURE MESSAGE INTAKE</span>
            <h3 className="font-display font-bold text-xl text-slate-900 dark:text-white mb-6 uppercase">
              {lang === 'EN' ? 'OPERATIONS INQUIRY PROTOCOL' : 'PROTOCOLE DE SOUVENANCE'}
            </h3>

            {formSuccess ? (
              <div className="text-center py-12 space-y-6 animate-fade-in">
                <div className="w-16 h-16 bg-brand-red/10 text-brand-red rounded-full flex items-center justify-center mx-auto border border-brand-red/25">
                  <CheckCircle className="w-8 h-8" />
                </div>
                <div className="space-y-2">
                  <h4 className="font-display font-black text-lg text-slate-900 dark:text-white uppercase">
                    {lang === 'EN' ? 'TRANSMISSION COMPLETE' : 'COMMUNICATION ENREGISTRÉE'}
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-mono">
                    {lang === 'EN' ? 'Inquiry logged into Polaris dispatch grid successfully.' : 'Demande enregistrée avec succès dans le réseau Polaris.'}
                  </p>
                </div>
                <button
                  onClick={() => setFormSuccess(false)}
                  className="bg-brand-red hover:bg-brand-red-hover text-white font-display font-bold text-xs tracking-wider uppercase px-6 py-2.5 rounded transition"
                >
                  {lang === 'EN' ? 'SUBMIT ANOTHER INQUIRY' : 'AUTRE INQUIRY'}
                </button>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-[10px] font-mono uppercase font-bold text-slate-400 mb-1.5">
                      {lang === 'EN' ? 'Your Name *' : 'Votre Nom *'}
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      className={`w-full px-3 py-2 text-xs rounded border outline-none focus:ring-1 focus:ring-brand-red/25 ${
                        darkMode 
                          ? 'bg-slate-950 border-slate-800 text-white focus:border-brand-red' 
                          : 'bg-slate-50 border-slate-200 focus:border-brand-red'
                      }`}
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono uppercase font-bold text-slate-400 mb-1.5">
                      {lang === 'EN' ? 'Corporate Email *' : 'Courriel corporatif *'}
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      className={`w-full px-3 py-2 text-xs rounded border outline-none focus:ring-1 focus:ring-brand-red/25 ${
                        darkMode 
                          ? 'bg-slate-950 border-slate-800 text-white focus:border-brand-red' 
                          : 'bg-slate-50 border-slate-200 focus:border-brand-red'
                      }`}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-[10px] font-mono uppercase font-bold text-slate-400 mb-1.5">
                      {lang === 'EN' ? 'Phone Number *' : 'Téléphone *'}
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleInputChange}
                      className={`w-full px-3 py-2 text-xs rounded border outline-none focus:ring-1 focus:ring-brand-red/25 ${
                        darkMode 
                          ? 'bg-slate-950 border-slate-800 text-white focus:border-brand-red' 
                          : 'bg-slate-50 border-slate-200 focus:border-brand-red'
                      }`}
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono uppercase font-bold text-slate-400 mb-1.5">
                      {lang === 'EN' ? 'Company Name' : 'Nom de l\'entreprise'}
                    </label>
                    <input
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleInputChange}
                      className={`w-full px-3 py-2 text-xs rounded border outline-none focus:ring-1 focus:ring-brand-red/25 ${
                        darkMode 
                          ? 'bg-slate-950 border-slate-800 text-white focus:border-brand-red' 
                          : 'bg-slate-50 border-slate-200 focus:border-brand-red'
                      }`}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-mono uppercase font-bold text-slate-400 mb-1.5">
                    {lang === 'EN' ? 'Select Subject Protocol' : 'Sujet du protocole'}
                  </label>
                  <select
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    className={`w-full px-3 py-2 text-xs rounded border outline-none focus:ring-1 focus:ring-brand-red/25 ${
                      darkMode 
                        ? 'bg-slate-950 border-slate-800 text-white focus:border-brand-red' 
                        : 'bg-slate-50 border-slate-200 focus:border-brand-red'
                    }`}
                  >
                    {subjects.map((sub, i) => (
                      <option key={i} value={sub}>{sub}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-mono uppercase font-bold text-slate-400 mb-1.5">
                    {lang === 'EN' ? 'Your Inquiry Message *' : 'Votre message d\'enquête *'}
                  </label>
                  <textarea
                    name="message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder={lang === 'EN' ? 'Describe your lanes, volume requirements, or equipment requests...' : 'Décrivez vos couloirs, volumes ou besoins...'}
                    className={`w-full px-3 py-2 text-xs rounded border outline-none focus:ring-1 focus:ring-brand-red/25 ${
                      darkMode 
                        ? 'bg-slate-950 border-slate-800 text-white focus:border-brand-red' 
                        : 'bg-slate-50 border-slate-200 focus:border-brand-red'
                    }`}
                  />
                </div>

                {formError && (
                  <div className="flex items-center gap-2 text-xs text-red-500 font-mono bg-red-500/10 p-3 rounded border border-red-500/20">
                    <ShieldAlert className="w-4 h-4 shrink-0" />
                    <span>{formError}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={formLoading}
                  className="bg-brand-red hover:bg-brand-red-hover text-white font-display font-black text-xs tracking-wider uppercase px-6 py-3 rounded shadow transition active:scale-95 disabled:opacity-50 flex items-center gap-1.5 ml-auto"
                >
                  <span>{formLoading ? 'TRANSMITTING...' : 'DISPATCH INQUIRY'}</span>
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            )}
          </GlassCard>
        </div>

        {/* Right Column: Key Contacts & Hub locations */}
        <div className="lg:col-span-5 space-y-6">
          <GlassCard darkMode={darkMode} className="p-6 text-left space-y-4">
            <span className="font-mono text-brand-red text-[10px] font-bold tracking-widest uppercase">// HOTLINE CONNECTIVITY</span>
            <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white uppercase leading-none">PRIMARY DISPATCH DESK</h3>

            <div className="space-y-4 pt-2">
              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-full bg-brand-red/10 flex items-center justify-center text-brand-red shrink-0">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-xs text-slate-400 uppercase tracking-widest">// CENTRAL DISPATCH</h4>
                  <p className="text-sm font-bold text-slate-800 dark:text-slate-100">1 (800) 555-7652</p>
                  <span className="text-[10px] text-brand-red font-mono font-bold uppercase">24 Hours / 7 Days</span>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-full bg-brand-red/10 flex items-center justify-center text-brand-red shrink-0">
                  <Building className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-xs text-slate-400 uppercase tracking-widest">// CUSTOMS COMPLIANCE</h4>
                  <p className="text-sm font-bold text-slate-800 dark:text-slate-100">+1 (514) 555-0199</p>
                  <span className="text-[10px] text-brand-red font-mono font-bold uppercase">24 Hours / 365 Days</span>
                </div>
              </div>
            </div>
          </GlassCard>

          <GlassCard darkMode={darkMode} className="p-6 text-left space-y-4">
            <div className="flex gap-2">
              <Info className="w-4 h-4 text-brand-red shrink-0 mt-0.5" />
              <p className="text-[11px] leading-relaxed text-slate-500 dark:text-slate-400 font-light">
                All trans-border operations are C-TPAT & PIP registered. Standard lanes are monitored via active geofenced satellite telemetry, providing direct API position updates.
              </p>
            </div>
          </GlassCard>
        </div>

      </div>

      {/* Office Hub Location Cards */}
      <div className="mt-24 space-y-8">
        <SectionHeader
          badge="OUR PHYSICAL NETWORK NODES"
          title="REGIONAL TERMINALS & TRANSIT OFFICES"
          subtitle="Direct contact information and coordinates for our high-capacity logistics terminals."
          centered
          darkMode={darkMode}
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-6">
          {OFFICE_LOCATIONS.map((loc, i) => (
            <div
              key={i}
              className={`p-6 rounded-xl border text-left flex flex-col justify-between min-h-[220px] transition hover:border-brand-red/35 hover:shadow ${
                darkMode 
                  ? 'bg-slate-900/40 border-slate-850' 
                  : 'bg-white border-slate-200 shadow-sm'
              }`}
            >
              <div className="space-y-3">
                <div className="flex justify-between items-start border-b dark:border-slate-800 pb-2">
                  <h4 className="font-display font-black text-base text-slate-900 dark:text-white uppercase">
                    {loc.city}
                  </h4>
                  <span className="bg-slate-100 dark:bg-slate-950 font-mono text-[9px] font-bold px-2 py-0.5 text-slate-500 dark:text-slate-400 rounded">
                    {loc.role.split(',')[0]}
                  </span>
                </div>

                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed flex gap-2 font-light">
                  <MapPin className="w-4 h-4 text-brand-red shrink-0 mt-0.5" />
                  <span>{loc.address}</span>
                </p>
              </div>

              <div className="mt-6 pt-3 border-t dark:border-slate-800 text-[11px] font-mono text-slate-500 space-y-1.5">
                <p className="flex justify-between"><span>Dispatch Desk:</span> <span className="font-bold text-slate-900 dark:text-white">{loc.phone}</span></p>
                <p className="flex justify-between"><span>Email:</span> <span className="font-bold text-brand-red">{loc.email}</span></p>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
