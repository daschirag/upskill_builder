import axios from 'axios';

// Base axios instance — all API calls go through this
const API = axios.create({
  baseURL: 'http://localhost:5000/api',
  withCredentials: true, // sends cookies with every request
});

// Attach JWT token to every request automatically
API.interceptors.request.use((req) => {
  const token = localStorage.getItem('token');
  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }
  return req;
});

// ===== AUTH =====
export const signup = (data) => API.post('/auth/signup', data);
export const login = (data) => API.post('/auth/login', data);
export const logout = () => API.post('/auth/logout');

// ===== PROFILE =====
export const getProfile = () => API.get('/profile');
export const updateProfile = (data) => API.put('/profile', data);

// ===== PROJECTS =====
export const getProjects = () => API.get('/projects');
export const createProject = (data) => API.post('/projects', data);
export const updateProject = (id, data) => API.put(`/projects/${id}`, data);
export const deleteProject = (id) => API.delete(`/projects/${id}`);

// ===== ASSESSMENTS =====
export const getAssessments = () => API.get('/assessments');
export const getQuestions = (skill) => API.get(`/assessments/questions/${skill}`);
export const submitAssessment = (data) => API.post('/assessments/submit', data);
export const getLeaderboard = () => API.get('/assessments/leaderboard');

export default API;