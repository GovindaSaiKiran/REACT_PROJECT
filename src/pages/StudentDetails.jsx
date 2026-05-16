import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { dbService } from '../services/dbService';
import { useAuth } from '../context/AuthContext';
import { ArrowLeft, Mail, Globe, Network, MessageSquare, Briefcase, GraduationCap } from 'lucide-react';
import SkillBadge from '../components/SkillBadge';
import GlassCard from '../components/ui/GlassCard';
import Button from '../components/ui/Button';

export default function StudentDetails() {
  const { id } = useParams();
  const { currentUser } = useAuth();
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [requestSent, setRequestSent] = useState(false);
  const [sending, setSending] = useState(false);

  useEffect(() => {
    const fetchStudent = async () => {
      const data = await dbService.getProfile(id);
      setStudent(data);
      setLoading(false);
    };
    fetchStudent();
  }, [id]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="w-12 h-12 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!student) {
    return (
      <div className="text-center py-20 animate-fade-in">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">Student Not Found</h2>
        <Link to="/home" className="text-primary-600 hover:text-primary-700 font-medium">
          ← Back to Directory
        </Link>
      </div>
    );
  }

  const handleConnect = async () => {
    if (!currentUser) return;
    setSending(true);
    await dbService.createRequest(
      currentUser.uid, 
      student.uid, 
      `Hi ${student.name}, I'd like to connect and exchange skills!`
    );
    setSending(false);
    setRequestSent(true);
    window.location.href = `mailto:${student.email}?subject=SkillSync Request from ${currentUser.name}&body=Hi ${student.name}, I'd like to connect and exchange skills!`;
  };

  return (
    <div className="max-w-4xl mx-auto animate-fade-in pb-12 space-y-6">
      <Link to="/home" className="inline-flex items-center space-x-2 text-slate-500 hover:text-primary-600 dark:text-slate-400 dark:hover:text-primary-400 font-medium transition-colors">
        <ArrowLeft className="w-5 h-5" />
        <span>Back to Directory</span>
      </Link>

      <GlassCard className="overflow-hidden border-none shadow-2xl">
        
        {/* Header Cover */}
        <div className="h-40 sm:h-56 bg-gradient-premium relative">
          <div className="absolute -bottom-16 left-8">
            <div className="relative group">
              <img 
                src={student.profileImage || `https://api.dicebear.com/7.x/avataaars/svg?seed=${student.name}`} 
                alt={student.name} 
                className="w-32 h-32 rounded-full border-4 border-white dark:border-dark-900 bg-slate-100 dark:bg-slate-800 object-cover shadow-xl"
              />
            </div>
          </div>
          <div className="absolute top-4 right-4">
             {currentUser && currentUser.uid !== student.uid && (
                <Button 
                  onClick={handleConnect}
                  disabled={requestSent || sending}
                  variant={requestSent ? "secondary" : "primary"}
                >
                  {sending ? (
                    <span className="flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      Sending...
                    </span>
                  ) : requestSent ? (
                    <span className="flex items-center gap-2 text-green-600 dark:text-green-400">
                      Request Sent!
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      <MessageSquare className="w-4 h-4" />
                      Connect
                    </span>
                  )}
                </Button>
              )}
          </div>
        </div>

        {/* Profile Content */}
        <div className="pt-20 px-8 pb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Left Column: Info */}
            <div className="md:col-span-2 space-y-6">
              <div>
                <h1 className="text-3xl font-bold text-slate-900 dark:text-white">{student.name}</h1>
                <p className="mt-4 text-slate-600 dark:text-slate-400 text-lg leading-relaxed">{student.bio}</p>
              </div>

              <div className="bg-slate-50/50 dark:bg-dark-900/30 rounded-2xl p-6 border border-slate-100 dark:border-dark-800">
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Academic Details</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="flex items-center space-x-3">
                    <div className="p-3 bg-primary-100 dark:bg-primary-900/30 rounded-xl">
                      <Briefcase className="w-5 h-5 text-primary-600 dark:text-primary-400" />
                    </div>
                    <div className="flex-1">
                      <p className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wider font-semibold mb-1">Branch</p>
                      <p className="font-medium text-slate-900 dark:text-white">{student.branch}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="p-3 bg-secondary-100 dark:bg-secondary-900/30 rounded-xl">
                      <GraduationCap className="w-5 h-5 text-secondary-600 dark:text-secondary-400" />
                    </div>
                    <div className="flex-1">
                      <p className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wider font-semibold mb-1">Year</p>
                      <p className="font-medium text-slate-900 dark:text-white">{student.year}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-3">Technical Skills</h3>
                <div className="flex flex-wrap gap-2">
                  {student.skills?.map((skill, index) => (
                    <SkillBadge key={index} skill={skill} />
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Projects</h3>
                <div className="space-y-4">
                  {(student.projects || []).map((proj, index) => (
                    <div key={index} className="bg-slate-50/50 dark:bg-dark-900/30 rounded-xl p-5 border border-slate-100 dark:border-dark-800">
                      <h4 className="font-bold text-slate-900 dark:text-white text-lg">{proj.name}</h4>
                      <p className="text-slate-600 dark:text-slate-400 mt-2 text-sm">{proj.description}</p>
                      {proj.link && (
                        <a href={proj.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center mt-3 text-sm font-medium text-primary-600 dark:text-primary-400 hover:underline">
                          View Project <Globe className="w-3 h-3 ml-1" />
                        </a>
                      )}
                    </div>
                  ))}
                  {(!student.projects || student.projects.length === 0) && (
                    <p className="text-slate-500 dark:text-slate-400 text-sm">No projects added yet.</p>
                  )}
                </div>
              </div>
            </div>

            {/* Right Column: Contact */}
            <div className="space-y-6">
              <div className="bg-slate-50/50 dark:bg-dark-900/30 rounded-2xl p-6 border border-slate-100 dark:border-dark-800">
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Connect</h3>
                <div className="space-y-4">
                  {student.email && (
                    <div className="flex items-center space-x-3 group">
                      <div className="p-2 bg-white dark:bg-dark-800 rounded-lg shadow-sm group-hover:shadow transition-shadow">
                        <Mail className="w-4 h-4 text-slate-500" />
                      </div>
                      <a href={`mailto:${student.email}`} className="text-sm text-slate-700 dark:text-slate-300 hover:text-primary-600 dark:hover:text-primary-400 truncate transition-colors">
                        {student.email}
                      </a>
                    </div>
                  )}
                  {student.github && (
                    <div className="flex items-center space-x-3 group">
                      <div className="p-2 bg-white dark:bg-dark-800 rounded-lg shadow-sm group-hover:shadow transition-shadow">
                        <Globe className="w-4 h-4 text-slate-500" />
                      </div>
                      <a href={student.github} target="_blank" rel="noopener noreferrer" className="text-sm text-primary-600 dark:text-primary-400 hover:underline truncate">
                        GitHub Profile
                      </a>
                    </div>
                  )}
                  {student.linkedin && (
                    <div className="flex items-center space-x-3 group">
                      <div className="p-2 bg-white dark:bg-dark-800 rounded-lg shadow-sm group-hover:shadow transition-shadow">
                        <Network className="w-4 h-4 text-slate-500" />
                      </div>
                      <a href={student.linkedin} target="_blank" rel="noopener noreferrer" className="text-sm text-primary-600 dark:text-primary-400 hover:underline truncate">
                        LinkedIn Profile
                      </a>
                    </div>
                  )}
                  {student.resume && (
                    <div className="flex items-center space-x-3 group">
                      <div className="p-2 bg-white dark:bg-dark-800 rounded-lg shadow-sm group-hover:shadow transition-shadow">
                        <Briefcase className="w-4 h-4 text-slate-500" />
                      </div>
                      <a href={student.resume} target="_blank" rel="noopener noreferrer" className="text-sm text-primary-600 dark:text-primary-400 hover:underline truncate">
                        View Resume
                      </a>
                    </div>
                  )}
                </div>
              </div>
            </div>

          </div>
        </div>
      </GlassCard>
    </div>
  );
}
