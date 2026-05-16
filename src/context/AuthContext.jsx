import React, { createContext, useContext, useState, useEffect } from 'react';
import { authService } from '../services/authService';
import { dbService } from '../services/dbService';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check local storage for existing session on mount
    const user = authService.getCurrentUser();
    if (user) {
      setCurrentUser(user);
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    const { user } = await authService.login(email, password);
    setCurrentUser(user);
    return user;
  };

  const register = async (email, password, profileData) => {
    const { user } = await authService.register(email, password, profileData.name);
    
    // Immediately create the profile in the database with the provided data
    await dbService.createProfile(user.uid, {
      ...profileData,
      email: user.email,
      profileImage: `https://api.dicebear.com/7.x/avataaars/svg?seed=${profileData.name}`
    });
    
    setCurrentUser(user);
    return user;
  };

  const logout = async () => {
    await authService.logout();
    setCurrentUser(null);
  };
  
  const updateProfile = (updates) => {
    const updatedUser = { ...currentUser, ...updates };
    setCurrentUser(updatedUser);
    // Note: To perfectly sync this, we should also call dbService.updateProfile 
    // and authService should probably update the session cache.
    // For now, update the cache directly:
    localStorage.setItem('skillsync_current_user', JSON.stringify(updatedUser));
  };

  const value = {
    currentUser,
    login,
    register,
    logout,
    updateProfile,
    isAuthenticated: !!currentUser,
    loading,
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
