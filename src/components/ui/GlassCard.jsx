import React from 'react';

export default function GlassCard({ children, className = '', hover = false }) {
  const hoverStyles = hover ? 'hover:-translate-y-1 hover:shadow-2xl hover:shadow-primary-500/10 transition-all duration-300' : '';
  
  return (
    <div className={`bg-white/70 dark:bg-dark-800/80 backdrop-blur-xl border border-slate-200/50 dark:border-dark-700 shadow-md rounded-2xl overflow-hidden ${hoverStyles} ${className}`}>
      {children}
    </div>
  );
}
