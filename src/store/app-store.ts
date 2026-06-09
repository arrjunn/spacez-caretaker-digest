import { create } from 'zustand';
import { ScreenId } from '@/types';

interface AppState {
  activeCaretaker: string;
  activeScreen: ScreenId;
  reviewDetailId: string | null;
  showNotifications: boolean;
  setActiveCaretaker: (id: string) => void;
  setActiveScreen: (screen: ScreenId) => void;
  openReviewDetail: (id: string) => void;
  closeReviewDetail: () => void;
  toggleNotifications: () => void;
  closeNotifications: () => void;
}

export const useAppStore = create<AppState>((set) => ({
  activeCaretaker: 'CT03', // Lokesh Gowda by default
  activeScreen: 'home',
  reviewDetailId: null,
  showNotifications: false,
  setActiveCaretaker: (id) => set({ activeCaretaker: id, activeScreen: 'home' }),
  setActiveScreen: (screen) => set({ activeScreen: screen }),
  openReviewDetail: (id) => set({ reviewDetailId: id }),
  closeReviewDetail: () => set({ reviewDetailId: null }),
  toggleNotifications: () => set((s) => ({ showNotifications: !s.showNotifications })),
  closeNotifications: () => set({ showNotifications: false }),
}));
