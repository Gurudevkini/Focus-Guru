import { storageService } from './storageService';
import { STORAGE_KEYS } from './storageKeys';
import { heatmapData as defaultHeatmap } from '../Pages/Statistics/constants/heatmapData';

export const heatmapService = {
  getHeatmapData: () => {
    const data = storageService.get(STORAGE_KEYS.heatmap);
    if (!data) {
      storageService.set(STORAGE_KEYS.heatmap, defaultHeatmap);
      return defaultHeatmap;
    }
    return data;
  },

  addHeatmapEntry: (entry) => {
    const data = heatmapService.getHeatmapData();
    const existingIndex = data.findIndex(d => d.date === entry.date);
    
    if (existingIndex >= 0) {
      data[existingIndex] = entry;
    } else {
      data.push(entry);
    }
    
    storageService.set(STORAGE_KEYS.heatmap, data);
    return data;
  }
};
