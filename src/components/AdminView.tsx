import React, { useState, useEffect } from 'react';
import { Lock, FileText, CheckCircle, Clock, AlertCircle, RefreshCw, Layers, ShieldCheck, Mail, Briefcase, Settings, Sliders, ToggleLeft, ToggleRight } from 'lucide-react';
import { QuoteRequest, JobApplication, ContactMessage, SystemAnalytics } from '../types';

interface AdminViewProps {
  lang: 'EN' | 'FR';
  darkMode: boolean;
}

export default function AdminView({ lang, darkMode }: AdminViewProps) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [activeSubTab, setActiveSubTab] = useState<'quotes' | 'applications' | 'messages' | 'settings'>('quotes');

  // Backend States
  const [analytics, setAnalytics] = useState<SystemAnalytics | null>(null);
  const [quotes, setQuotes] = useState<QuoteRequest[]>([]);
  const [applications, setApplications] = useState<JobApplication[]>([]);
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [settings, setSettings] = useState({ maintenanceMode: false, adminEmail: '', emergencyBanner: '' });
  const [loading, setLoading] = useState(false);
  const [actionLoadingId, setActionLoadingId] = useState<string | null>(null);

  useEffect(() => {
    // Check local storage for pre-existing session
    const token = localStorage.getItem('polaris_admin_token');
    if (token) {
      setIsAuthenticated(true);
    }
  }, []);

  useEffect(() => {
    if (isAuthenticated) {
      fetchData();
    }
  }, [isAuthenticated]);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [analyticsRes, quotesRes, appsRes, msgsRes, settingsRes] = await Promise.all([
        fetch('/api/analytics').then(r => r.json()),
        fetch('/api/quotes').then(r => r.json()),
        fetch('/api/applications').then(r => r.json()),
        fetch('/api/messages').then(r => r.json()),
        fetch('/api/settings').then(r => r.json())
      ]);

      if (analyticsRes.success) setAnalytics(analyticsRes.analytics);
      if (quotesRes.success) setQuotes(quotesRes.quotes);
      if (appsRes.success) setApplications(appsRes.applications);
      if (msgsRes.success) setMessages(msgsRes.messages);
      if (settingsRes.success) setSettings(settingsRes.settings);
    } catch (err) {
      console.error('Failed to load portal data:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });
      const data = await res.json();
      if (data.success) {
        localStorage.setItem('polaris_admin_token', data.token);
        setIsAuthenticated(true);
      } else {
        setLoginError(lang === 'EN' ? 'Invalid credentials' : 'Identifiants invalides');
      }
    } catch (err) {
      setLoginError(lang === 'EN' ? 'Connection to server failed' : 'Échec de connexion');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('polaris_admin_token');
    setIsAuthenticated(false);
    setUsername('');
    setPassword('');
  };

  const updateQuoteStatus = async (id: string, status: 'Approved' | 'Declined' | 'Reviewed') => {
    setActionLoadingId(id);
    try {
      const res = await fetch(`/api/quotes/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status })
      });
      const data = await res.json();
      if (data.success) {
        setQuotes(prev => prev.map(q => q.id === id ? { ...q, status } : q));
        // Refresh analytics
        const anaRes = await fetch('/api/analytics').then(r => r.json());
        if (anaRes.success) setAnalytics(anaRes.analytics);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setActionLoadingId(null);
    }
  };

  const updateAppStatus = async (id: string, status: 'Reviewed' | 'Shortlisted' | 'Rejected') => {
    setActionLoadingId(id);
    try {
      const res = await fetch(`/api/applications/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status })
      });
      const data = await res.json();
      if (data.success) {
        setApplications(prev => prev.map(a => a.id === id ? { ...a, status } : a));
      }
    } catch (err) {
      console.error(err);
    } finally {
      setActionLoadingId(null);
    }
  };

  const updateMessageStatus = async (id: string, status: 'In Progress' | 'Resolved') => {
    setActionLoadingId(id);
    try {
      const res = await fetch(`/api/messages/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status })
      });
      const data = await res.json();
      if (data.success) {
        setMessages(prev => prev.map(m => m.id === id ? { ...m, status } : m));
      }
    } catch (err) {
      console.error(err);
    } finally {
      setActionLoadingId(null);
    }
  };

  const saveSettings = async (updatedSettings: typeof settings) => {
    try {
      const res = await fetch('/api/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedSettings)
      });
      const data = await res.json();
      if (data.success) {
        setSettings(data.settings);
        alert(lang === 'EN' ? 'Settings saved successfully' : 'Paramètres enregistrés avec succès');
      }
    } catch (err) {
      console.error(err);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="max-w-md mx-auto my-20 p-8 rounded-2xl border bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 shadow-2xl text-left">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-brand-red/10 border border-brand-red/20 rounded-lg flex items-center justify-center text-brand-red">
            <Lock className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-display font-black text-lg text-slate-900 dark:text-white uppercase">
              {lang === 'EN' ? 'ENTERPRISE PORTAL' : 'PORTAIL SÉCURISÉ'}
            </h2>
            <p className="text-xs text-slate-400 font-mono">
              {lang === 'EN' ? 'Polaris Intranet Authentication' : 'Authentification Polaris'}
            </p>
          </div>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-xs font-mono uppercase font-bold text-slate-400 mb-1.5">
              {lang === 'EN' ? 'Operator ID' : 'ID Opérateur'}
            </label>
            <input
              type="text"
              required
              value={username}
              onChange={e => setUsername(e.target.value)}
              placeholder="e.g. admin"
              className="w-full px-4 py-2.5 rounded-lg border bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-brand-red/20 focus:border-brand-red transition"
            />
          </div>

          <div>
            <label className="block text-xs font-mono uppercase font-bold text-slate-400 mb-1.5">
              {lang === 'EN' ? 'Passcode' : 'Mot de passe'}
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-4 py-2.5 rounded-lg border bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-brand-red/20 focus:border-brand-red transition"
            />
          </div>

          {loginError && (
            <div className="flex items-center gap-2 p-3 rounded bg-red-500/10 border border-red-500/25 text-red-500 text-xs font-mono">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{loginError}</span>
            </div>
          )}

          <button
            type="submit"
            className="w-full py-3 bg-brand-red hover:bg-brand-red-hover text-white rounded-lg font-display font-black text-xs uppercase tracking-wider transition active:scale-95 shadow"
          >
            {lang === 'EN' ? 'AUTHORIZE SYSTEM ACCESS' : 'ACCÉDER AU SYSTÈME'}
          </button>
        </form>

        <p className="mt-6 text-[10px] text-center text-slate-400 leading-normal font-mono">
          {lang === 'EN'
            ? 'Authorized personnel only. All access, operations, and transactions are securely logged under C-TPAT & CBSA standards.'
            : 'Personnel autorisé seulement. Tous les accès sont enregistrés conformément aux normes C-TPAT.'}
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24 text-left">
      <div className="flex flex-wrap justify-between items-center gap-4 py-6 border-b border-slate-200 dark:border-slate-800 mb-8">
        <div>
          <span className="font-mono text-xs text-brand-red font-bold tracking-widest uppercase">// SECURE ADMINISTRATIVE DESK</span>
          <h1 className="font-display font-black text-2xl sm:text-3xl text-slate-900 dark:text-white uppercase">
            {lang === 'EN' ? 'POLARIS LOGISTICS OPERATIONS CONTROL' : 'CENTRE DE OPÉRATIONS POLARIS'}
          </h1>
        </div>
        
        <div className="flex items-center gap-3">
          <button
            onClick={fetchData}
            disabled={loading}
            className="p-2 bg-slate-100 hover:bg-slate-200 dark:bg-slate-900 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-lg transition"
            title="Refresh Data"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          </button>
          <button
            onClick={handleLogout}
            className="px-4 py-2 bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 text-white dark:text-slate-950 font-mono text-xs font-bold rounded-lg transition"
          >
            {lang === 'EN' ? 'DISCONNECT' : 'DÉCONNEXION'}
          </button>
        </div>
      </div>

      {/* Analytics Widgets Row */}
      {analytics && (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="p-6 rounded-xl border bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800/80 shadow-sm">
            <p className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest">// QUOTE REQUESTS</p>
            <h3 className="text-3xl font-mono font-black text-slate-900 dark:text-white mt-1">{analytics.totalQuotes}</h3>
          </div>
          <div className="p-6 rounded-xl border bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800/80 shadow-sm">
            <p className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest">// DRIVER APPLICATIONS</p>
            <h3 className="text-3xl font-mono font-black text-slate-900 dark:text-white mt-1">{analytics.totalApplications}</h3>
          </div>
          <div className="p-6 rounded-xl border bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800/80 shadow-sm">
            <p className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest">// ACTIVE SHIPMENTS</p>
            <h3 className="text-3xl font-mono font-black text-slate-900 dark:text-white mt-1">{analytics.activeShipments}</h3>
          </div>
          <div className="p-6 rounded-xl border bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800/80 shadow-sm">
            <p className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest">// EMISSIONS SAVED (KG)</p>
            <h3 className="text-3xl font-mono font-black text-brand-red mt-1">{(analytics.emissionsReducedKgs).toLocaleString()}</h3>
          </div>
        </div>
      )}

      {/* Nav Sub-Tabs */}
      <div className="flex flex-wrap gap-2 mb-8 border-b border-slate-200 dark:border-slate-800 pb-4">
        <button
          onClick={() => setActiveSubTab('quotes')}
          className={`px-5 py-2.5 rounded-lg font-mono text-xs font-bold uppercase transition flex items-center gap-2 ${
            activeSubTab === 'quotes'
              ? 'bg-brand-red text-white'
              : 'text-slate-500 hover:text-slate-900 dark:hover:text-white bg-slate-100 dark:bg-slate-900/60'
          }`}
        >
          <FileText className="w-4 h-4" />
          {lang === 'EN' ? 'Freight Quotes' : 'Demandes de taux'} ({quotes.length})
        </button>
        <button
          onClick={() => setActiveSubTab('applications')}
          className={`px-5 py-2.5 rounded-lg font-mono text-xs font-bold uppercase transition flex items-center gap-2 ${
            activeSubTab === 'applications'
              ? 'bg-brand-red text-white'
              : 'text-slate-500 hover:text-slate-900 dark:hover:text-white bg-slate-100 dark:bg-slate-900/60'
          }`}
        >
          <Briefcase className="w-4 h-4" />
          {lang === 'EN' ? 'Job Candidates' : 'Candidatures'} ({applications.length})
        </button>
        <button
          onClick={() => setActiveSubTab('messages')}
          className={`px-5 py-2.5 rounded-lg font-mono text-xs font-bold uppercase transition flex items-center gap-2 ${
            activeSubTab === 'messages'
              ? 'bg-brand-red text-white'
              : 'text-slate-500 hover:text-slate-900 dark:hover:text-white bg-slate-100 dark:bg-slate-900/60'
          }`}
        >
          <Mail className="w-4 h-4" />
          {lang === 'EN' ? 'Corporate Inquiries' : 'Messages'} ({messages.length})
        </button>
        <button
          onClick={() => setActiveSubTab('settings')}
          className={`px-5 py-2.5 rounded-lg font-mono text-xs font-bold uppercase transition flex items-center gap-2 ${
            activeSubTab === 'settings'
              ? 'bg-brand-red text-white'
              : 'text-slate-500 hover:text-slate-900 dark:hover:text-white bg-slate-100 dark:bg-slate-900/60'
          }`}
        >
          <Settings className="w-4 h-4" />
          {lang === 'EN' ? 'Gateway Settings' : 'Configuration'}
        </button>
      </div>

      {/* Main Content Area */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm overflow-x-auto">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 gap-3">
            <RefreshCw className="w-8 h-8 text-brand-red animate-spin" />
            <p className="text-xs font-mono text-slate-500 uppercase tracking-widest">
              {lang === 'EN' ? 'Accessing Polaris Intranet Databank...' : 'Accès aux bases de données Polaris...'}
            </p>
          </div>
        ) : (
          <>
            {activeSubTab === 'quotes' && (
              <div className="space-y-6">
                <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white uppercase">// ACTIVE CORRIDOR FREIGHT QUOTES</h3>
                {quotes.length === 0 ? (
                  <p className="text-sm text-slate-500 font-mono">No active quote requests found.</p>
                ) : (
                  <div className="space-y-4">
                    {quotes.map((q) => (
                      <div key={q.id} className="p-5 border rounded-xl dark:border-slate-800 bg-slate-50 dark:bg-slate-950/40 text-xs space-y-4">
                        <div className="flex flex-wrap justify-between items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-2">
                          <div>
                            <p className="font-bold text-sm text-slate-900 dark:text-white">{q.companyName}</p>
                            <p className="text-[10px] text-slate-400 font-mono">ID: {q.id} • Submitted {new Date(q.submittedAt).toLocaleDateString()}</p>
                          </div>
                          <span className={`px-2.5 py-1 rounded font-mono font-bold text-[10px] uppercase ${
                            q.status === 'Approved' ? 'bg-green-500/10 text-green-500' :
                            q.status === 'Declined' ? 'bg-red-500/10 text-red-500' : 'bg-yellow-500/10 text-yellow-500'
                          }`}>
                            {q.status}
                          </span>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-mono text-slate-600 dark:text-slate-300">
                          <div>
                            <p className="text-slate-400 font-bold">CONTACT INFO</p>
                            <p>{q.contactName}</p>
                            <p>{q.email}</p>
                            <p>{q.phone}</p>
                          </div>
                          <div>
                            <p className="text-slate-400 font-bold">ROUTING INFO</p>
                            <p>Origin: {q.originCity}</p>
                            <p>Destination: {q.destinationCity}</p>
                            <p>Shipment: {q.shipmentType}</p>
                          </div>
                          <div>
                            <p className="text-slate-400 font-bold">CARGO METRICS</p>
                            <p>Weight: {q.weight} kg</p>
                            <p>Dimensions: {q.dimensions}</p>
                            <p>Pickup: {q.pickupDate}</p>
                          </div>
                        </div>

                        {q.specialRequirements && (
                          <div className="p-3 bg-slate-100 dark:bg-slate-900 rounded font-mono border dark:border-slate-800 text-slate-500">
                            <span className="font-bold block text-[10px] uppercase text-slate-400">Special Instructions:</span>
                            {q.specialRequirements}
                          </div>
                        )}

                        <div className="flex gap-2 justify-end pt-2 border-t border-slate-200 dark:border-slate-800">
                          {q.status === 'Pending' && (
                            <>
                              <button
                                onClick={() => updateQuoteStatus(q.id, 'Approved')}
                                disabled={actionLoadingId === q.id}
                                className="px-3.5 py-1.5 bg-green-600 hover:bg-green-700 text-white font-mono font-bold rounded transition text-[10px] uppercase"
                              >
                                {lang === 'EN' ? 'Approve Rate' : 'Approuver'}
                              </button>
                              <button
                                onClick={() => updateQuoteStatus(q.id, 'Declined')}
                                disabled={actionLoadingId === q.id}
                                className="px-3.5 py-1.5 bg-red-600 hover:bg-red-700 text-white font-mono font-bold rounded transition text-[10px] uppercase"
                              >
                                {lang === 'EN' ? 'Decline' : 'Décliner'}
                              </button>
                            </>
                          )}
                          {q.status === 'Reviewed' && (
                            <button
                              onClick={() => updateQuoteStatus(q.id, 'Approved')}
                              disabled={actionLoadingId === q.id}
                              className="px-3.5 py-1.5 bg-green-600 hover:bg-green-700 text-white font-mono font-bold rounded transition text-[10px] uppercase"
                            >
                              {lang === 'EN' ? 'Approve' : 'Approuver'}
                            </button>
                          )}
                          <span className="text-[10px] text-slate-400 font-mono flex items-center gap-1">
                            <ShieldCheck className="w-3.5 h-3.5 text-slate-400" /> Secure CBSA Link
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeSubTab === 'applications' && (
              <div className="space-y-6">
                <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white uppercase">// COMMERCIAL DRIVER RECRUITMENT APPLICATIONS</h3>
                {applications.length === 0 ? (
                  <p className="text-sm text-slate-500 font-mono">No driver candidates submitted.</p>
                ) : (
                  <div className="space-y-4">
                    {applications.map((app) => (
                      <div key={app.id} className="p-5 border rounded-xl dark:border-slate-800 bg-slate-50 dark:bg-slate-950/40 text-xs space-y-4">
                        <div className="flex flex-wrap justify-between items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-2">
                          <div>
                            <p className="font-bold text-sm text-slate-900 dark:text-white">{app.name}</p>
                            <p className="text-[10px] text-slate-400 font-mono">Role Applied: {app.jobTitle} • ID: {app.id}</p>
                          </div>
                          <span className={`px-2.5 py-1 rounded font-mono font-bold text-[10px] uppercase ${
                            app.status === 'Shortlisted' ? 'bg-green-500/10 text-green-500' :
                            app.status === 'Rejected' ? 'bg-red-500/10 text-red-500' : 'bg-yellow-500/10 text-yellow-500'
                          }`}>
                            {app.status}
                          </span>
                        </div>

                        <div className="font-mono space-y-2 text-slate-600 dark:text-slate-300">
                          <p><span className="text-slate-400 font-bold">EMAIL:</span> {app.email}</p>
                          <p><span className="text-slate-400 font-bold">PHONE:</span> {app.phone}</p>
                          <p><span className="text-slate-400 font-bold">ATTACHED FILE:</span> 📄 {app.resumeName}</p>
                          
                          <div className="p-3 bg-slate-100 dark:bg-slate-900 rounded border dark:border-slate-800 text-slate-500">
                            <span className="font-bold block text-[10px] uppercase text-slate-400">Candidate Pitch:</span>
                            {app.coverLetter}
                          </div>
                        </div>

                        <div className="flex gap-2 justify-end pt-2 border-t border-slate-200 dark:border-slate-800">
                          {app.status === 'Pending' && (
                            <>
                              <button
                                onClick={() => updateAppStatus(app.id, 'Shortlisted')}
                                disabled={actionLoadingId === app.id}
                                className="px-3 py-1 bg-green-600 hover:bg-green-700 text-white font-mono font-bold rounded transition text-[10px] uppercase"
                              >
                                {lang === 'EN' ? 'Shortlist Candidate' : 'Présélectionner'}
                              </button>
                              <button
                                onClick={() => updateAppStatus(app.id, 'Rejected')}
                                disabled={actionLoadingId === app.id}
                                className="px-3 py-1 bg-red-600 hover:bg-red-700 text-white font-mono font-bold rounded transition text-[10px] uppercase"
                              >
                                {lang === 'EN' ? 'Reject' : 'Rejeter'}
                              </button>
                            </>
                          )}
                          {app.status === 'Shortlisted' && (
                            <button
                              onClick={() => updateAppStatus(app.id, 'Reviewed')}
                              disabled={actionLoadingId === app.id}
                              className="px-3 py-1 bg-slate-600 hover:bg-slate-700 text-white font-mono font-bold rounded transition text-[10px] uppercase"
                            >
                              {lang === 'EN' ? 'Mark Reviewed' : 'Marquer comme examiné'}
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeSubTab === 'messages' && (
              <div className="space-y-6">
                <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white uppercase">// CORPORATE DISPATCH & GENERAL MESSAGES</h3>
                {messages.length === 0 ? (
                  <p className="text-sm text-slate-500 font-mono">No messages logged.</p>
                ) : (
                  <div className="space-y-4">
                    {messages.map((m) => (
                      <div key={m.id} className="p-5 border rounded-xl dark:border-slate-800 bg-slate-50 dark:bg-slate-950/40 text-xs space-y-3">
                        <div className="flex flex-wrap justify-between items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-2">
                          <div>
                            <p className="font-bold text-sm text-slate-900 dark:text-white">{m.name} • <span className="font-mono text-slate-400">{m.company || 'Private'}</span></p>
                            <p className="text-[10px] text-slate-400 font-mono">Subject: {m.subject} • Submitted {new Date(m.submittedAt).toLocaleTimeString()}</p>
                          </div>
                          <span className={`px-2 py-0.5 rounded font-mono font-bold text-[9px] uppercase ${
                            m.status === 'Resolved' ? 'bg-green-500/10 text-green-500' : 'bg-yellow-500/10 text-yellow-500'
                          }`}>
                            {m.status}
                          </span>
                        </div>

                        <div className="font-mono text-slate-600 dark:text-slate-300 space-y-2">
                          <p><span className="text-slate-400 font-bold">Email:</span> {m.email} • <span className="text-slate-400 font-bold">Phone:</span> {m.phone}</p>
                          <div className="p-3 bg-slate-100 dark:bg-slate-900 rounded border dark:border-slate-800 text-slate-500 leading-relaxed">
                            {m.message}
                          </div>
                        </div>

                        <div className="flex gap-2 justify-end pt-2 border-t border-slate-200 dark:border-slate-800">
                          {m.status === 'New' && (
                            <button
                              onClick={() => updateMessageStatus(m.id, 'In Progress')}
                              disabled={actionLoadingId === m.id}
                              className="px-3 py-1 bg-yellow-600 hover:bg-yellow-700 text-white font-mono font-bold rounded transition text-[10px] uppercase"
                            >
                              {lang === 'EN' ? 'Mark In Progress' : 'Marquer En Cours'}
                            </button>
                          )}
                          {m.status !== 'Resolved' && (
                            <button
                              onClick={() => updateMessageStatus(m.id, 'Resolved')}
                              disabled={actionLoadingId === m.id}
                              className="px-3 py-1 bg-green-600 hover:bg-green-700 text-white font-mono font-bold rounded transition text-[10px] uppercase"
                            >
                              {lang === 'EN' ? 'Mark Resolved' : 'Marquer Résolu'}
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeSubTab === 'settings' && (
              <div className="space-y-6 max-w-xl">
                <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white uppercase">// INTRANET SYSTEM PARAMETERS</h3>
                
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-4 border rounded-xl dark:border-slate-800 bg-slate-50 dark:bg-slate-950/20">
                    <div>
                      <h4 className="font-display font-bold text-sm text-slate-900 dark:text-white">Emergency Broadcast Banner</h4>
                      <p className="text-xs text-slate-400">Broadcast temporary alerts to all portal visitors</p>
                    </div>
                    <button
                      onClick={() => {
                        const val = prompt('Enter alert message (leave blank to clear):', settings.emergencyBanner);
                        if (val !== null) saveSettings({ ...settings, emergencyBanner: val });
                      }}
                      className="px-3 py-1.5 bg-slate-200 hover:bg-slate-300 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-900 dark:text-white rounded font-mono text-xs font-bold"
                    >
                      {settings.emergencyBanner ? 'Edit Alert' : 'Add Alert'}
                    </button>
                  </div>

                  {settings.emergencyBanner && (
                    <div className="p-3 bg-red-600 text-white font-bold text-xs rounded font-mono">
                      🚨 ACTIVE BANNER: "{settings.emergencyBanner}"
                    </div>
                  )}

                  <div className="flex justify-between items-center p-4 border rounded-xl dark:border-slate-800 bg-slate-50 dark:bg-slate-950/20">
                    <div>
                      <h4 className="font-display font-bold text-sm text-slate-900 dark:text-white">Maintenance Shutdown</h4>
                      <p className="text-xs text-slate-400">Lock general client access for database sync operations</p>
                    </div>
                    <button
                      onClick={() => saveSettings({ ...settings, maintenanceMode: !settings.maintenanceMode })}
                      className="text-slate-600 dark:text-slate-300 transition"
                    >
                      {settings.maintenanceMode ? (
                        <ToggleRight className="w-12 h-12 text-brand-red" />
                      ) : (
                        <ToggleLeft className="w-12 h-12 text-slate-400" />
                      )}
                    </button>
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase font-bold text-slate-400 mb-1">
                      Operations Alert Email Address
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="email"
                        value={settings.adminEmail}
                        onChange={e => setSettings(prev => ({ ...prev, adminEmail: e.target.value }))}
                        className="flex-1 px-4 py-2 rounded border dark:bg-slate-950 border-slate-200 dark:border-slate-800 outline-none text-xs text-slate-900 dark:text-white font-mono"
                      />
                      <button
                        onClick={() => saveSettings(settings)}
                        className="px-4 py-2 bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 text-white dark:text-slate-950 font-mono text-xs font-bold rounded"
                      >
                        Save
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
