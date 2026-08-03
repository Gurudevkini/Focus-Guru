import { useState, useEffect, useCallback } from 'react';
import { statisticsService } from '../services/statisticsService';

export const useStatistics = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadData = useCallback(() => {
    try {
      setLoading(true);
      const stats = statisticsService.getStatistics();
      setData(stats);
    } catch (error) {
      console.error('Failed to load statistics', error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const updateStatistic = useCallback((id, updates) => {
    const newStats = statisticsService.updateStatistic(id, updates);
    setData([...newStats]);
  }, []);

  return { data, loading, updateStatistic, refresh: loadData };
};
