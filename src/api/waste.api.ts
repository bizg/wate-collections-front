import type { WasteRequest } from '../types';
import { api } from './client';

export const wasteApi = {
  list: () => api<WasteRequest[]>('/waste-requests'),
  get: (id: number) => api<WasteRequest>(`/waste-requests/${id}`),
  create: (payload: Omit<WasteRequest, 'id' | 'createdAt' | 'updatedAt'>) =>
    api<WasteRequest>('/waste-requests', { method: 'POST', body: JSON.stringify(payload) }),
  update: (id: number, payload: Partial<WasteRequest>) =>
    api<WasteRequest>(`/waste-requests/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  remove: (id: number) => api<void>(`/waste-requests/${id}`, { method: 'DELETE' }),
};