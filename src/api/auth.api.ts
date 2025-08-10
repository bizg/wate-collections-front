import type { AuthResponse } from '../types';
import { api } from './client';

export const authApi = {
  register: (fullName: string, email: string, password: string) =>
    api<AuthResponse>('/auth/register', { method: 'POST', body: JSON.stringify({ fullName, email, password }) }),

  login: (email: string, password: string) =>
    api<AuthResponse>('/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) }),

  forgotPassword: (email: string) =>
    api<{ message: string }>('/auth/forgot-password', { method: 'POST', body: JSON.stringify({ email }) }),

  resetPassword: (token: string, newPassword: string) =>
    api<{ message: string }>('/auth/reset-password', { method: 'POST', body: JSON.stringify({ token, newPassword }) }),
};