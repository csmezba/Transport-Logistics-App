import React, { useState, useEffect, useRef } from 'react';
import { ArrowRight, HelpCircle, AlertCircle, ChevronRight } from 'lucide-react';

// Reusable Metric Counter (simulates react-countup without dependencies)
export function MetricCounter({ 
  value, 
  suffix = '', 
  prefix = '', 
  duration = 2000,
  decimals = 0
}: { 
  value: number; 
  suffix?: string; 
  prefix?: string; 
  duration?: number; 
  decimals?: number;
}) {
  const [count, setCount] = useState(0);
  const elementRef = useRef<HTMLSpanElement>(null);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setHasStarted(true);
        }
      },
      { threshold: 0.1 }
    );
    if (elementRef.current) {
      observer.observe(elementRef.current);
    }
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!hasStarted) return;
    
    let startTimestamp: number | null = null;
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      
      // Easing function outQuad
      const easedProgress = progress * (2 - progress);
      
      setCount(easedProgress * value);
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  }, [hasStarted, value, duration]);

  const formattedCount = count.toLocaleString(undefined, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });

  return (
    <span ref={elementRef} className="font-mono font-black text-2xl sm:text-3xl tracking-tight leading-none text-white">
      {prefix}
      {formattedCount}
      {suffix}
    </span>
  );
}

// Enterprise Styled Section Header
export function SectionHeader({
  badge,
  title,
  subtitle,
  centered = false,
  darkMode = false,
}: {
  badge: string;
  title: string;
  subtitle?: string;
  centered?: boolean;
  darkMode?: boolean;
}) {
  return (
    <div className={`mb-12 space-y-3 ${centered ? 'text-center mx-auto max-w-3xl' : 'text-left'}`}>
      <span className="inline-block bg-brand-red/10 text-brand-red font-mono text-[10px] font-bold tracking-widest uppercase px-3 py-1.5 rounded-full border border-brand-red/25">
        // {badge}
      </span>
      <h2 className={`font-display font-black text-2xl sm:text-4xl tracking-tight leading-none ${
        darkMode ? 'text-white' : 'text-slate-900'
      }`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`text-sm sm:text-base leading-relaxed ${
          darkMode ? 'text-slate-200' : 'text-slate-800'
        }`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}

// Premium glassmorphism card
export function GlassCard({
  children,
  className = '',
  darkMode = false,
}: {
  children: React.ReactNode;
  className?: string;
  darkMode?: boolean;
  key?: React.Key;
}) {
  return (
    <div className={`rounded-xl shadow-lg border p-6 transition-all duration-300 hover:shadow-xl hover:translate-y-[-4px] hover:scale-[1.02] active:scale-[0.98] ${
      darkMode 
        ? 'bg-slate-900/60 border-slate-800 text-white' 
        : 'bg-white/80 border-slate-200/60 text-slate-800'
    } backdrop-blur-md ${className}`}>
      {children}
    </div>
  );
}

// Custom breadcrumb mapping
export function Breadcrumb({
  paths,
  onNavigate,
  darkMode = false,
}: {
  paths: { label: string; tab: string }[];
  onNavigate: (tab: string) => void;
  darkMode?: boolean;
}) {
  return (
    <nav className="flex items-center gap-2 text-xs font-mono py-4 border-b border-dashed dark:border-slate-800 mb-8 overflow-x-auto whitespace-nowrap">
      {paths.map((p, i) => (
        <React.Fragment key={i}>
          {i > 0 && <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />}
          <button
            onClick={() => onNavigate(p.tab)}
            disabled={i === paths.length - 1}
            className={`font-medium uppercase transition shrink-0 ${
              i === paths.length - 1 
                ? 'text-brand-red font-bold' 
                : (darkMode ? 'text-slate-200 hover:text-white' : 'text-slate-800 hover:text-slate-950')
            }`}
          >
            {p.label}
          </button>
        </React.Fragment>
      ))}
    </nav>
  );
}
