import { storageService } from './storageService';
import { STORAGE_KEYS } from './storageKeys';
import { dashboardStatistics as defaultStats } from '../Pages/Statistics/constants/statistics';

// Remove React components (icons) from default stats for storage
const sanitizeForStorage = (stats) => {
  // eslint-disable-next-line no-unused-vars
  return stats.map(({ icon, ...rest }) => rest);
};

export const statisticsService = {
  getStatistics: () => {
    const data = storageService.get(STORAGE_KEYS.statistics);
    if (!data) {
      // Seed default data
      const seeded = sanitizeForStorage(defaultStats);
      storageService.set(STORAGE_KEYS.statistics, seeded);
      return seeded;
    }
    return data;
  },

  updateStatistic: (id, updates) => {
    const stats = statisticsService.getStatistics();
    const index = stats.findIndex(s => s.id === id);
    if (index !== -1) {
      stats[index] = { ...stats[index], ...updates };
      storageService.set(STORAGE_KEYS.statistics, stats);
      return stats;
    }
    return stats;
  }
};
