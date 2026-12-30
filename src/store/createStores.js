import { createStore } from 'zustand/vanilla';

export function createStores() {
  const storage = typeof window === 'undefined' ? null : window.localStorage;
  const auth = createStore((set) => ({
    token: storage?.getItem('token') ?? null,
    username: storage?.getItem('chat-username') ?? null,
    setAuth: ({ token, username }) => {
      storage?.setItem('token', token);
      storage?.setItem('chat-username', username);
      set({ token, username });
    },
    logout: () => {
      storage?.removeItem('token');
      storage?.removeItem('chat-username');
      storage?.removeItem('chat-auth');
      set({ token: null, username: null });
    },
  }));
  const chat = createStore((set) => ({
    channelId: null,
    modal: null,
    notice: null,
    setChannel: (channelId) => set({ channelId }),
    setModal: (modal) => set({ modal }),
    setNotice: (notice) => set({ notice }),
    reset: () => set({ channelId: null, modal: null, notice: null }),
  }));
  return { auth, chat };
}
