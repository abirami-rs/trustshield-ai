import { create } from 'zustand';
import type { User, Alert } from '../types';

interface AppState {
  user: User | null;
  setUser: (user: User | null) => void;
  sidebarCollapsed: boolean;
  toggleSidebar: () => void;
  setSidebarCollapsed: (collapsed: boolean) => void;
  activeAlerts: number;
  setActiveAlerts: (count: number) => void;
  notifications: Alert[];
  addNotification: (alert: Alert) => void;
  clearNotifications: () => void;
  isAuthenticated: boolean;
  setAuthenticated: (val: boolean) => void;
}

export const useStore = create<AppState>((set) => ({
  user: {
    id: 'demo-user-1',
    email: 'arjun.sharma@trustshield.ai',
    name: 'Arjun Sharma',
    role: 'Security Analyst',
    phone: '+91 98765 43210',
    created_at: '2025-01-15T10:00:00Z',
  },
  setUser: (user) => set({ user }),
  sidebarCollapsed: false,
  toggleSidebar: () => set((s) => ({ sidebarCollapsed: !s.sidebarCollapsed })),
  setSidebarCollapsed: (collapsed) => set({ sidebarCollapsed: collapsed }),
  activeAlerts: 23,
  setActiveAlerts: (count) => set({ activeAlerts: count }),
  notifications: [],
  addNotification: (alert) =>
    set((s) => ({ notifications: [alert, ...s.notifications].slice(0, 50) })),
  clearNotifications: () => set({ notifications: [] }),
  isAuthenticated: true,
  setAuthenticated: (val) => set({ isAuthenticated: val }),
}));
