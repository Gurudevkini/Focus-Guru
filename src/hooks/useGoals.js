import { useState, useEffect, useCallback } from 'react';
import { goalService } from '../services/goalService';

export const useGoals = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  const loadData = useCallback(() => {
    try {
      setLoading(true);
      const goals = goalService.getGoals();
      setData(goals);
    } catch (error) {
      console.error('Failed to load goals', error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const updateGoal = useCallback((goalType, updates) => {
    const updatedGoals = goalService.updateGoal(goalType, updates);
    setData({ ...updatedGoals });
  }, []);

  return { data, loading, updateGoal, refresh: loadData };
};
