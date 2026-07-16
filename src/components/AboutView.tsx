import React from 'react';
import { ShieldCheck, Target, Heart, Eye, Users, Award, Calendar, CheckCircle } from 'lucide-react';
import { SectionHeader, Breadcrumb, GlassCard } from './UIComponents';
import { TEAM_MEMBERS, TIMELINE_EVENTS } from '../data';

interface AboutViewProps {
  setCurrentTab: (tab: string) => void;
  lang: 'EN' | 'FR';
  darkMode: boolean;
}

export default function AboutView({ setCurrentTab, lang, darkMode }: AboutViewProps) {
  const breadcrumbPaths = [
    { label: lang === 'EN' ? 'HOME' : 'ACCUEIL', tab: 'home' },
    { label: lang === 'EN' ? 'ABOUT CORPORATE' : 'À PROPOS DE L\'ENTREPRISE', tab: 'about' }
  ];

  const values = [
    {
      title: lang === 'EN' ? 'Safety Without Compromise' : 'Sécurité Absolue',
      desc: lang === 'EN' ? 'We operate with rigid fleet auditing and continuous training, achieving a 0.0 lost-time incident frequency.' : 'Nous opérons avec des audits de flotte stricts et une formation continue pour un taux d\'incident de 0,0.',
      icon: <ShieldCheck className="w-6 h-6 text-brand-red" />
    },
    {
      title: lang === 'EN' ? 'Environmental Responsibility' : 'Responsabilité Écologique',
      desc: lang === 'EN' ? 'Active electrification of Class 8 short-haul pathways and solar-equipped temperature telemetry.' : 'Électrification active des trajets courts de classe 8 et télémétrie solaire.',
      icon: <Target className="w-6 h-6 text-blue-500" />
    },
    {
      title: lang === 'EN' ? 'Client Trust Standards' : 'Transparence et Confiance',
      desc: lang === 'EN' ? 'Continuous direct-access GPS tracking and transparent transit billing structures for peace of mind.' : 'Suivi GPS continu en accès direct et facturation transparente du transit.',
      icon: <Heart className="w-6 h-6 text-purple-500" />
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24 text-left">
      <Breadcrumb paths={breadcrumbPaths} onNavigate={setCurrentTab} darkMode={darkMode} />
      
      {/* Editorial Headline Section */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-24">
        <div className="lg:col-span-7 space-y-6">
          <SectionHeader
            badge={lang === 'EN' ? 'OUR PROFILE & HISTORY' : 'NOTRE PROFIL & HISTOIRE'}
            title={lang === 'EN' ? 'THE STANDMARK FOR ELITE CANADIAN FREIGHT' : 'LA RÉFÉRENCE DU TRANSPORT CANADIEN'}
            subtitle={lang === 'EN' 
              ? 'Founded on absolute asset reliability, Polaris has grown from a local commercial carrier to a multi-hub enterprise logistics partner for North American retail and pharmaceutical leaders.'
              : 'Fondée sur une fiabilité absolue, Polaris est devenue un partenaire logistique de premier plan pour les leaders du commerce et de la pharmacie.'}
            darkMode={darkMode}
          />
          
          <div className="space-y-4 text-xs sm:text-sm text-slate-800 dark:text-slate-200 font-medium leading-relaxed">
            <p>
              {lang === 'EN'
                ? 'We operate over 1.5 million square feet of class-A, food-grade storage and cross-dock facilities strategically situated near primary manufacturing corridors. Our asset-based commercial fleet represents the pinnacle of modern, aerodynamic heavy machinery, actively integrated with remote telemetry, temperature-monitoring reefers, and high-security locks.'
                : 'Nous exploitons plus de 1,5 million de pieds carrés d\'entrepôts de classe A et de terminaux de cross-docking. Notre flotte commerciale de pointe est dotée de systèmes de télémétrie à distance, de capteurs thermiques et de verrous de sécurité.'}
            </p>
            <p>
              {lang === 'EN'
                ? 'Through continuous compliance investments, Polaris is certified across all major international transport structures including C-TPAT, PIP, FAST, and CSA Carrier licenses. We facilitate zero-delay border crossings and provide corporate clients with highly optimized, decarbonized distribution pipelines.'
                : 'Grâce à des investissements continus, Polaris est certifiée selon les principaux programmes de sécurité douanière (C-TPAT, PIP, FAST, CSA Carrier). Nous garantissons un passage frontalier rapide et décarboné.'}
            </p>
          </div>
        </div>

        {/* Hero Illustration block */}
        <div className="lg:col-span-5 relative">
          <div className="rounded-2xl overflow-hidden shadow-xl border border-slate-200 dark:border-slate-800 p-1 bg-slate-900/10">
            <img 
              src="https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&q=80&w=600" 
              alt="Polaris Terminal Operations" 
              className="rounded-xl w-full h-[350px] object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>

      {/* Mission Vision Panels */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
        <GlassCard darkMode={darkMode}>
          <div className="space-y-4 text-left">
            <div className="w-10 h-10 bg-brand-red/10 rounded-lg flex items-center justify-center text-brand-red">
              <Eye className="w-5 h-5" />
            </div>
            <h3 className="font-display font-bold text-xl text-slate-900 dark:text-white uppercase">
              {lang === 'EN' ? 'Corporate Mission' : 'Notre Mission'}
            </h3>
            <p className="text-xs sm:text-sm text-slate-800 dark:text-slate-200 leading-relaxed font-medium">
              {lang === 'EN'
                ? 'To engineer resilient, secure, and carbon-responsible supply chain corridors that empower North American trade. We achieve this by placing absolute safety, state-of-the-art climate tracking, and driver wellness at the core of our daily operations.'
                : 'Concevoir des corridors logistiques résilients, sécurisés et éco-responsables. Nous y parvenons en plaçant la sécurité, le suivi thermique et le bien-être des chauffeurs au cœur de nos priorités.'}
            </p>
          </div>
        </GlassCard>

        <GlassCard darkMode={darkMode}>
          <div className="space-y-4 text-left">
            <div className="w-10 h-10 bg-blue-500/10 rounded-lg flex items-center justify-center text-blue-500">
              <Target className="w-5 h-5" />
            </div>
            <h3 className="font-display font-bold text-xl text-slate-900 dark:text-white uppercase">
              {lang === 'EN' ? 'Strategic Vision' : 'Notre Vision'}
            </h3>
            <p className="text-xs sm:text-sm text-slate-800 dark:text-slate-200 leading-relaxed font-medium">
              {lang === 'EN'
                ? 'To set the absolute benchmark for carbon-neutral heavy freight and automated multi-hub logistics in Canada. We are driving alternative energy implementation, fully-electrified corridors, and AI dispatch networks by the end of 2030.'
                : 'Devenir la référence absolue pour le fret lourd décarboné et les entrepôts automatisés au Canada d\'ici la fin de 2030, grâce à l\'électrification des corridors et à la répartition par IA.'}
            </p>
          </div>
        </GlassCard>
      </section>

      {/* Company Values */}
      <section className="mb-24">
        <SectionHeader
          badge={lang === 'EN' ? 'WHAT DRIVES OUR DISPATCH' : 'NOS VALEURS FONDAMENTALES'}
          title={lang === 'EN' ? 'ENTERPRISE INTEGRITY PRINCIPLES' : 'PRINCIPES D\'INTÉGRITÉ DE L\'ENTREPRISE'}
          centered
          darkMode={darkMode}
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-6">
          {values.map((v, i) => (
            <div key={i} className="space-y-4 border-l-2 border-brand-red pl-6 py-2 text-left">
              <div className="mb-2">{v.icon}</div>
              <h4 className="font-display font-extrabold text-base text-slate-900 dark:text-white">{v.title}</h4>
              <p className="text-xs text-slate-800 dark:text-slate-200 leading-relaxed font-medium">{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* History Timeline */}
      <section className="mb-24">
        <SectionHeader
          badge={lang === 'EN' ? 'OUR GROWTH CHRONOLOGY' : 'NOTRE CHRONOLOGIE'}
          title={lang === 'EN' ? 'TIMELINE OF STRATEGIC MILESTONES' : 'PRINCIPALES ÉTAPES DE NOTRE HISTOIRE'}
          centered
          darkMode={darkMode}
        />
        
        <div className="relative border-l border-slate-200 dark:border-slate-800 max-w-4xl mx-auto pt-6 text-left space-y-12">
          {TIMELINE_EVENTS.map((evt, i) => (
            <div key={i} className="relative pl-8 group">
              {/* Timeline marker ball */}
              <div className="absolute -left-1.5 top-1.5 w-3 h-3 bg-slate-900 dark:bg-white rounded-full border-2 border-brand-red group-hover:scale-125 transition-transform" />
              
              <div className="space-y-1">
                <span className="font-mono text-brand-red font-extrabold text-lg">{evt.year}</span>
                <h4 className="font-display font-black text-slate-900 dark:text-white text-base uppercase">
                  {evt.title}
                </h4>
                <p className="text-xs sm:text-sm text-slate-800 dark:text-slate-200 leading-relaxed font-medium">
                  {evt.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Leadership Section */}
      <section className="mb-24">
        <SectionHeader
          badge={lang === 'EN' ? 'THE STEWARDSHIP TEAM' : 'ÉQUIPE DE DIRECTION'}
          title={lang === 'EN' ? 'POLARIS EXECUTIVE LEADERSHIP' : 'DIRECTION EXÉCUTIVE DE POLARIS'}
          subtitle={lang === 'EN'
            ? 'Meet our senior corporate officers coordinating clean transport, customs compliance, and class-A distribution networks.'
            : 'Rencontrez nos cadres supérieurs chargés de coordonner les transports propres, la conformité douanière et la distribution.'}
          centered
          darkMode={darkMode}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pt-6">
          {TEAM_MEMBERS.map((member, i) => (
            <div key={i} className="group flex flex-col justify-between">
              <div className="space-y-4">
                <div className="aspect-square rounded-xl overflow-hidden bg-slate-900 shadow">
                  <img 
                    src={member.image} 
                    alt={member.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="space-y-1 text-left">
                  <h4 className="font-display font-extrabold text-base text-slate-900 dark:text-white group-hover:text-brand-red transition">
                    {member.name}
                  </h4>
                  <p className="text-xs font-mono text-brand-red uppercase font-bold">{member.role}</p>
                  <p className="text-[11px] text-slate-800 dark:text-slate-200 leading-relaxed font-medium pt-1">
                    {member.bio}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Certification Accreditations */}
      <section className="bg-slate-900 text-white rounded-2xl border border-slate-850 p-8 sm:p-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
          <div className="lg:col-span-1 space-y-3">
            <span className="font-mono text-brand-red text-xs font-bold tracking-widest uppercase">// INTERNATIONAL STANDARDS</span>
            <h3 className="font-display font-black text-2xl uppercase">FEDERAL SAFETY CERTIFICATIONS</h3>
            <p className="text-xs text-slate-200 leading-relaxed">
              Polaris stands audited and verified under prime transport and supply chain security frameworks of Canada and the United States.
            </p>
          </div>
          
          <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="flex gap-3 text-left">
              <CheckCircle className="w-5 h-5 text-brand-red shrink-0 mt-0.5" />
              <div>
                <h4 className="font-display font-bold text-sm">C-TPAT Secure Carrier</h4>
                <p className="text-[11px] text-slate-200 font-medium">Customs-Trade Partnership Against Terrorism certification enables streamlined gateway clearances.</p>
              </div>
            </div>
            
            <div className="flex gap-3 text-left">
              <CheckCircle className="w-5 h-5 text-brand-red shrink-0 mt-0.5" />
              <div>
                <h4 className="font-display font-bold text-sm">PIP Canada Approved</h4>
                <p className="text-[11px] text-slate-200 font-medium">Partners in Protection certifies our absolute alignment with CBSA supply chain audit controls.</p>
              </div>
            </div>

            <div className="flex gap-3 text-left">
              <CheckCircle className="w-5 h-5 text-brand-red shrink-0 mt-0.5" />
              <div>
                <h4 className="font-display font-bold text-sm">HACCP Cold Chain Licensed</h4>
                <p className="text-[11px] text-slate-200 font-medium">Hazard Analysis Critical Control Point licensing validates safe pharmaceutical and raw food distribution.</p>
              </div>
            </div>

            <div className="flex gap-3 text-left">
              <CheckCircle className="w-5 h-5 text-brand-red shrink-0 mt-0.5" />
              <div>
                <h4 className="font-display font-bold text-sm">CSA Customs Bonded</h4>
                <p className="text-[11px] text-slate-200 font-medium">Customs Self Assessment program streamlines billing and duties compliance across international borders.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
