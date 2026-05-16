import React from 'react';
import { Link, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ChevronRight, Users, Code, MessageSquare, Zap } from 'lucide-react';

const Landing = () => {
  const { isAuthenticated } = useAuth();

  if (isAuthenticated) {
    return <Navigate to="/home" replace />;
  }

  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center text-center px-4 animate-fade-in relative z-10">
      <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-primary-500/20 blur-[120px] rounded-full animate-pulse-slow"></div>
        <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-secondary-500/20 blur-[120px] rounded-full animate-pulse-slow" style={{ animationDelay: '2s' }}></div>
      </div>

      <Badge>SkillSync Platform</Badge>
      <h1 className="text-5xl md:text-7xl font-bold mt-6 mb-6 tracking-tight">
        Connect. <span className="text-gradient">Collaborate.</span> Elevate.
      </h1>
      <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 max-w-2xl mb-10 leading-relaxed">
        The ultimate skill exchange network for college students. Find peers, share knowledge, and build your professional portfolio before graduation.
      </p>
      <div className="flex flex-col sm:flex-row gap-4 mb-20">
        <Link to="/register" className="px-8 py-4 rounded-xl font-medium bg-gradient-premium text-white shadow-lg shadow-primary-500/30 hover:shadow-primary-500/50 hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-2">
          Join Network <ChevronRight size={18} />
        </Link>
        <Link to="/login" className="px-8 py-4 rounded-xl font-medium bg-white/70 dark:bg-dark-800/80 backdrop-blur-xl border border-slate-200/50 dark:border-dark-700 text-slate-800 dark:text-white hover:bg-white/90 dark:hover:bg-dark-700/80 transition-all duration-300">
          Sign In
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl">
        <FeatureCard 
          icon={<Users className="text-primary-500" size={24} />}
          title="Peer Matching"
          desc="Find students who want to learn your skills and can teach you theirs."
        />
        <FeatureCard 
          icon={<Code className="text-secondary-500" size={24} />}
          title="Project Collab"
          desc="Team up on hackathons and college projects with the right talent."
        />
        <FeatureCard 
          icon={<Zap className="text-blue-500" size={24} />}
          title="AI Insights"
          desc="Get automated resume scores and trending skill suggestions."
        />
      </div>
    </div>
  );
};

const Badge = ({ children }) => (
  <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-primary-100 text-primary-800 dark:bg-primary-900/30 dark:text-primary-400 border border-primary-200 dark:border-primary-800/50">
    <span className="w-1.5 h-1.5 rounded-full bg-primary-500 mr-2 animate-pulse"></span>
    {children}
  </span>
);

const FeatureCard = ({ icon, title, desc }) => (
  <div className="bg-white/70 dark:bg-dark-800/80 backdrop-blur-xl border border-slate-200/50 dark:border-dark-700 p-6 rounded-2xl text-left hover:-translate-y-2 transition-transform duration-300 cursor-default">
    <div className="w-12 h-12 rounded-xl bg-white/50 dark:bg-white/5 flex items-center justify-center mb-4">
      {icon}
    </div>
    <h3 className="text-xl font-semibold mb-2">{title}</h3>
    <p className="text-slate-600 dark:text-slate-400 text-sm">{desc}</p>
  </div>
);

export default Landing;
