import { createContext, useContext } from 'react';
import { useStore } from 'zustand';

const StoreContext = createContext(null);

export function StoreProvider({ stores, children }) {
  return <StoreContext.Provider value={stores}>{children}</StoreContext.Provider>;
}

export function useStores() {
  const stores = useContext(StoreContext);
  if (!stores) throw new Error('StoreProvider is required');
  return stores;
}

const identity = (state) => state;
export function useAuthStore(selector = identity) {
  return useStore(useStores().auth, selector);
}

export function useChatStore(selector = identity) {
  return useStore(useStores().chat, selector);
}
