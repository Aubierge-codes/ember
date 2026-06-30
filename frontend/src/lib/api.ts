/**
 * ember/frontend/src/lib/api.ts
 *
 * Changes vs original:
 *  - Added menuApi.listAdmin() — fetches all items including unavailable ones
 *  - Added sseApi — lightweight SSE helpers for real-time subscriptions
 *    (orders, reservations, menu events streamed from NestJS @Sse endpoints)
 */

import axios from 'axios';

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

export const api = axios.create({
  baseURL: BASE_URL,
  headers: { 'Content-Type': 'application/json' },
});

// Attach token from localStorage on every request
api.interceptors.request.use((config) => {
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('ember-token');
    if (token) config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle 401 globally
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401 && typeof window !== 'undefined') {
      localStorage.removeItem('ember-token');
      localStorage.removeItem('ember-user');
      window.location.href = '/auth/login';
    }
    return Promise.reject(err);
  },
);

// ── Auth ──────────────────────────────────────────────
export const authApi = {
  login: (email: string, password: string) =>
    api.post('/auth/login', { email, password }),
  register: (payload: Record<string, unknown>) =>
    api.post('/auth/register', payload),
  me: () => api.get('/auth/me'),
};

// ── Restaurants ───────────────────────────────────────
export const restaurantApi = {
  list: (params?: Record<string, unknown>) => api.get('/restaurants', { params }),
  get: (id: string) => api.get(`/restaurants/${id}`),
  create: (payload: Record<string, unknown>) => api.post('/restaurants', payload),
  update: (id: string, payload: Record<string, unknown>) =>
    api.patch(`/restaurants/${id}`, payload),
  delete: (id: string) => api.delete(`/restaurants/${id}`),
};

// ── Menu ──────────────────────────────────────────────
export const menuApi = {
  /** User-facing — only available items */
  list: (restaurantId: string, category?: string) =>
    api.get(`/menus/${restaurantId}`, { params: category ? { category } : {} }),

  /** Admin — all items including unavailable */
  listAdmin: (restaurantId: string, category?: string) =>
    api.get(`/menus/${restaurantId}`, {
      params: { showAll: 'true', ...(category ? { category } : {}) },
    }),

  addItem: (restaurantId: string, payload: Record<string, unknown>) =>
    api.post(`/menus/${restaurantId}/items`, payload),

  updateItem: (
    restaurantId: string,
    itemId: string,
    payload: Record<string, unknown>,
  ) => api.patch(`/menus/${restaurantId}/items/${itemId}`, payload),

  deleteItem: (restaurantId: string, itemId: string) =>
    api.delete(`/menus/${restaurantId}/items/${itemId}`),
};

// ── Orders ────────────────────────────────────────────
export const orderApi = {
  list: (params?: Record<string, unknown>) => api.get('/orders', { params }),
  get: (id: string) => api.get(`/orders/${id}`),
  create: (payload: Record<string, unknown>) => api.post('/orders', payload),
  updateStatus: (id: string, status: string) =>
    api.patch(`/orders/${id}/status`, { status }),
};

// ── Reservations ──────────────────────────────────────
export const reservationApi = {
  list: (params?: Record<string, unknown>) =>
    api.get('/reservations', { params }),
  create: (payload: Record<string, unknown>) =>
    api.post('/reservations', payload),
  update: (id: string, payload: Record<string, unknown>) =>
    api.patch(`/reservations/${id}`, payload),
  delete: (id: string) => api.delete(`/reservations/${id}`),
};

// ── Analytics ─────────────────────────────────────────
export const analyticsApi = {
  dashboard: () => api.get('/analytics/dashboard'),
  revenue: (period: string) => api.get(`/analytics/revenue?period=${period}`),
};

// ── SSE (Server-Sent Events) ──────────────────────────
/**
 * Subscribe to a real-time stream from the backend.
 *
 * Usage:
 *   const close = sseApi.subscribe('orders', (event) => {
 *     const order = JSON.parse(event.data);
 *     setOrders(prev => upsertOrder(prev, order));
 *   });
 *   // cleanup: close() on unmount
 */
export const sseApi = {
  subscribe(
    channel: 'orders' | 'reservations' | 'menu',
    onMessage: (event: MessageEvent) => void,
    onError?: (err: Event) => void,
  ): () => void {
    if (typeof window === 'undefined') return () => {};

    const token = localStorage.getItem('ember-token');
    // EventSource doesn't support custom headers — pass token as query param
    const url = `${BASE_URL}/events/${channel}?token=${token ?? ''}`;
    const es = new EventSource(url);

    es.addEventListener(channel.replace(/s$/, ''), onMessage);
    es.addEventListener('order', onMessage);
    es.addEventListener('reservation', onMessage);
    es.addEventListener('menu', onMessage);
    es.onmessage = onMessage; // fallback for unnamed events

    if (onError) es.onerror = onError;

    return () => es.close();
  },
};