/* ══════════════════════════════════════════════════════
   QuizMaster API Service — Frontend ↔ Backend Bridge
   MySQL: auth, scores, users | MongoDB: quizzes, categories, analytics
   ══════════════════════════════════════════════════════ */

const API_BASE = '/api';

/* ── Auth Token Management ────────────────────────── */
function getToken()   { return localStorage.getItem('qm_token'); }
function setToken(t)  { localStorage.setItem('qm_token', t); }
function clearToken() { localStorage.removeItem('qm_token'); }

function getUser()    { try { return JSON.parse(localStorage.getItem('qm_user')); } catch { return null; } }
function setUser(u)   { localStorage.setItem('qm_user', JSON.stringify(u)); }
function clearUser()  { localStorage.removeItem('qm_user'); }

/* ── Fetch Wrapper ────────────────────────────────── */
async function apiFetch(endpoint, options = {}) {
  const token = getToken();
  const headers = { 'Content-Type': 'application/json', ...options.headers };
  if (token) headers['Authorization'] = `Bearer ${token}`;

  try {
    const res = await fetch(`${API_BASE}${endpoint}`, { ...options, headers });
    const data = await res.json().catch(() => ({}));

    if (!res.ok) {
      const err = new Error(data.message || data.error || `API Error ${res.status}`);
      err.status = res.status;
      err.data = data;
      throw err;
    }
    return data;
  } catch (err) {
    if (err.status) throw err;
    console.warn(`[API] Backend unavailable: ${err.message}`);
    return null;
  }
}

/* ── Auth API (MySQL) ─────────────────────────────── */
export const authAPI = {
  async register(username, email, password) {
    const data = await apiFetch('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ username, email, password }),
    });
    if (data?.token) {
      setToken(data.token);
      setUser(data.user);
    }
    return data;
  },

  async login(email, password) {
    const data = await apiFetch('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
    if (data?.token) {
      setToken(data.token);
      setUser(data.user);
    }
    return data;
  },

  logout() {
    clearToken();
    clearUser();
  },

  isLoggedIn() { return !!getToken(); },
  getUser,
};

/* ── Quiz API (MongoDB) ──────────────────────────── */
export const quizAPI = {
  async getAll(params = {}) {
    const qs = new URLSearchParams();
    if (params.category) qs.set('category', params.category);
    if (params.difficulty) qs.set('difficulty', params.difficulty);
    if (params.search) qs.set('search', params.search);
    if (params.limit) qs.set('limit', params.limit);
    const query = qs.toString() ? `?${qs.toString()}` : '';
    return apiFetch(`/quizzes${query}`);
  },

  async getById(id) {
    return apiFetch(`/quizzes/${id}`);
  },

  async create(quizData) {
    return apiFetch('/quizzes', {
      method: 'POST',
      body: JSON.stringify(quizData),
    });
  },

  async update(id, quizData) {
    return apiFetch(`/quizzes/${id}`, {
      method: 'PUT',
      body: JSON.stringify(quizData),
    });
  },

  async remove(id) {
    return apiFetch(`/quizzes/${id}`, { method: 'DELETE' });
  },

  async getCategories() {
    return apiFetch('/quizzes/categories');
  },
};

/* ── Category API (MongoDB) ──────────────────────── */
export const categoryAPI = {
  async getAll() {
    return apiFetch('/categories');
  },

  async create(data) {
    return apiFetch('/categories', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  async update(id, data) {
    return apiFetch(`/categories/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  },

  async remove(id) {
    return apiFetch(`/categories/${id}`, { method: 'DELETE' });
  },

  async sync() {
    return apiFetch('/categories/sync', { method: 'POST' });
  },
};

/* ── Score API (MySQL) ────────────────────────────── */
export const scoreAPI = {
  async submit(scoreData) {
    return apiFetch('/scores', {
      method: 'POST',
      body: JSON.stringify(scoreData),
    });
  },

  async getHistory(params = {}) {
    const qs = new URLSearchParams();
    if (params.quiz_id) qs.set('quiz_id', params.quiz_id);
    if (params.limit) qs.set('limit', params.limit);
    const query = qs.toString() ? `?${qs.toString()}` : '';
    return apiFetch(`/scores${query}`);
  },

  async getStats() {
    return apiFetch('/scores/stats');
  },

  async getLeaderboard(quizId = null) {
    const params = quizId ? `?quiz_id=${quizId}` : '';
    return apiFetch(`/scores/leaderboard${params}`);
  },
};

/* ── Analytics API (MongoDB) ─────────────────────── */
export const analyticsAPI = {
  async getGlobal() {
    return apiFetch('/analytics');
  },

  async getForQuiz(quizId) {
    return apiFetch(`/analytics/${quizId}`);
  },
};

/* ── User API (MySQL) ─────────────────────────────── */
export const userAPI = {
  async getProfile() {
    return apiFetch('/users/profile');
  },

  async updateProfile(data) {
    return apiFetch('/users/profile', {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  },
};

/* ── Health Check ─────────────────────────────────── */
export async function checkBackendHealth() {
  try {
    const res = await fetch(`${API_BASE}/health`, { signal: AbortSignal.timeout(3000) });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

export default { authAPI, quizAPI, categoryAPI, scoreAPI, analyticsAPI, userAPI, checkBackendHealth };
