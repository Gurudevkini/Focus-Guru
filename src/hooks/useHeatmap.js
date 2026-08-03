import { useState, useEffect, useCallback } from 'react';
import { heatmapService } from '../services/heatmapService';

export const useHeatmap = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadData = useCallback(() => {
    try {
      setLoading(true);
      const heatmapData = heatmapService.getHeatmapData();
      setData(heatmapData);
    } catch (error) {
      console.error('Failed to load heatmap', error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const addHeatmapEntry = useCallback((entry) => {
    const updatedData = heatmapService.addHeatmapEntry(entry);
    setData([...updatedData]);
  }, []);

  return { data, loading, addHeatmapEntry, refresh: loadData };
};
