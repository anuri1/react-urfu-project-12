import { create } from 'zustand';

export const useChatStore = create((set) => ({
  channelId: null,
  modal: null,
  setChannel: (channelId) => set({ channelId }),
  setModal: (modal) => set({ modal }),
}));
