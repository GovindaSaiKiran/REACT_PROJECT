import React, { useState, useEffect } from 'react';
import { studentsData } from '../data/dummyData';
import StudentCard from '../components/StudentCard';
import SearchBar from '../components/SearchBar';
import GlassCard from '../components/ui/GlassCard';
import Badge from '../components/ui/Badge';
import { TrendingUp, Sparkles, BookOpen } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Home() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const { currentUser } = useAuth();

  useEffect(() => {
    // Simulate API call to dbService
    const timer = setTimeout(() => {
      setStudents(studentsData);
      setLoading(false);
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  const filteredStudents = students.filter((student) => {
    const searchLower = searchTerm.toLowerCase();
    // Exclude current user from feed
    if (student.email === currentUser?.email) return false;
    
    return (
      student.name.toLowerCase().includes(searchLower) ||
      student.branch.toLowerCase().includes(searchLower) ||
      student.skills.some(skill => skill.toLowerCase().includes(searchLower))
    );
  });

  const trendingSkills = ['React.js', 'Machine Learning', 'UI/UX Design', 'Node.js', 'Python', 'Figma'];
  const aiSuggestions = ['Next.js', 'Tailwind CSS', 'TypeScript'];

  return (
    <div className="animate-fade-in space-y-8">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row gap-8 items-start justify-between">
        <div className="md:w-2/3">
          <h1 className="text-4xl font-extrabold text-slate-900 dark:text-white mb-4 tracking-tight">
            Discover <span className="text-gradient">Collaborators</span>
          </h1>
          <p className="text-lg text-slate-600 dark:text-slate-400 mb-6">
            Connect with talented peers. Teach what you know, learn what you don't.
          </p>
          <SearchBar value={searchTerm} onChange={setSearchTerm} />
        </div>
        
        {/* Right Sidebar - Widgets */}
        <div className="w-full md:w-1/3 space-y-6">
          <GlassCard className="p-5">
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp className="text-secondary-500 w-5 h-5" />
              <h3 className="font-semibold text-slate-900 dark:text-white">Trending Skills</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {trendingSkills.map(skill => (
                <Badge key={skill} variant="outline" className="cursor-pointer hover:bg-secondary-500/10 transition-colors">
                  {skill}
                </Badge>
              ))}
            </div>
          </GlassCard>

          <GlassCard className="p-5 bg-gradient-to-br from-primary-500/10 to-secondary-500/10 border-primary-500/20">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="text-primary-500 w-5 h-5" />
              <h3 className="font-semibold text-slate-900 dark:text-white">AI Suggestions for You</h3>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-3">
              Based on your profile, learning these skills would boost your collab rate by 40%:
            </p>
            <div className="flex flex-col gap-2">
              {aiSuggestions.map(skill => (
                <div key={skill} className="flex items-center gap-2 text-sm font-medium text-slate-800 dark:text-slate-200">
                  <BookOpen className="w-4 h-4 text-primary-500" /> {skill}
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      </div>

      {/* Main Feed */}
      <div>
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Recommended Peers</h2>
        {loading ? (
          <div className="flex justify-center py-20">
            <div className="w-12 h-12 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin"></div>
          </div>
        ) : (
          <>
            {filteredStudents.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredStudents.map((student) => (
                  <StudentCard key={student.id} student={student} />
                ))}
              </div>
            ) : (
              <GlassCard className="text-center py-20">
                <div className="text-5xl mb-4">🔍</div>
                <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">No students found</h3>
                <p className="text-slate-500 dark:text-slate-400">Try adjusting your search terms or exploring different skills.</p>
              </GlassCard>
            )}
          </>
        )}
      </div>
    </div>
  );
}
