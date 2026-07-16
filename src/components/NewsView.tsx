import React, { useState } from 'react';
import { Search, Calendar, Clock, ChevronRight, User, X } from 'lucide-react';
import { Breadcrumb, SectionHeader, GlassCard } from './UIComponents';
import { BLOG_ARTICLES } from '../data';
import { BlogArticle } from '../types';

interface NewsViewProps {
  setCurrentTab: (tab: string) => void;
  lang: 'EN' | 'FR';
  darkMode: boolean;
}

export default function NewsView({ setCurrentTab, lang, darkMode }: NewsViewProps) {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [readingArticle, setReadingArticle] = useState<BlogArticle | null>(null);

  const breadcrumbPaths = [
    { label: lang === 'EN' ? 'HOME' : 'ACCUEIL', tab: 'home' },
    { label: lang === 'EN' ? 'PRESS & MEDIA' : 'PRESSE & MÉDIAS', tab: 'news' }
  ];

  const categories = ['all', 'Corporate', 'Fleet', 'Supply Chain', 'Environmental'];

  const handleArticleClick = (art: BlogArticle) => {
    setReadingArticle(art);
  };

  const filteredArticles = BLOG_ARTICLES.filter(art => {
    const matchesCategory = activeCategory === 'all' || art.category === activeCategory;
    const matchesSearch = 
      art.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      art.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      art.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24 text-left">
      <Breadcrumb paths={breadcrumbPaths} onNavigate={setCurrentTab} darkMode={darkMode} />
      
      <SectionHeader
        badge={lang === 'EN' ? 'POLARIS PRESS RELEASES & COMMUNICATIONS' : 'DOSSIER DE PRESSE CORPORATIF'}
        title={lang === 'EN' ? 'REVIEWS, CORRIDOR ANALYTICS & LOGISTICS BRIEFS' : 'ACTUALITÉS & ENVELOPPES TECHNOLOGIQUES'}
        subtitle={lang === 'EN'
          ? 'Review verified corporate timelines, decarbonization updates, and primary supply chain milestones certified by our dispatch panel.'
          : 'Découvrez nos communiqués officiels sur la décarbonation, l\'électrification des corridors et nos étapes stratégiques.'}
        darkMode={darkMode}
      />

      {/* Control bar: Search and category buttons */}
      <div className="flex flex-col lg:flex-row gap-6 justify-between items-start lg:items-center mb-12 border-b border-slate-200 dark:border-slate-800 pb-6">
        
        {/* Category buttons */}
        <div className="flex flex-wrap gap-2">
          {categories.map((cat, i) => (
            <button
              key={i}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-lg font-mono text-[10px] font-bold uppercase tracking-wider transition ${
                activeCategory === cat
                  ? 'bg-brand-red text-white'
                  : 'text-slate-800 dark:text-slate-200 hover:text-slate-950 dark:hover:text-white bg-slate-100 dark:bg-slate-900/60'
              }`}
            >
              {cat === 'all' ? (lang === 'EN' ? 'All Releases' : 'Tous les communiqués') : cat}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative w-full lg:w-72">
          <Search className="absolute left-3 top-3.5 text-slate-800 dark:text-slate-200 w-4 h-4" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={lang === 'EN' ? 'Search press & briefs...' : 'Rechercher des communiqués...'}
            className={`w-full pl-9 pr-4 py-2.5 text-xs rounded border-2 outline-none focus:ring-1 focus:ring-brand-red/25 ${
              darkMode 
                ? 'bg-slate-950 border-slate-800 text-white focus:border-brand-red' 
                : 'bg-white border-slate-200 focus:border-brand-red'
            }`}
          />
        </div>

      </div>

      {/* Blog grid layout */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 animate-fade-in">
        {filteredArticles.length > 0 ? (
          filteredArticles.map(art => (
            <article 
              key={art.id}
              onClick={() => handleArticleClick(art)}
              className={`group flex flex-col justify-between rounded-xl border overflow-hidden cursor-pointer transition-all duration-300 hover:border-brand-red/35 hover:-translate-y-1 hover:shadow-xl ${
                darkMode ? 'bg-slate-900/40 border-slate-850' : 'bg-white border-slate-200/60 shadow-sm'
              }`}
            >
              {/* Card Image */}
              <div className="h-48 overflow-hidden bg-slate-950 relative">
                <img 
                  src={art.image} 
                  alt={art.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-300 filter brightness-95"
                  referrerPolicy="no-referrer"
                />
                <span className="absolute top-4 left-4 bg-brand-red text-white font-mono text-[9px] font-black tracking-widest uppercase px-2.5 py-1 rounded">
                  // {art.category}
                </span>
              </div>

              {/* Card Content */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center gap-4 text-[10px] font-mono text-slate-800 dark:text-slate-200">
                    <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> {art.date}</span>
                    <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {art.readTime}</span>
                  </div>

                  <h3 className="font-display font-black text-slate-900 dark:text-white text-base group-hover:text-brand-red transition leading-snug uppercase">
                    {art.title}
                  </h3>

                  <p className="text-xs text-slate-805 dark:text-slate-200 font-medium leading-relaxed truncate-2-lines">
                    {art.summary}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 dark:border-slate-850/60 flex items-center justify-between text-xs font-mono font-bold text-brand-red">
                  <span className="text-slate-700 dark:text-slate-200 font-medium font-normal">By {art.author}</span>
                  <span className="flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    {lang === 'EN' ? 'READ BRIEF' : 'LIRE LE COMMUNIQUÉ'}
                    <ChevronRight className="w-4 h-4" />
                  </span>
                </div>
              </div>

            </article>
          ))
        ) : (
          <div className="col-span-3 text-center py-16 text-slate-800 dark:text-slate-200 font-mono text-sm border-2 border-dashed dark:border-slate-800 rounded-xl">
            {lang === 'EN' ? 'No reports matched your filtering terms' : 'Aucun communiqué correspondant à votre recherche'}
          </div>
        )}
      </div>

      {/* Editorial Newsletter Career Callout */}
      <section className="mt-20 bg-[#0b192c] text-white p-8 rounded-xl border border-slate-800 relative overflow-hidden flex flex-wrap justify-between items-center gap-6">
        <div className="space-y-2 max-w-xl">
          <span className="text-brand-red font-mono text-[9px] font-bold tracking-widest uppercase">// DRIVER ADVISORY BOARD</span>
          <h4 className="font-display font-bold text-lg uppercase">WANT TO PILOT A GREEN CORRIDOR FLEET?</h4>
          <p className="text-xs text-slate-300 font-light leading-relaxed">
            Our sustainability blueprints are actively driven by our Class 1 drivers operating state of the art Volvo battery-electrics. Explore our driver vacancies and benefits package.
          </p>
        </div>
        <button
          onClick={() => setCurrentTab('careers')}
          className="bg-brand-red hover:bg-brand-red-hover text-white font-display font-black text-xs tracking-wider uppercase px-6 py-3.5 rounded transition active:scale-95 shrink-0 shadow shadow-brand-red/10"
        >
          EXPLORE OPEN POSITIONS
        </button>
      </section>

      {/* Full-Screen Reading Modal Overlay */}
      {readingArticle && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div 
            className={`w-full max-w-3xl rounded-2xl shadow-2xl overflow-hidden text-left relative animate-scale-up ${
              darkMode ? 'bg-slate-900 border border-slate-800 text-white' : 'bg-white text-slate-900'
            }`}
          >
            {/* Header cover image */}
            <div className="relative h-48 sm:h-64 bg-slate-950">
              <img 
                src={readingArticle.image} 
                alt={readingArticle.title} 
                className="w-full h-full object-cover opacity-80"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent" />
              
              {/* Close Button */}
              <button 
                onClick={() => setReadingArticle(null)}
                className="absolute top-4 right-4 bg-slate-950/70 text-white hover:text-brand-red p-2 rounded-full border border-slate-800 transition-transform active:scale-95"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="absolute bottom-6 left-6 right-6 space-y-2">
                <span className="inline-block bg-brand-red text-white font-mono text-[9px] font-black tracking-widest uppercase px-2 py-0.5 rounded">
                  // {readingArticle.category} BLUEPRINT
                </span>
                <h2 className="font-display font-black text-xl sm:text-2xl text-white leading-tight uppercase">
                  {readingArticle.title}
                </h2>
              </div>
            </div>

            {/* Reading Content */}
            <div className="p-6 sm:p-8 space-y-6">
              
              {/* Author & date metadata row */}
              <div className="flex flex-wrap gap-4 items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800/60 text-xs text-slate-800 dark:text-slate-200 font-mono">
                <div className="flex gap-4">
                  <span className="flex items-center gap-1 text-brand-red font-bold"><User className="w-4 h-4" /> By {readingArticle.author}</span>
                  <span className="flex items-center gap-1"><Calendar className="w-4 h-4" /> Published {readingArticle.date}</span>
                </div>
                <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> Read Time: {readingArticle.readTime}</span>
              </div>

              {/* Multi-paragraph formatted text */}
              <div className="text-xs sm:text-sm text-slate-850 dark:text-slate-200 space-y-4 leading-relaxed font-medium font-sans max-h-[300px] overflow-y-auto pr-2">
                {readingArticle.content.split('\n\n').map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>

              {/* Tag aggregator footer */}
              <div className="pt-4 border-t border-slate-100 dark:border-slate-800/60 flex flex-wrap gap-2">
                <span className="text-[10px] font-mono text-slate-700 dark:text-slate-200 font-bold uppercase self-center mr-2">Tags:</span>
                {readingArticle.tags.map((tag, idx) => (
                  <span 
                    key={idx}
                    className="bg-slate-100 dark:bg-slate-950 text-slate-800 dark:text-brand-red border border-slate-200 dark:border-slate-850 font-mono text-[9px] px-2 py-1 rounded font-medium"
                  >
                    #{tag}
                  </span>
                ))}
              </div>

            </div>
          </div>
        </div>
      )}

    </div>
  );
}
