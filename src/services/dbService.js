// Mock Firestore Database Service

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Helper to read/write to localStorage
const getCollection = (collectionName) => JSON.parse(localStorage.getItem(`skillsync_${collectionName}`) || '[]');
const saveCollection = (collectionName, data) => localStorage.setItem(`skillsync_${collectionName}`, JSON.stringify(data));

export const dbService = {
  // Profiles Collection
  getProfile: async (uid) => {
    await delay(300);
    const profiles = getCollection('profiles');
    return profiles.find(p => p.uid === uid) || null;
  },

  createProfile: async (uid, profileData) => {
    await delay(500);
    const profiles = getCollection('profiles');
    const newProfile = { uid, ...profileData, createdAt: new Date().toISOString() };
    profiles.push(newProfile);
    saveCollection('profiles', profiles);
    return newProfile;
  },

  updateProfile: async (uid, updates) => {
    await delay(500);
    const profiles = getCollection('profiles');
    const index = profiles.findIndex(p => p.uid === uid);
    if (index === -1) throw new Error('Profile not found');
    
    profiles[index] = { ...profiles[index], ...updates, updatedAt: new Date().toISOString() };
    saveCollection('profiles', profiles);
    return profiles[index];
  },

  getAllProfiles: async () => {
    await delay(600);
    return getCollection('profiles');
  },

  // Requests Collection
  createRequest: async (senderUid, receiverUid, message) => {
    await delay(400);
    const requests = getCollection('requests');
    const newRequest = {
      id: 'req_' + Math.random().toString(36).substr(2, 9),
      senderUid,
      receiverUid,
      message,
      status: 'pending', // pending, accepted, rejected
      createdAt: new Date().toISOString()
    };
    requests.push(newRequest);
    saveCollection('requests', requests);
    return newRequest;
  },

  getUserRequests: async (uid) => {
    await delay(300);
    const requests = getCollection('requests');
    return {
      sent: requests.filter(r => r.senderUid === uid),
      received: requests.filter(r => r.receiverUid === uid)
    };
  },

  updateRequestStatus: async (requestId, status) => {
    await delay(400);
    const requests = getCollection('requests');
    const index = requests.findIndex(r => r.id === requestId);
    if (index !== -1) {
      requests[index].status = status;
      requests[index].updatedAt = new Date().toISOString();
      saveCollection('requests', requests);
      return requests[index];
    }
    return null;
  }
};
