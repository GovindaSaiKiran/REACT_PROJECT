import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Globe, Network, ExternalLink } from 'lucide-react';
import SkillBadge from './SkillBadge';
import GlassCard from './ui/GlassCard';

export default function StudentCard({ student }) {
  return (
    <GlassCard hover className="group flex flex-col h-full border border-white/20 dark:border-white/5">
      <div className="p-6 flex-grow">
        <div className="flex items-start justify-between">
          <div className="flex items-center space-x-4">
            <div className="relative">
              <img 
                src={student.profileImage || `https://api.dicebear.com/7.x/avataaars/svg?seed=${student.name}`} 
                alt={student.name} 
                className="w-16 h-16 rounded-full bg-slate-100 dark:bg-dark-800 object-cover border-2 border-white dark:border-dark-700 shadow-md group-hover:scale-105 transition-transform"
              />
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-primary-500 transition-colors">
                {student.name}
              </h3>
              <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                {student.branch} • {student.year}
              </p>
            </div>
          </div>
        </div>
        
        <p className="mt-4 text-slate-600 dark:text-slate-300 text-sm line-clamp-2">
          {student.bio}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {student.skills.slice(0, 3).map((skill, index) => (
            <SkillBadge key={index} skill={skill} />
          ))}
          {student.skills.length > 3 && (
            <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-slate-100/50 text-slate-600 dark:bg-dark-800/50 dark:text-slate-400 border border-slate-200 dark:border-dark-700">
              +{student.skills.length - 3} more
            </span>
          )}
        </div>
      </div>
      
      <div className="px-6 py-4 bg-slate-50/50 dark:bg-dark-900/50 border-t border-slate-100/50 dark:border-dark-800/50 flex justify-between items-center mt-auto backdrop-blur-sm">
        <div className="flex space-x-3">
          {student.github && (
            <a href={student.github} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors">
              <Globe className="w-5 h-5" />
            </a>
          )}
          {student.linkedin && (
            <a href={student.linkedin} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
              <Network className="w-5 h-5" />
            </a>
          )}
          {student.email && (
            <a href={`mailto:${student.email}`} className="text-slate-400 hover:text-red-500 transition-colors">
              <Mail className="w-5 h-5" />
            </a>
          )}
        </div>
        <Link 
          to={`/student/${student.id}`}
          className="flex items-center space-x-1 text-sm font-semibold text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300 transition-colors group/link"
        >
          <span>View Profile</span>
          <ExternalLink className="w-4 h-4 transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5 transition-transform" />
        </Link>
      </div>
    </GlassCard>
  );
}
