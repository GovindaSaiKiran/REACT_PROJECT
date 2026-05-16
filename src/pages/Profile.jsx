import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { dbService } from '../services/dbService';
import { Mail, Briefcase, GraduationCap, Globe, Network, Camera, Plus, X, Save, FileText, Sparkles, Phone, IdCard } from 'lucide-react';
import SkillBadge from '../components/SkillBadge';
import GlassCard from '../components/ui/GlassCard';
import Button from '../components/ui/Button';

export default function Profile() {
  const { currentUser } = useAuth();
  const [profile, setProfile] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState(null);
  const [newSkill, setNewSkill] = useState('');
  const [loading, setLoading] = useState(true);
  const [analyzing, setAnalyzing] = useState(false);
  const [aiScore, setAiScore] = useState(null);

  useEffect(() => {
    const fetchProfile = async () => {
      if (currentUser) {
        let data = await dbService.getProfile(currentUser.uid);
        
        // If no profile exists, create a default one
        if (!data) {
          data = await dbService.createProfile(currentUser.uid, {
            name: currentUser.name || 'New Student',
            email: currentUser.email,
            bio: 'Computer Science student passionate about web development.',
            branch: 'Computer Science',
            year: '3rd Year',
            rollNumber: 'Not provided',
            phone: 'Not provided',
            skills: ['React', 'JavaScript'],
            github: '',
            linkedin: '',
            resume: '',
            projects: [],
            profileImage: `https://api.dicebear.com/7.x/avataaars/svg?seed=${currentUser.name || 'user'}`
          });
        }
        setProfile(data);
        setFormData(data);
      }
      setLoading(false);
    };
    fetchProfile();
  }, [currentUser]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleAddSkill = () => {
    if (newSkill.trim() && !formData.skills.includes(newSkill.trim())) {
      setFormData({
        ...formData,
        skills: [...formData.skills, newSkill.trim()]
      });
      setNewSkill('');
    }
  };

  const handleRemoveSkill = (skillToRemove) => {
    setFormData({
      ...formData,
      skills: formData.skills.filter(s => s !== skillToRemove)
    });
  };

  const handleAddProject = () => {
    const currentProjects = formData.projects || [];
    setFormData({
      ...formData,
      projects: [...currentProjects, { name: '', link: '', description: '' }]
    });
  };

  const updateProject = (index, field, value) => {
    const currentProjects = [...(formData.projects || [])];
    currentProjects[index][field] = value;
    setFormData({ ...formData, projects: currentProjects });
  };

  const removeProject = (index) => {
    const currentProjects = [...(formData.projects || [])];
    currentProjects.splice(index, 1);
    setFormData({ ...formData, projects: currentProjects });
  };

  const handleSave = async () => {
    const updated = await dbService.updateProfile(currentUser.uid, formData);
    setProfile(updated);
    setIsEditing(false);
  };

  const handleAnalyzeResume = () => {
    setAnalyzing(true);
    setTimeout(() => {
      setAnalyzing(false);
      // Generate a mock score between 75 and 98
      setAiScore(Math.floor(Math.random() * (98 - 75 + 1) + 75));
    }, 2000);
  };

  if (loading || !profile) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="w-12 h-12 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto animate-fade-in space-y-6">
      <GlassCard className="overflow-hidden border-none shadow-2xl">
        
        {/* Header Cover */}
        <div className="h-40 sm:h-56 bg-gradient-premium relative">
          <div className="absolute -bottom-16 left-8">
            <div className="relative group">
              <img 
                src={profile.profileImage} 
                alt={profile.name} 
                className="w-32 h-32 rounded-full border-4 border-white dark:border-dark-900 bg-slate-100 dark:bg-slate-800 object-cover shadow-xl"
              />
              {isEditing && (
                <div className="absolute inset-0 bg-black/50 rounded-full flex items-center justify-center cursor-pointer transition-opacity backdrop-blur-sm">
                  <Camera className="w-8 h-8 text-white" />
                </div>
              )}
            </div>
          </div>
          <div className="absolute top-4 right-4">
            {!isEditing ? (
              <Button 
                variant="secondary"
                onClick={() => setIsEditing(true)}
              >
                Edit Profile
              </Button>
            ) : (
              <Button 
                variant="primary"
                onClick={handleSave}
              >
                <Save className="w-4 h-4 mr-2" />
                Save Changes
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
                {isEditing ? (
                  <input 
                    type="text" 
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="text-3xl font-bold bg-white/50 dark:bg-dark-900/50 border border-slate-200 dark:border-dark-700 rounded-lg px-3 py-1 w-full text-slate-900 dark:text-white focus:ring-2 focus:ring-primary-500 outline-none"
                  />
                ) : (
                  <h1 className="text-3xl font-bold text-slate-900 dark:text-white">{profile.name}</h1>
                )}
                
                {isEditing ? (
                  <textarea 
                    name="bio"
                    value={formData.bio}
                    onChange={handleChange}
                    rows="3"
                    className="mt-4 text-slate-600 dark:text-slate-400 bg-white/50 dark:bg-dark-900/50 border border-slate-200 dark:border-dark-700 rounded-lg px-3 py-2 w-full focus:ring-2 focus:ring-primary-500 outline-none resize-none"
                    placeholder="Write a short bio..."
                  />
                ) : (
                  <p className="mt-4 text-slate-600 dark:text-slate-400 text-lg leading-relaxed">{profile.bio}</p>
                )}
              </div>

              <div className="bg-slate-50/50 dark:bg-dark-900/30 rounded-2xl p-6 border border-slate-100 dark:border-dark-800">
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Academic & Personal Details</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="flex items-center space-x-3">
                    <div className="p-3 bg-primary-100 dark:bg-primary-900/30 rounded-xl">
                      <Briefcase className="w-5 h-5 text-primary-600 dark:text-primary-400" />
                    </div>
                    <div className="flex-1">
                      <p className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wider font-semibold mb-1">Branch</p>
                      {isEditing ? (
                        <input 
                          type="text" 
                          name="branch"
                          value={formData.branch}
                          onChange={handleChange}
                          className="font-medium bg-white dark:bg-dark-800 border border-slate-200 dark:border-dark-700 rounded px-2 py-1 w-full outline-none text-slate-900 dark:text-white"
                        />
                      ) : (
                        <p className="font-medium text-slate-900 dark:text-white">{profile.branch}</p>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="p-3 bg-secondary-100 dark:bg-secondary-900/30 rounded-xl">
                      <GraduationCap className="w-5 h-5 text-secondary-600 dark:text-secondary-400" />
                    </div>
                    <div className="flex-1">
                      <p className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wider font-semibold mb-1">Year</p>
                      {isEditing ? (
                        <input 
                          type="text" 
                          name="year"
                          value={formData.year}
                          onChange={handleChange}
                          className="font-medium bg-white dark:bg-dark-800 border border-slate-200 dark:border-dark-700 rounded px-2 py-1 w-full outline-none text-slate-900 dark:text-white"
                        />
                      ) : (
                        <p className="font-medium text-slate-900 dark:text-white">{profile.year}</p>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="p-3 bg-primary-100 dark:bg-primary-900/30 rounded-xl">
                      <IdCard className="w-5 h-5 text-primary-600 dark:text-primary-400" />
                    </div>
                    <div className="flex-1">
                      <p className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wider font-semibold mb-1">Roll Number</p>
                      {isEditing ? (
                        <input 
                          type="text" 
                          name="rollNumber"
                          value={formData.rollNumber || ''}
                          onChange={handleChange}
                          placeholder="e.g. CS21B101"
                          className="font-medium bg-white dark:bg-dark-800 border border-slate-200 dark:border-dark-700 rounded px-2 py-1 w-full outline-none text-slate-900 dark:text-white"
                        />
                      ) : (
                        <p className="font-medium text-slate-900 dark:text-white">{profile.rollNumber || 'Not provided'}</p>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="p-3 bg-secondary-100 dark:bg-secondary-900/30 rounded-xl">
                      <Phone className="w-5 h-5 text-secondary-600 dark:text-secondary-400" />
                    </div>
                    <div className="flex-1">
                      <p className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wider font-semibold mb-1">Phone</p>
                      {isEditing ? (
                        <input 
                          type="text" 
                          name="phone"
                          value={formData.phone || ''}
                          onChange={handleChange}
                          placeholder="e.g. +1 234..."
                          className="font-medium bg-white dark:bg-dark-800 border border-slate-200 dark:border-dark-700 rounded px-2 py-1 w-full outline-none text-slate-900 dark:text-white"
                        />
                      ) : (
                        <p className="font-medium text-slate-900 dark:text-white">{profile.phone || 'Not provided'}</p>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-slate-50/50 dark:bg-dark-900/30 rounded-2xl p-6 border border-slate-100 dark:border-dark-800">
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-3 flex items-center justify-between">
                  Skills
                  {!isEditing && (
                    <button 
                      onClick={() => setIsEditing(true)}
                      className="text-sm font-medium text-primary-600 dark:text-primary-400 flex items-center"
                    >
                      <Plus className="w-4 h-4 mr-1" /> Add Skill
                    </button>
                  )}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {formData.skills.map((skill, index) => (
                    <div key={index} className="relative group">
                      <SkillBadge skill={skill} />
                      {isEditing && (
                        <button 
                          onClick={() => handleRemoveSkill(skill)}
                          className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity shadow-sm"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      )}
                    </div>
                  ))}
                  
                  {isEditing && (
                    <div className="flex items-center space-x-2 mt-2 w-full sm:w-auto">
                      <input 
                        type="text" 
                        value={newSkill}
                        onChange={(e) => setNewSkill(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handleAddSkill()}
                        placeholder="Add a new skill..."
                        className="text-sm bg-white dark:bg-dark-800 border border-slate-200 dark:border-dark-700 rounded-xl px-4 py-2 outline-none focus:ring-2 focus:ring-primary-500 flex-1 sm:w-48 dark:text-white"
                      />
                      <Button 
                        variant="primary"
                        onClick={handleAddSkill}
                        className="px-3"
                      >
                        <Plus className="w-5 h-5" />
                      </Button>
                    </div>
                  )}
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Projects</h3>
                  {isEditing && (
                    <button type="button" onClick={handleAddProject} className="text-sm font-medium text-primary-600 dark:text-primary-400 flex items-center">
                      <Plus className="w-4 h-4 mr-1" /> Add Project
                    </button>
                  )}
                </div>
                <div className="space-y-4">
                  {(formData.projects || []).map((proj, index) => (
                    <div key={index} className="bg-slate-50/50 dark:bg-dark-900/30 rounded-xl p-5 border border-slate-100 dark:border-dark-800 relative">
                      {isEditing ? (
                        <>
                          <button type="button" onClick={() => removeProject(index)} className="absolute top-3 right-3 text-red-500 hover:text-red-700">
                            <X className="w-4 h-4" />
                          </button>
                          <div className="space-y-3 mt-1 pr-6">
                            <input
                              type="text"
                              className="block w-full px-3 py-2 border border-slate-200 dark:border-dark-700 rounded-lg text-sm bg-white dark:bg-dark-800 text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-primary-500"
                              placeholder="Project Name"
                              value={proj.name}
                              onChange={(e) => updateProject(index, 'name', e.target.value)}
                            />
                            <input
                              type="url"
                              className="block w-full px-3 py-2 border border-slate-200 dark:border-dark-700 rounded-lg text-sm bg-white dark:bg-dark-800 text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-primary-500"
                              placeholder="Project Link (Optional)"
                              value={proj.link}
                              onChange={(e) => updateProject(index, 'link', e.target.value)}
                            />
                            <textarea
                              className="block w-full px-3 py-2 border border-slate-200 dark:border-dark-700 rounded-lg text-sm bg-white dark:bg-dark-800 text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-primary-500 resize-none"
                              rows="2"
                              placeholder="Short description"
                              value={proj.description}
                              onChange={(e) => updateProject(index, 'description', e.target.value)}
                            />
                          </div>
                        </>
                      ) : (
                        <>
                          <h4 className="font-bold text-slate-900 dark:text-white text-lg">{proj.name}</h4>
                          <p className="text-slate-600 dark:text-slate-400 mt-2 text-sm">{proj.description}</p>
                          {proj.link && (
                            <a href={proj.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center mt-3 text-sm font-medium text-primary-600 dark:text-primary-400 hover:underline">
                              View Project <Globe className="w-3 h-3 ml-1" />
                            </a>
                          )}
                        </>
                      )}
                    </div>
                  ))}
                  {(!formData.projects || formData.projects.length === 0) && !isEditing && (
                    <p className="text-slate-500 dark:text-slate-400 text-sm">No projects added yet.</p>
                  )}
                </div>
              </div>
            </div>

            {/* Right Column: Contact & AI */}
            <div className="space-y-6">
              
              {/* AI Resume Analyzer Mock */}
              <GlassCard className="p-6 bg-gradient-to-br from-primary-500/5 to-secondary-500/5 border-primary-500/20 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-10">
                  <Sparkles className="w-24 h-24 text-primary-500" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2 flex items-center gap-2 relative z-10">
                  <Sparkles className="w-5 h-5 text-primary-500" />
                  AI Resume Score
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-4 relative z-10">
                  Let AI analyze your profile and skills to predict your hireability score.
                </p>
                
                {aiScore ? (
                  <div className="text-center animate-slide-up">
                    <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-gradient-premium text-white text-3xl font-bold shadow-lg shadow-primary-500/30 mb-2">
                      {aiScore}
                    </div>
                    <p className="text-sm font-medium text-primary-600 dark:text-primary-400">Excellent Profile!</p>
                  </div>
                ) : (
                  <Button 
                    variant="primary" 
                    className="w-full relative z-10"
                    onClick={handleAnalyzeResume}
                    disabled={analyzing}
                  >
                    {analyzing ? (
                      <span className="flex items-center gap-2">
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        Analyzing...
                      </span>
                    ) : (
                      <span className="flex items-center gap-2">
                        <FileText className="w-4 h-4" />
                        Analyze Profile
                      </span>
                    )}
                  </Button>
                )}
              </GlassCard>

              <div className="bg-slate-50/50 dark:bg-dark-900/30 rounded-2xl p-6 border border-slate-100 dark:border-dark-800">
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Contact Info</h3>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3 group">
                    <div className="p-2 bg-white dark:bg-dark-800 rounded-lg shadow-sm group-hover:shadow transition-shadow">
                      <Mail className="w-4 h-4 text-slate-500" />
                    </div>
                    <span className="text-sm text-slate-700 dark:text-slate-300 truncate">{profile.email}</span>
                  </div>
                  
                  <div className="flex items-center space-x-3 group">
                    <div className="p-2 bg-white dark:bg-dark-800 rounded-lg shadow-sm group-hover:shadow transition-shadow">
                      <Globe className="w-4 h-4 text-slate-500" />
                    </div>
                    {isEditing ? (
                      <input 
                        type="text" 
                        name="github"
                        value={formData.github}
                        onChange={handleChange}
                        placeholder="GitHub URL"
                        className="text-sm bg-white dark:bg-dark-800 border border-slate-200 dark:border-dark-700 rounded px-2 py-1 w-full outline-none text-slate-900 dark:text-white"
                      />
                    ) : (
                      <a href={profile.github || '#'} target="_blank" rel="noopener noreferrer" className={`text-sm ${profile.github ? 'text-primary-600 dark:text-primary-400 hover:underline' : 'text-slate-400'} truncate`}>
                        {profile.github ? 'GitHub Profile' : 'Not added'}
                      </a>
                    )}
                  </div>

                  <div className="flex items-center space-x-3 group">
                    <div className="p-2 bg-white dark:bg-dark-800 rounded-lg shadow-sm group-hover:shadow transition-shadow">
                      <Network className="w-4 h-4 text-slate-500" />
                    </div>
                    {isEditing ? (
                      <input 
                        type="text" 
                        name="linkedin"
                        value={formData.linkedin}
                        onChange={handleChange}
                        placeholder="LinkedIn URL"
                        className="text-sm bg-white dark:bg-dark-800 border border-slate-200 dark:border-dark-700 rounded px-2 py-1 w-full outline-none text-slate-900 dark:text-white"
                      />
                    ) : (
                      <a href={profile.linkedin || '#'} target="_blank" rel="noopener noreferrer" className={`text-sm ${profile.linkedin ? 'text-primary-600 dark:text-primary-400 hover:underline' : 'text-slate-400'} truncate`}>
                        {profile.linkedin ? 'LinkedIn Profile' : 'Not added'}
                      </a>
                    )}
                  </div>

                  <div className="flex items-center space-x-3 group">
                    <div className="p-2 bg-white dark:bg-dark-800 rounded-lg shadow-sm group-hover:shadow transition-shadow">
                      <FileText className="w-4 h-4 text-slate-500" />
                    </div>
                    {isEditing ? (
                      <input 
                        type="text" 
                        name="resume"
                        value={formData.resume || ''}
                        onChange={handleChange}
                        placeholder="Resume Link (PDF, Drive)"
                        className="text-sm bg-white dark:bg-dark-800 border border-slate-200 dark:border-dark-700 rounded px-2 py-1 w-full outline-none text-slate-900 dark:text-white"
                      />
                    ) : (
                      <a href={profile.resume || '#'} target="_blank" rel="noopener noreferrer" className={`text-sm ${profile.resume ? 'text-primary-600 dark:text-primary-400 hover:underline' : 'text-slate-400'} truncate`}>
                        {profile.resume ? 'View Resume' : 'Not added'}
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </GlassCard>
    </div>
  );
}
