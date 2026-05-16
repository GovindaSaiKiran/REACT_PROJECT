import React from 'react';

export default function Button({ children, variant = 'primary', className = '', ...props }) {
  const baseStyle = "inline-flex items-center justify-center px-4 py-2 rounded-xl font-medium transition-all duration-300 transform hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-offset-2 dark:focus:ring-offset-dark-900";
  
  const variants = {
    primary: "bg-gradient-premium text-white shadow-lg shadow-primary-500/30 hover:shadow-primary-500/50 focus:ring-primary-500",
    secondary: "bg-white/70 dark:bg-dark-800/80 backdrop-blur-xl border border-slate-200/50 dark:border-dark-700 text-slate-800 dark:text-white hover:bg-white/90 dark:hover:bg-dark-700/80",
    danger: "bg-red-500 text-white shadow-lg shadow-red-500/30 hover:bg-red-600 focus:ring-red-500",
    ghost: "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-dark-800"
  };

  return (
    <button 
      className={`${baseStyle} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
