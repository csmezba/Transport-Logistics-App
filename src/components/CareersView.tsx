import React, { useState } from 'react';
import { Briefcase, MapPin, Clock, ShieldCheck, ArrowRight, X, FileText, CheckCircle, Upload, Info } from 'lucide-react';
import { Breadcrumb, SectionHeader, GlassCard } from './UIComponents';
import { JOB_LISTINGS } from '../data';
import { JobListing, JobApplication } from '../types';

interface CareersViewProps {
  setCurrentTab: (tab: string) => void;
  lang: 'EN' | 'FR';
  darkMode: boolean;
}

export default function CareersView({ setCurrentTab, lang, darkMode }: CareersViewProps) {
  const [selectedJob, setSelectedJob] = useState<JobListing | null>(null);
  const [applyModalOpen, setApplyModalOpen] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  
  // Form State
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    coverLetter: '',
    resumeName: ''
  });
  const [formSuccess, setFormSuccess] = useState(false);
  const [formLoading, setFormLoading] = useState(false);
  const [formError, setFormError] = useState('');

  const breadcrumbPaths = [
    { label: lang === 'EN' ? 'HOME' : 'ACCUEIL', tab: 'home' },
    { label: lang === 'EN' ? 'CAREERS AT POLARIS' : 'CARRIÈRES DE POLARIS', tab: 'careers' }
  ];

  const benefits = [
    { title: lang === 'EN' ? 'Pristine Class 8 Fleet' : 'Flotte de classe 8 impeccable', desc: lang === 'EN' ? 'Dedicated Peterbilts and Volvos equipped with luxury mattresses, fridges, and automated in-cab safety telemetry.' : 'Peterbilt et Volvo équipés de matelas de luxe, réfrigérateurs et systèmes de sécurité.' },
    { title: lang === 'EN' ? 'Premium Healthcare' : 'Assurance Santé de Pointe', desc: lang === 'EN' ? 'Fully subsidized medical, prescription, vision, and physical therapy plans for you and your dependents from Day 1.' : 'Régimes médicaux, ophtalmologiques et de physiothérapie subventionnés dès le premier jour.' },
    { title: lang === 'EN' ? 'RRSP Pension Matching' : 'Cotisations RÉR Égalées', desc: lang === 'EN' ? 'Robust retirement mapping with progressive corporate pension matching up to 5% of gross earnings annually.' : 'Plan de retraite robuste avec cotisations de l\'entreprise égalées jusqu\'à 5% par an.' }
  ];

  const handleApplyClick = (job: JobListing) => {
    setSelectedJob(job);
    setApplyModalOpen(true);
    setFormSuccess(false);
    setFormError('');
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const file = e.dataTransfer.files[0];
      if (file.type === 'application/pdf' || file.name.endsWith('.pdf')) {
        setFormData(prev => ({ ...prev, resumeName: file.name }));
      } else {
        setFormError('Please upload a standard PDF format resume document.');
      }
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      setFormData(prev => ({ ...prev, resumeName: file.name }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone || !formData.resumeName) {
      setFormError('All asterisk (*) fields and PDF resume upload are required.');
      return;
    }

    setFormLoading(true);
    setFormError('');

    try {
      const response = await fetch('/api/applications', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          jobId: selectedJob?.id || 'general',
          jobTitle: selectedJob?.title || 'General Hiring Portal',
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          coverLetter: formData.coverLetter,
          resumeName: formData.resumeName
        })
      });

      const resData = await response.json();
      if (resData.success) {
        setFormSuccess(true);
        setFormData({
          name: '',
          email: '',
          phone: '',
          coverLetter: '',
          resumeName: ''
        });
      } else {
        setFormError(resData.message || 'Failed to submit application dossier.');
      }
    } catch (err) {
      setFormError('Failed to contact Polaris dispatch servers. Please check network connection.');
    } finally {
      setFormLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24 text-left">
      <Breadcrumb paths={breadcrumbPaths} onNavigate={setCurrentTab} darkMode={darkMode} />
      
      {/* Careers Heading Section */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-24">
        <div className="lg:col-span-7 space-y-6">
          <SectionHeader
            badge={lang === 'EN' ? 'RECRUITING SAFETY-ORIENTED DRIVERS & ANALYSTS' : 'RECRUTEMENT DE TALENTS'}
            title={lang === 'EN' ? 'STEER YOUR FUTURE WITH CANADA’S ELITE LOGISTICS' : 'DIRIGEZ VOTRE AVENIR AVEC L\'ÉLITE DE LA LOGISTIQUE'}
            subtitle={lang === 'EN'
              ? 'Our roadway is paved with respect, premium paid mileage tiers, comprehensive healthcare allowances, and class-A terminal safety records.'
              : 'Notre route est jalonnée de respect, d\'indemnités kilométriques avantageuses, de soins complets et de terminaux sécurisés.'}
            darkMode={darkMode}
          />
          <p className="text-xs sm:text-sm text-slate-800 dark:text-slate-200 font-medium leading-relaxed">
            {lang === 'EN'
              ? 'Whether in our automated warehouses, command central logistics desk, or piloting our modern aerodynamic long-haul tractors, Polaris provides the structure to support your professional timeline. Join a Canadian family-centric shipping legacy built on technical safety and environmental responsibility.'
              : 'Que ce soit dans nos entrepôts automatisés, notre poste de contrôle de répartition ou au volant de nos camions long-courriers, Polaris vous offre une structure solide. Rejoignez une tradition de transport familiale axée sur la sécurité et la transition écologique.'}
          </p>
        </div>

        {/* Culture Hero Image */}
        <div className="lg:col-span-5">
          <div className="rounded-2xl overflow-hidden shadow-xl border border-slate-200 dark:border-slate-850 p-1 bg-slate-900/10">
            <img 
              src="https://images.unsplash.com/photo-1542282088-fe8426682b8f?auto=format&fit=crop&q=80&w=600" 
              alt="Polaris Professional Driving Crew" 
              className="rounded-xl w-full h-[320px] object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>

      {/* Corporate Benefits list */}
      <section className="mb-24">
        <SectionHeader
          badge={lang === 'EN' ? 'REWARD METRICS & COMPENSATIONS' : 'AVANTAGES & COMPENSATIONS'}
          title={lang === 'EN' ? 'WHY WE STAND APART ON THE COMMERCIAL GRID' : 'POURQUOI NOUS NOUS DISTINGUONS'}
          centered
          darkMode={darkMode}
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-6">
          {benefits.map((b, i) => (
            <GlassCard key={i} darkMode={darkMode} className="text-left space-y-4">
              <div className="w-10 h-10 bg-brand-red/10 rounded-lg flex items-center justify-center text-brand-red">
                <ShieldCheck className="w-5 h-5 animate-pulse" />
              </div>
              <h4 className="font-display font-extrabold text-base text-slate-900 dark:text-white leading-tight">
                {b.title}
              </h4>
              <p className="text-xs leading-relaxed text-slate-805 dark:text-slate-200 font-medium">
                {b.desc}
              </p>
            </GlassCard>
          ))}
        </div>
      </section>

      {/* Active Job Postings Grid */}
      <section className="mb-24">
        <SectionHeader
          badge={lang === 'EN' ? 'IMMEDIATE OPENINGS & PILOTS RECRUITING' : 'POSTES À POURVOIR'}
          title={lang === 'EN' ? 'ACTIVE CAREER LISTINGS' : 'OFFRES D\'EMPLOI EN COURS'}
          subtitle={lang === 'EN'
            ? 'We are actively reviewing submissions for regional corridors and logistical hubs. Apply online immediately below.'
            : 'Nous examinons activement les candidatures pour nos corridors régionaux et nos centres de transit.'}
          darkMode={darkMode}
        />

        <div className="space-y-6 pt-6">
          {JOB_LISTINGS.map(job => (
            <div 
              key={job.id}
              className={`rounded-xl border p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center transition hover:border-brand-red/35 ${
                darkMode ? 'bg-slate-900/40 border-slate-850 text-white' : 'bg-white border-slate-200/70 shadow-sm'
              }`}
            >
              {/* Job Summary Left Column */}
              <div className="lg:col-span-8 space-y-4 text-left">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="bg-brand-red/10 text-brand-red border border-brand-red/25 text-[9px] font-mono font-bold uppercase px-2.5 py-1 rounded">
                    {job.department}
                  </span>
                  <span className="text-slate-800 dark:text-slate-200 font-mono text-xs flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" />
                    {job.location}
                  </span>
                  <span className="text-slate-800 dark:text-slate-200 font-mono text-xs flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {job.type}
                  </span>
                </div>

                <h3 className="font-display font-black text-xl text-slate-900 dark:text-white uppercase leading-snug">
                  {job.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-800 dark:text-slate-200 font-medium leading-relaxed">
                  {job.description}
                </p>
              </div>

              {/* Action Button Right Column */}
              <div className="lg:col-span-4 lg:text-right shrink-0">
                <button
                  onClick={() => handleApplyClick(job)}
                  className="w-full lg:w-auto bg-[#0b192c] dark:bg-brand-red hover:bg-[#12243d] dark:hover:bg-brand-red-hover text-white dark:text-white font-display font-black text-xs tracking-wider uppercase px-6 py-3.5 rounded-lg active:scale-95 transition-all inline-flex items-center justify-center gap-1.5 shadow shadow-brand-red/10"
                >
                  <span>SUBMIT APPLICATION DOSSIER</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Application Modal Popup */}
      {applyModalOpen && selectedJob && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div 
            className={`w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden text-left relative animate-scale-up ${
              darkMode ? 'bg-slate-900 border border-slate-800 text-white' : 'bg-white text-slate-900'
            }`}
          >
            {/* Modal Header */}
            <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex justify-between items-start">
              <div>
                <span className="text-[10px] font-mono text-brand-red font-bold tracking-widest uppercase">// DRIVER & OPERATIONS INTAKE</span>
                <h2 className="font-display font-black text-lg sm:text-xl text-slate-900 dark:text-white uppercase truncate max-w-[450px]">
                  Apply: {selectedJob.title}
                </h2>
                <p className="text-xs text-slate-700 dark:text-slate-200 font-mono mt-0.5">
                  Dept: {selectedJob.department} | Loc: {selectedJob.location}
                </p>
              </div>
              
              <button 
                onClick={() => setApplyModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-white p-1 rounded-full transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Form */}
            <form onSubmit={handleSubmit} className="p-6 space-y-6">
              {formError && (
                <div className="bg-red-500/10 border border-red-500/30 text-red-500 rounded-lg p-3.5 text-xs flex items-center gap-2 font-mono">
                  <Info className="w-4.5 h-4.5" />
                  <span>{formError}</span>
                </div>
              )}

              {formSuccess ? (
                <div className="text-center py-12 space-y-4 animate-fade-in">
                  <div className="w-16 h-16 bg-brand-red/10 text-brand-red rounded-full flex items-center justify-center mx-auto border border-brand-red/20">
                    <CheckCircle className="w-8 h-8" />
                  </div>
                  <h3 className="font-display font-black text-xl uppercase text-slate-900 dark:text-white">DOSSIER RECEIVED SECURELY</h3>
                  <p className="text-xs text-slate-800 dark:text-slate-200 max-w-md mx-auto leading-relaxed font-medium">
                    Thank you, {formData.name || 'Candidate'}. Our driver recruitment or logistics dispatch supervisor will review your CV abstract and contact you at {formData.email || 'your email'} within 3 business days.
                  </p>
                  <button
                    type="button"
                    onClick={() => setApplyModalOpen(false)}
                    className="bg-brand-red hover:bg-brand-red-hover text-white font-display font-bold text-xs tracking-wider uppercase px-6 py-2.5 rounded transition shadow shadow-brand-red/15"
                  >
                    CLOSE PORTAL
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  
                  {/* Grid fields */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-mono text-slate-800 dark:text-slate-200 font-extrabold uppercase tracking-wide">Full Name *</label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                        placeholder="Jean-Pierre Beliveau"
                        className={`w-full px-3 py-2 text-xs rounded border outline-none focus:ring-1 focus:ring-brand-red/25 ${
                          darkMode ? 'bg-slate-950 border-slate-800 text-white focus:border-brand-red' : 'bg-slate-50 border-slate-200 focus:border-brand-red'
                        }`}
                      />
                    </div>
                    
                    <div className="space-y-1">
                      <label className="text-[10px] font-mono text-slate-800 dark:text-slate-200 font-extrabold uppercase tracking-wide font-bold font-bold">Email Address *</label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                        placeholder="jp.beliveau79@gmail.com"
                        className={`w-full px-3 py-2 text-xs rounded border outline-none focus:ring-1 focus:ring-brand-red/25 ${
                          darkMode ? 'bg-slate-950 border-slate-800 text-white focus:border-brand-red' : 'bg-slate-50 border-slate-200 focus:border-brand-red'
                        }`}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-mono text-slate-800 dark:text-slate-200 font-extrabold uppercase tracking-wide">Phone Number *</label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                        placeholder="+1 (514) 555-2345"
                        className={`w-full px-3 py-2 text-xs rounded border outline-none focus:ring-1 focus:ring-brand-red/25 ${
                          darkMode ? 'bg-slate-950 border-slate-800 text-white focus:border-brand-red' : 'bg-slate-50 border-slate-200 focus:border-brand-red'
                        }`}
                      />
                    </div>
                    
                    <div className="space-y-1">
                      <label className="text-[10px] font-mono text-slate-800 dark:text-slate-200 font-extrabold uppercase tracking-wide">Attached CV Resume (PDF Format) *</label>
                      <div className="relative">
                        <input
                          type="text"
                          readOnly
                          value={formData.resumeName}
                          placeholder="Drag & drop or browse below"
                          className={`w-full pl-3 pr-8 py-2 text-xs rounded border outline-none ${
                            darkMode ? 'bg-slate-950/40 border-slate-800 text-slate-400' : 'bg-slate-100 border-slate-200 text-slate-500'
                          }`}
                        />
                        <FileText className="absolute right-2.5 top-2 w-4.5 h-4.5 text-slate-500" />
                      </div>
                    </div>
                  </div>

                  {/* Drag and drop zone */}
                  <div 
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    className={`border-2 border-dashed rounded-lg p-6 text-center transition ${
                      isDragging 
                        ? 'border-brand-red bg-brand-red/5' 
                        : (darkMode ? 'border-slate-800 hover:border-slate-700 bg-slate-950/40' : 'border-slate-300 hover:border-slate-400 bg-slate-50')
                    }`}
                  >
                    <Upload className="w-8 h-8 text-slate-400 mx-auto mb-2" />
                    <p className="text-xs font-semibold">{lang === 'EN' ? 'Drag & Drop PDF CV abstract' : 'Glissez-déposez votre CV PDF'}</p>
                    <p className="text-[10px] text-slate-800 dark:text-slate-200 font-mono mt-0.5">Maximum file upload envelope: 10MB</p>
                    
                    {/* Manual browse input */}
                    <label className="mt-3.5 inline-block bg-slate-900 hover:bg-slate-800 dark:bg-slate-800 dark:hover:bg-slate-700 text-white font-mono text-[9px] font-bold px-3 py-1.5 rounded cursor-pointer uppercase transition">
                      {lang === 'EN' ? 'Manual Browse' : 'Parcourir un fichier'}
                      <input 
                        type="file" 
                        accept=".pdf"
                        onChange={handleFileChange}
                        className="hidden" 
                      />
                    </label>
                  </div>

                  {/* Cover letter notes */}
                  <div className="space-y-1">
                    <label className="text-[10px] font-mono text-slate-800 dark:text-slate-200 font-extrabold uppercase tracking-wide">Statement of Qualifications & Experience</label>
                    <textarea
                      rows={3}
                      value={formData.coverLetter}
                      onChange={(e) => setFormData(prev => ({ ...prev, coverLetter: e.target.value }))}
                      placeholder="Detail your driving abstracts clean records, or logistical consulting accomplishments..."
                      className={`w-full px-3 py-2 text-xs rounded border outline-none focus:ring-1 focus:ring-brand-red/25 ${
                        darkMode ? 'bg-slate-950 border-slate-800 text-white focus:border-brand-red' : 'bg-slate-50 border-slate-200 focus:border-brand-red'
                      }`}
                    />
                  </div>

                  {/* Submit buttons */}
                  <div className="pt-4 flex justify-end gap-3 border-t border-slate-100 dark:border-slate-800/80">
                    <button
                      type="button"
                      onClick={() => setApplyModalOpen(false)}
                      className="px-4 py-2 text-xs font-bold text-slate-800 dark:text-slate-200 hover:text-slate-950 dark:hover:text-white"
                    >
                      CANCEL
                    </button>
                    <button
                      type="submit"
                      disabled={formLoading}
                      className="bg-brand-red hover:bg-brand-red-hover text-white font-display font-black text-xs tracking-wider uppercase px-6 py-2.5 rounded shadow transition active:scale-95 disabled:opacity-50"
                    >
                      {formLoading ? 'DISPATCHING DOSSIER...' : 'DISPATCH DOSSIER APPLICATION'}
                    </button>
                  </div>

                </div>
              )}
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
