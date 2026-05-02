import axios from 'axios';

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001',
  headers: { 'Content-Type': 'application/json' },
});

// ==================== Parents ====================
export const createParent = (data: { name: string; phone: string; email: string }) =>
  api.post('/api/parents', data).then((r) => r.data);

export const getParents = () =>
  api.get('/api/parents').then((r) => r.data);

export const getParent = (id: string) =>
  api.get(`/api/parents/${id}`).then((r) => r.data);

// ==================== Students ====================
export const createStudent = (data: {
  name: string; dob: string; gender: string; currentGrade: string; parentId: string;
}) => api.post('/api/students', data).then((r) => r.data);

export const getStudents = () =>
  api.get('/api/students').then((r) => r.data);

export const getStudent = (id: string) =>
  api.get(`/api/students/${id}`).then((r) => r.data);

// ==================== Classes ====================
export const createClass = (data: {
  name: string; subject: string; dayOfWeek: string; timeSlot: string;
  teacherName: string; maxStudents: number;
}) => api.post('/api/classes', data).then((r) => r.data);

export const getClasses = (day?: string) =>
  api.get('/api/classes', { params: day ? { day } : {} }).then((r) => r.data);

export const getClass = (id: string) =>
  api.get(`/api/classes/${id}`).then((r) => r.data);

// ==================== Registrations ====================
export const registerStudent = (classId: string, studentId: string) =>
  api.post(`/api/classes/${classId}/register`, { studentId }).then((r) => r.data);

export const getRegistrations = () =>
  api.get('/api/registrations').then((r) => r.data);

export const cancelRegistration = (id: string) =>
  api.delete(`/api/registrations/${id}`).then((r) => r.data);

// ==================== Subscriptions ====================
export const createSubscription = (data: {
  studentId: string; packageName: string; startDate: string;
  endDate: string; totalSessions: number;
}) => api.post('/api/subscriptions', data).then((r) => r.data);

export const getSubscriptions = () =>
  api.get('/api/subscriptions').then((r) => r.data);

export const getSubscription = (id: string) =>
  api.get(`/api/subscriptions/${id}`).then((r) => r.data);

export const useSubscriptionSession = (id: string) =>
  api.patch(`/api/subscriptions/${id}/use`).then((r) => r.data);

export default api;
