import { storageService } from './storageService';
import { STORAGE_KEYS } from './storageKeys';
import { goalData as defaultGoals } from '../Pages/Statistics/constants/goalData';

export const goalService = {
  getGoals: () => {
    const data = storageService.get(STORAGE_KEYS.goals);
    if (!data) {
      storageService.set(STORAGE_KEYS.goals, defaultGoals);
      return defaultGoals;
    }
    return data;
  },

  updateGoal: (goalType, updates) => {
    const goals = goalService.getGoals();
    if (goals[goalType]) {
      goals[goalType] = { ...goals[goalType], ...updates };
      storageService.set(STORAGE_KEYS.goals, goals);
    }
    return goals;
  }
};
