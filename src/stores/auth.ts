import { defineStore } from 'pinia';
import { login as loginApi } from '@/services/api';
import type { UserProfile } from '@/types';

const STORAGE_KEY = 'express-admin-user';

function loadUser(): UserProfile | null {
  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as UserProfile;
  } catch {
    window.localStorage.removeItem(STORAGE_KEY);
    return null;
  }
}

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: loadUser()
  }),
  getters: {
    isLoggedIn: (state) => Boolean(state.user?.token)
  },
  actions: {
    async login(username: string, password: string) {
      const user = await loginApi(username, password);
      this.user = user;
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
    },
    logout() {
      this.user = null;
      window.localStorage.removeItem(STORAGE_KEY);
    }
  }
});
