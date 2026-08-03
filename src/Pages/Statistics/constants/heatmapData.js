// Generate dummy heatmap data for 365 days
const generateHeatmapData = () => {
  const data = [];
  const today = new Date();
  
  // Go back 364 days to have 365 days total (including today)
  for (let i = 364; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    
    // Generate a random contribution level (0-4)
    // Bias towards 0 for a realistic look
    const rand = Math.random();
    let level = 0;
    if (rand > 0.9) level = 4;
    else if (rand > 0.7) level = 3;
    else if (rand > 0.5) level = 2;
    else if (rand > 0.3) level = 1;
    
    data.push({
      date: date.toISOString().split('T')[0],
      count: level > 0 ? Math.floor(Math.random() * 10) + level * 2 : 0,
      level: level
    });
  }
  return data;
};

export const heatmapData = generateHeatmapData();

export const heatmapColors = {
  0: 'bg-white/5 border border-white/5',
  1: 'bg-[#10b981]/20 border border-[#10b981]/30',
  2: 'bg-[#10b981]/40 border border-[#10b981]/50',
  3: 'bg-[#10b981]/60 border border-[#10b981]/70',
  4: 'bg-[#10b981] border border-[#10b981]'
};
