import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Zap, Mail, Lock, User, AlertCircle, Briefcase, GraduationCap, Link as LinkIcon, FileText, Plus, X, FolderGit2 } from 'lucide-react';
import PasswordStrengthMeter from '../components/auth/PasswordStrengthMeter';
import Button from '../components/ui/Button';

export default function Register() {
  // Step 1: Account
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  // Step 2: Profile
  const [branch, setBranch] = useState('');
  const [year, setYear] = useState('');
  const [bio, setBio] = useState('');
  const [github, setGithub] = useState('');
  const [linkedin, setLinkedin] = useState('');
  const [resume, setResume] = useState('');
  
  // Skills
  const [skills, setSkills] = useState([]);
  const [newSkill, setNewSkill] = useState('');
  
  // Projects
  const [projects, setProjects] = useState([]);
  
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(1);
  const { register } = useAuth();
  const navigate = useNavigate();

  const validatePassword = (pass) => {
    const weakPasswords = ['123456', 'abcdef', 'password', 'qwerty'];
    if (weakPasswords.some(weak => pass.toLowerCase().includes(weak))) return false;
    
    const hasLength = pass.length >= 8;
    const hasUpper = /[A-Z]/.test(pass);
    const hasLower = /[a-z]/.test(pass);
    const hasNumber = /\d/.test(pass);
    const hasSpecial = /[^A-Za-z0-9]/.test(pass);
    
    return hasLength && hasUpper && hasLower && hasNumber && hasSpecial;
  };

  const handleNextStep = (e) => {
    e.preventDefault();
    if (!name || !email || !password) {
      setError('Please fill out all basic info.');
      return;
    }
    if (!validatePassword(password)) {
      setError('Please choose a stronger password.');
      return;
    }
    setError('');
    setStep(2);
  };

  const handleAddSkill = () => {
    if (newSkill.trim() && !skills.includes(newSkill.trim())) {
      setSkills([...skills, newSkill.trim()]);
      setNewSkill('');
    }
  };

  const handleAddProject = () => {
    setProjects([...projects, { name: '', description: '', link: '' }]);
  };

  const updateProject = (index, field, value) => {
    const newProjects = [...projects];
    newProjects[index][field] = value;
    setProjects(newProjects);
  };

  const removeProject = (index) => {
    setProjects(projects.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    
    try {
      const profileData = {
        name,
        branch: branch || 'Not specified',
        year: year || 'Not specified',
        bio: bio || 'No bio yet.',
        skills,
        github,
        linkedin,
        resume,
        projects: projects.filter(p => p.name.trim() !== '') // keep only non-empty projects
      };

      await register(email, password, profileData);
      navigate('/home');
    } catch (err) {
      if (err.message === 'auth/email-already-in-use') {
        setError('Account already exists. Please login.');
      } else {
        setError('Failed to create an account. Please try again.');
      }
    }
    setLoading(false);
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center py-12 px-4 sm:px-6 animate-fade-in">
      <div className="max-w-2xl w-full bg-white/70 dark:bg-dark-800/80 backdrop-blur-xl border border-slate-200/50 dark:border-dark-700 rounded-3xl p-8 shadow-2xl relative overflow-hidden">
        <div className="absolute top-[-50px] right-[-50px] w-[150px] h-[150px] bg-primary-500/20 blur-[60px] rounded-full pointer-events-none"></div>
        <div className="absolute bottom-[-50px] left-[-50px] w-[150px] h-[150px] bg-secondary-500/20 blur-[60px] rounded-full pointer-events-none"></div>
        
        <div className="text-center mb-8 relative z-10">
          <div className="mx-auto bg-gradient-premium w-16 h-16 rounded-2xl flex items-center justify-center mb-4 shadow-lg shadow-primary-500/30">
            <Zap className="h-8 w-8 text-white" />
          </div>
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
            {step === 1 ? 'Create an account' : 'Complete your profile'}
          </h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
            {step === 1 ? 'Step 1 of 2: Basic Info' : 'Step 2 of 2: Skills & Portfolio'}
          </p>
        </div>

        {error && (
          <div className="mb-6 relative z-10 bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-400 p-4 rounded-xl text-sm font-medium border border-red-100 dark:border-red-800/50 flex items-start gap-3 animate-slide-up">
            <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        <form className="space-y-6 relative z-10" onSubmit={step === 1 ? handleNextStep : handleSubmit}>
          
          {step === 1 && (
            <div className="space-y-4 animate-fade-in">
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Full Name</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <User className="h-5 w-5 text-slate-400" />
                  </div>
                  <input
                    type="text"
                    required
                    className="block w-full pl-10 pr-3 py-3 border border-slate-200 dark:border-dark-700 rounded-xl bg-white/50 dark:bg-dark-900/50 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary-500 outline-none"
                    placeholder="John Doe"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">College Email</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Mail className="h-5 w-5 text-slate-400" />
                  </div>
                  <input
                    type="email"
                    required
                    className="block w-full pl-10 pr-3 py-3 border border-slate-200 dark:border-dark-700 rounded-xl bg-white/50 dark:bg-dark-900/50 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary-500 outline-none"
                    placeholder="you@college.edu"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Password</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Lock className="h-5 w-5 text-slate-400" />
                  </div>
                  <input
                    type="password"
                    required
                    className="block w-full pl-10 pr-3 py-3 border border-slate-200 dark:border-dark-700 rounded-xl bg-white/50 dark:bg-dark-900/50 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary-500 outline-none"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
                <PasswordStrengthMeter password={password} />
              </div>

              <Button type="submit" className="w-full mt-4">
                Continue to Profile
              </Button>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6 animate-fade-in">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Branch</label>
                  <div className="relative">
                    <Briefcase className="absolute left-3 top-3 h-5 w-5 text-slate-400" />
                    <input
                      type="text"
                      className="block w-full pl-10 pr-3 py-3 border border-slate-200 dark:border-dark-700 rounded-xl bg-white/50 dark:bg-dark-900/50 text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-primary-500"
                      placeholder="e.g. Computer Science"
                      value={branch}
                      onChange={(e) => setBranch(e.target.value)}
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Year</label>
                  <div className="relative">
                    <GraduationCap className="absolute left-3 top-3 h-5 w-5 text-slate-400" />
                    <input
                      type="text"
                      className="block w-full pl-10 pr-3 py-3 border border-slate-200 dark:border-dark-700 rounded-xl bg-white/50 dark:bg-dark-900/50 text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-primary-500"
                      placeholder="e.g. 3rd Year"
                      value={year}
                      onChange={(e) => setYear(e.target.value)}
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Short Bio</label>
                <textarea
                  className="block w-full px-3 py-3 border border-slate-200 dark:border-dark-700 rounded-xl bg-white/50 dark:bg-dark-900/50 text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-primary-500 resize-none"
                  rows="2"
                  placeholder="Tell us about yourself..."
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Skills</label>
                <div className="flex items-center gap-2 mb-2">
                  <input
                    type="text"
                    className="flex-1 px-3 py-2 border border-slate-200 dark:border-dark-700 rounded-xl bg-white/50 dark:bg-dark-900/50 text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-primary-500"
                    placeholder="e.g. React"
                    value={newSkill}
                    onChange={(e) => setNewSkill(e.target.value)}
                    onKeyPress={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        handleAddSkill();
                      }
                    }}
                  />
                  <Button type="button" onClick={handleAddSkill} variant="secondary" className="px-3">
                    <Plus className="w-5 h-5" />
                  </Button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {skills.map((skill, index) => (
                    <span key={index} className="inline-flex items-center gap-1 px-3 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-full text-sm font-medium">
                      {skill}
                      <button type="button" onClick={() => setSkills(skills.filter(s => s !== skill))} className="hover:text-red-500 ml-1">
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">GitHub URL</label>
                  <div className="relative">
                    <LinkIcon className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                    <input
                      type="url"
                      className="block w-full pl-9 pr-3 py-2 border border-slate-200 dark:border-dark-700 rounded-xl bg-white/50 dark:bg-dark-900/50 text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-primary-500 text-sm"
                      placeholder="https://github.com/..."
                      value={github}
                      onChange={(e) => setGithub(e.target.value)}
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">LinkedIn URL</label>
                  <div className="relative">
                    <LinkIcon className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                    <input
                      type="url"
                      className="block w-full pl-9 pr-3 py-2 border border-slate-200 dark:border-dark-700 rounded-xl bg-white/50 dark:bg-dark-900/50 text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-primary-500 text-sm"
                      placeholder="https://linkedin.com/in/..."
                      value={linkedin}
                      onChange={(e) => setLinkedin(e.target.value)}
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Resume Link</label>
                <div className="relative">
                  <FileText className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                  <input
                    type="url"
                    className="block w-full pl-9 pr-3 py-2 border border-slate-200 dark:border-dark-700 rounded-xl bg-white/50 dark:bg-dark-900/50 text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-primary-500 text-sm"
                    placeholder="Google Drive, Portfolio, or PDF link"
                    value={resume}
                    onChange={(e) => setResume(e.target.value)}
                  />
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Projects</label>
                  <button type="button" onClick={handleAddProject} className="text-xs font-medium text-primary-600 dark:text-primary-400 flex items-center">
                    <Plus className="w-3 h-3 mr-1" /> Add Project
                  </button>
                </div>
                {projects.map((proj, index) => (
                  <div key={index} className="p-4 border border-slate-200 dark:border-dark-700 rounded-xl relative bg-slate-50/50 dark:bg-dark-900/30">
                    <button type="button" onClick={() => removeProject(index)} className="absolute top-2 right-2 text-red-500 hover:text-red-700">
                      <X className="w-4 h-4" />
                    </button>
                    <div className="space-y-3 mt-1">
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
                  </div>
                ))}
              </div>

              <div className="flex gap-4 pt-4">
                <Button type="button" variant="secondary" onClick={() => setStep(1)} className="flex-1">
                  Back
                </Button>
                <Button type="submit" disabled={loading} className="flex-1">
                  {loading ? 'Creating...' : 'Finish Registration'}
                </Button>
              </div>
            </div>
          )}
        </form>

        {step === 1 && (
          <div className="mt-8 text-center relative z-10">
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Already have an account?{' '}
              <Link to="/login" className="font-semibold text-primary-600 dark:text-primary-400 hover:text-primary-500 transition-colors">
                Sign in
              </Link>
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
