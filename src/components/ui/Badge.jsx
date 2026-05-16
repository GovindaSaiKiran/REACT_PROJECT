import React from 'react';

export default function Badge({ children, variant = 'primary', icon: Icon, className = '' }) {
  const variants = {
    primary: 'bg-primary-100 text-primary-800 dark:bg-primary-900/30 dark:text-primary-400 border border-primary-200 dark:border-primary-800/50',
    secondary: 'bg-secondary-100 text-secondary-800 dark:bg-secondary-900/30 dark:text-secondary-400 border border-secondary-200 dark:border-secondary-800/50',
    outline: 'bg-transparent text-slate-700 dark:text-slate-300 border border-slate-300 dark:border-slate-700',
    gradient: 'bg-gradient-premium text-white shadow-md shadow-primary-500/20 border-none'
  };

  return (
    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold tracking-wide ${variants[variant]} ${className}`}>
      {Icon && <Icon className="w-3 h-3 mr-1.5" />}
      {children}
    </span>
  );
}
