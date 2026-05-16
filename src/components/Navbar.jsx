import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { Users, LogOut, User, Moon, Sun, Bell, MessageSquare, Home, Zap } from 'lucide-react';

export default function Navbar() {
  const { currentUser, logout } = useAuth();
  const { isDarkMode, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  const NavLink = ({ to, icon: Icon, label }) => {
    const isActive = location.pathname.startsWith(to);
    return (
      <Link 
        to={to} 
        className={`flex items-center space-x-1 px-3 py-2 rounded-xl transition-all duration-300 ${
          isActive 
            ? 'bg-primary-500/10 text-primary-600 dark:text-primary-400' 
            : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-dark-800'
        }`}
      >
        <Icon className="h-5 w-5" />
        <span className="hidden md:inline font-medium">{label}</span>
      </Link>
    );
  };

  return (
    <nav className="fixed w-full z-50 bg-white/70 dark:bg-dark-800/80 backdrop-blur-xl border-b border-slate-200/50 dark:border-dark-700 shadow-sm top-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link to={currentUser ? "/home" : "/"} className="flex items-center space-x-2 group">
            <div className="bg-gradient-premium p-2 rounded-xl group-hover:scale-105 transition-transform">
              <Zap className="h-5 w-5 text-white" />
            </div>
            <span className="font-bold text-xl tracking-tight text-slate-900 dark:text-white">
              Skill<span className="text-gradient">Sync</span>
            </span>
          </Link>
          
          {currentUser && (
            <div className="hidden sm:flex items-center space-x-2">
              <NavLink to="/home" icon={Home} label="Home" />
              <NavLink to="/requests" icon={Users} label="Requests" />
              <NavLink to="/notifications" icon={Bell} label="Alerts" />
            </div>
          )}

          <div className="flex items-center space-x-3">
            <button 
              onClick={toggleTheme} 
              className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-dark-700 transition-colors"
              aria-label="Toggle Dark Mode"
            >
              {isDarkMode ? <Sun className="h-5 w-5 text-yellow-400" /> : <Moon className="h-5 w-5 text-slate-700" />}
            </button>
            
            {currentUser ? (
              <>
                <Link 
                  to="/profile" 
                  className="flex items-center space-x-2 px-3 py-2 rounded-xl hover:bg-slate-100 dark:hover:bg-dark-800 transition-colors border border-transparent dark:hover:border-dark-700"
                >
                  <div className="w-8 h-8 rounded-full bg-gradient-premium flex items-center justify-center text-white font-bold text-sm">
                    {currentUser.name ? currentUser.name.charAt(0).toUpperCase() : 'U'}
                  </div>
                  <span className="hidden lg:inline font-medium text-slate-700 dark:text-slate-200">{currentUser.name}</span>
                </Link>
                <button
                  onClick={handleLogout}
                  className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl transition-colors"
                  aria-label="Logout"
                >
                  <LogOut className="h-5 w-5" />
                </button>
              </>
            ) : (
              <Link 
                to="/login"
                className="px-5 py-2 bg-gradient-premium text-white font-medium rounded-xl hover:shadow-lg hover:shadow-primary-500/30 transition-all hover:-translate-y-0.5"
              >
                Sign In
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
