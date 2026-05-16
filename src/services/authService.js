// Mock Firebase Authentication Service
// Simulates Firebase Auth API

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

const USERS_KEY = 'skillsync_mock_users';
const SESSION_KEY = 'skillsync_current_user';

const getUsers = () => JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
const saveUsers = (users) => localStorage.setItem(USERS_KEY, JSON.stringify(users));

export const authService = {
  // Simulate createUserWithEmailAndPassword
  register: async (email, password, name) => {
    await delay(1000); // Simulate network latency
    const users = getUsers();
    
    // Check if email already exists
    if (users.find(u => u.email.toLowerCase() === email.toLowerCase())) {
      throw new Error('auth/email-already-in-use');
    }

    const newUser = {
      uid: 'uid_' + Math.random().toString(36).substr(2, 9),
      email: email.toLowerCase(),
      password, // In a real app, never store passwords! This is just a mock DB.
      emailVerified: true, // Auto-verified for mock purposes, or we can force them to click a mock link
      name,
      createdAt: new Date().toISOString()
    };

    users.push(newUser);
    saveUsers(users);

    // Auto login after register (or we can require verification)
    const { password: _, ...userWithoutPassword } = newUser;
    localStorage.setItem(SESSION_KEY, JSON.stringify(userWithoutPassword));
    return { user: userWithoutPassword };
  },

  // Simulate signInWithEmailAndPassword
  login: async (email, password) => {
    await delay(800);
    const users = getUsers();
    const user = users.find(u => u.email.toLowerCase() === email.toLowerCase());

    if (!user) {
      throw new Error('auth/user-not-found');
    }
    
    if (user.password !== password) {
      throw new Error('auth/wrong-password');
    }

    const { password: _, ...userWithoutPassword } = user;
    localStorage.setItem(SESSION_KEY, JSON.stringify(userWithoutPassword));
    return { user: userWithoutPassword };
  },

  // Simulate signOut
  logout: async () => {
    await delay(300);
    localStorage.removeItem(SESSION_KEY);
  },

  // Get current user session
  getCurrentUser: () => {
    const session = localStorage.getItem(SESSION_KEY);
    return session ? JSON.parse(session) : null;
  }
};
