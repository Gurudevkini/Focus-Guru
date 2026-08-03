import { useState, useEffect, useCallback } from 'react';
import { sessionHistoryService } from '../services/sessionHistoryService';

export const useSessionHistory = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadData = useCallback(() => {
    try {
      setLoading(true);
      const sessions = sessionHistoryService.getSessions();
      setData(sessions);
    } catch (error) {
      console.error('Failed to load session history', error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const addSession = useCallback((session) => {
    const updatedSessions = sessionHistoryService.addSession(session);
    setData([...updatedSessions]);
  }, []);

  const deleteSession = useCallback((id) => {
    const updatedSessions = sessionHistoryService.deleteSession(id);
    setData([...updatedSessions]);
  }, []);

  return { data, loading, addSession, deleteSession, refresh: loadData };
};
