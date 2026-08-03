import { storageService } from './storageService';
import { STORAGE_KEYS } from './storageKeys';
import { 
  weeklyFocusData, 
  monthlyTrendData, 
  distributionData, 
  productivityTrendData 
} from '../Pages/Statistics/constants/chartData';

export const chartService = {
  getChartsData: () => {
    const data = storageService.get(STORAGE_KEYS.charts);
    if (!data) {
      const defaultData = {
        weeklyFocus: weeklyFocusData,
        monthlyTrend: monthlyTrendData,
        distribution: distributionData,
        productivityTrend: productivityTrendData
      };
      storageService.set(STORAGE_KEYS.charts, defaultData);
      return defaultData;
    }
    return data;
  },

  updateChartData: (chartType, newData) => {
    const allData = chartService.getChartsData();
    allData[chartType] = newData;
    storageService.set(STORAGE_KEYS.charts, allData);
    return allData;
  }
};
