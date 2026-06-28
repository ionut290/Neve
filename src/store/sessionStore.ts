import {useSyncExternalStore} from 'react';
import {AppUser} from '../types/domain';

type SessionState = {
  user: AppUser | null;
  loading: boolean;
};

let state: SessionState = {user: null, loading: true};
const listeners = new Set<() => void>();

export const sessionStore = {
  getSnapshot: () => state,
  subscribe: (listener: () => void) => {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },
  setSession: (next: Partial<SessionState>) => {
    state = {...state, ...next};
    listeners.forEach(listener => listener());
  },
};

export function useSession() {
  return useSyncExternalStore(sessionStore.subscribe, sessionStore.getSnapshot);
}
