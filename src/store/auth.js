import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useAuthStore = create(persist((set) => ({
  token: localStorage.getItem('token'),
  username: null,
  setAuth: ({ token, username }) => {
    localStorage.setItem('token', token);
    set({ token, username });
  },
  logout: () => {
    localStorage.removeItem('token');
    set({ token: null, username: null });
  },
}), {
  name: 'chat-auth',
  partialize: ({ token, username }) => ({ token, username }),
}));
