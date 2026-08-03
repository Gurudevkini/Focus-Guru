export const weeklyFocusData = [
  { name: 'Mon', hours: 2.5 },
  { name: 'Tue', hours: 3.8 },
  { name: 'Wed', hours: 1.5 },
  { name: 'Thu', hours: 4.2 },
  { name: 'Fri', hours: 3.0 },
  { name: 'Sat', hours: 5.5 },
  { name: 'Sun', hours: 4.0 },
];

export const monthlyTrendData = Array.from({ length: 30 }, (_, i) => ({
  day: i + 1,
  duration: Math.round((Math.random() * 3 + 1) * 10) / 10,
}));

export const distributionData = [
  { name: 'Study', value: 45, color: '#6366f1' },
  { name: 'Work', value: 30, color: '#ec4899' },
  { name: 'Reading', value: 15, color: '#10b981' },
  { name: 'Break', value: 10, color: '#f59e0b' },
];

export const productivityTrendData = [
  { week: 'Week 1', score: 65 },
  { week: 'Week 2', score: 72 },
  { week: 'Week 3', score: 68 },
  { week: 'Week 4', score: 84 },
  { week: 'Week 5', score: 89 },
];
