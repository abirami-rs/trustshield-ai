import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  headers: { 'Content-Type': 'application/json' },
});

// Attach auth token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('trustshield_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle 401 responses
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('trustshield_token');
    }
    return Promise.reject(error);
  }
);

// ============ Auth ============
export const authService = {
  login: async (email: string, password: string) => {
    try {
      const res = await api.post('/auth/login', { email, password });
      return res.data;
    } catch { return null; }
  },
  register: async (name: string, email: string, password: string) => {
    try {
      const res = await api.post('/auth/register', { name, email, password });
      return res.data;
    } catch { return null; }
  },
  getMe: async () => {
    try {
      const res = await api.get('/auth/me');
      return res.data;
    } catch { return null; }
  },
};

// ============ Dashboard ============
export const dashboardService = {
  getStats: async () => {
    try { const res = await api.get('/dashboard/stats'); return res.data; } catch { return null; }
  },
  getLiveFeed: async () => {
    try { const res = await api.get('/dashboard/live-feed'); return res.data; } catch { return null; }
  },
  getTimeline: async () => {
    try { const res = await api.get('/dashboard/timeline'); return res.data; } catch { return null; }
  },
  getActivity: async () => {
    try { const res = await api.get('/dashboard/activity'); return res.data; } catch { return null; }
  },
};

// ============ Threats ============
export const threatService = {
  getThreats: async (params?: Record<string, string>) => {
    try { const res = await api.get('/threats', { params }); return res.data; } catch { return null; }
  },
  getThreat: async (id: string) => {
    try { const res = await api.get(`/threats/${id}`); return res.data; } catch { return null; }
  },
  getIntelFeed: async () => {
    try { const res = await api.get('/threats/intel/feed'); return res.data; } catch { return null; }
  },
  analyzeIndicator: async (type: string, value: string) => {
    try { const res = await api.post('/threats/analyze', { type, value }); return res.data; } catch { return null; }
  },
};

// ============ Fraud ============
export const fraudService = {
  getCases: async (params?: Record<string, string>) => {
    try { const res = await api.get('/fraud/cases', { params }); return res.data; } catch { return null; }
  },
  getCase: async (id: string) => {
    try { const res = await api.get(`/fraud/cases/${id}`); return res.data; } catch { return null; }
  },
  detectFraud: async (transaction: Record<string, unknown>) => {
    try { const res = await api.post('/fraud/detect', transaction); return res.data; } catch { return null; }
  },
  getPatterns: async () => {
    try { const res = await api.get('/fraud/patterns'); return res.data; } catch { return null; }
  },
};

// ============ Scanner ============
export const scannerService = {
  scanQR: async (content: string) => {
    try { const res = await api.post('/scanner/qr', { content }); return res.data; } catch { return null; }
  },
  scanURL: async (url: string) => {
    try { const res = await api.post('/scanner/url', { url }); return res.data; } catch { return null; }
  },
  scanUPI: async (upi_id: string) => {
    try { const res = await api.post('/scanner/upi', { upi_id }); return res.data; } catch { return null; }
  },
  verifyCaller: async (phone: string, caller_name?: string) => {
    try { const res = await api.post('/scanner/verify-caller', { phone, caller_name }); return res.data; } catch { return null; }
  },
  verifySMS: async (content: string, sender: string) => {
    try { const res = await api.post('/scanner/verify-sms', { content, sender }); return res.data; } catch { return null; }
  },
};

// ============ Graph ============
export const graphService = {
  getNetwork: async () => {
    try { const res = await api.get('/graph/network'); return res.data; } catch { return null; }
  },
  getNode: async (id: string) => {
    try { const res = await api.get(`/graph/nodes/${id}`); return res.data; } catch { return null; }
  },
  getPaths: async (source: string, target: string) => {
    try { const res = await api.get(`/graph/paths`, { params: { source, target } }); return res.data; } catch { return null; }
  },
};

// ============ Quantum ============
export const quantumService = {
  getDashboard: async () => {
    try { const res = await api.get('/quantum/dashboard'); return res.data; } catch { return null; }
  },
  getVulnerabilities: async () => {
    try { const res = await api.get('/quantum/vulnerabilities'); return res.data; } catch { return null; }
  },
  getTimeline: async () => {
    try { const res = await api.get('/quantum/timeline'); return res.data; } catch { return null; }
  },
};

// ============ Simulator ============
export const simulatorService = {
  getScenarios: async () => {
    try { const res = await api.get('/simulator/scenarios'); return res.data; } catch { return null; }
  },
  runSimulation: async (scenarioId: string) => {
    try { const res = await api.post(`/simulator/run/${scenarioId}`); return res.data; } catch { return null; }
  },
  getResult: async (id: string) => {
    try { const res = await api.get(`/simulator/results/${id}`); return res.data; } catch { return null; }
  },
};

// ============ Alerts ============
export const alertService = {
  getAlerts: async () => {
    try { const res = await api.get('/alerts'); return res.data; } catch { return null; }
  },
  sendFamilyAlert: async (memberId: string, message: string) => {
    try { const res = await api.post('/alerts/family', { memberId, message }); return res.data; } catch { return null; }
  },
  triggerEmergency: async () => {
    try { const res = await api.post('/alerts/emergency'); return res.data; } catch { return null; }
  },
  markRead: async (id: string) => {
    try { const res = await api.put(`/alerts/${id}/read`); return res.data; } catch { return null; }
  },
};

// ============ Live Scoring ============
export const liveScoringService = {
  scoreConversation: async (text: string) => {
    try { const res = await api.post('/scoring/conversation', { text }); return res.data; } catch { return null; }
  },
};

export default api;
