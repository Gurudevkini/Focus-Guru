import { storageService } from './storageService';
import { STORAGE_KEYS } from './storageKeys';
import { sessionHistoryData as defaultSessions } from '../Pages/Statistics/constants/sessionHistoryData';

export const sessionHistoryService = {
  getSessions: () => {
    const data = storageService.get(STORAGE_KEYS.sessions);
    if (!data) {
      storageService.set(STORAGE_KEYS.sessions, defaultSessions);
      return defaultSessions;
    }
    return data;
  },

  addSession: (session) => {
    const sessions = sessionHistoryService.getSessions();
    const newSessions = [session, ...sessions]; // Add to front
    storageService.set(STORAGE_KEYS.sessions, newSessions);
    return newSessions;
  },

  deleteSession: (id) => {
    const sessions = sessionHistoryService.getSessions();
    const newSessions = sessions.filter(s => s.id !== id);
    storageService.set(STORAGE_KEYS.sessions, newSessions);
    return newSessions;
  }
};
