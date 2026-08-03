import { useState, useEffect, useCallback } from 'react';
import { chartService } from '../services/chartService';

export const useCharts = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  const loadData = useCallback(() => {
    try {
      setLoading(true);
      const chartData = chartService.getChartsData();
      setData(chartData);
    } catch (error) {
      console.error('Failed to load chart data', error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const updateChart = useCallback((chartType, newData) => {
    const updated = chartService.updateChartData(chartType, newData);
    setData({ ...updated });
  }, []);

  return { data, loading, updateChart, refresh: loadData };
};
