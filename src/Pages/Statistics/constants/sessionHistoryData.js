const categories = ["Study", "Work", "Reading", "Coding", "Learning", "Meeting"];
const statuses = ["Completed", "Interrupted", "Cancelled"];
const devices = ["MacBook Pro", "iPhone 14", "Windows PC", "iPad Air"];

const generateData = (count) => {
  const data = [];
  const today = new Date();
  
  for (let i = 0; i < count; i++) {
    // Generate dates over the past 30 days
    const date = new Date(today);
    date.setDate(date.getDate() - Math.floor(Math.random() * 30));
    
    // Start time
    const startHour = Math.floor(Math.random() * 14) + 6; // 6 AM to 8 PM
    const startMin = Math.floor(Math.random() * 60);
    
    // Duration in minutes (15 to 180)
    const durationMins = Math.floor(Math.random() * 165) + 15;
    
    const startTimeStr = `${startHour.toString().padStart(2, '0')}:${startMin.toString().padStart(2, '0')}`;
    
    // Calculate end time
    const endHour = startHour + Math.floor((startMin + durationMins) / 60);
    const endMin = (startMin + durationMins) % 60;
    const endTimeStr = `${endHour.toString().padStart(2, '0')}:${endMin.toString().padStart(2, '0')}`;
    
    const status = statuses[Math.floor(Math.random() * statuses.length)];
    let completion = 100;
    let score = Math.floor(Math.random() * 15) + 85; // 85-100
    
    if (status === "Interrupted") {
      completion = Math.floor(Math.random() * 50) + 40; // 40-90%
      score -= Math.floor(Math.random() * 20) + 10;
    } else if (status === "Cancelled") {
      completion = Math.floor(Math.random() * 30); // 0-30%
      score -= Math.floor(Math.random() * 40) + 30;
    }
    
    data.push({
      id: `session-${i + 1000}`,
      date: date.toISOString().split('T')[0],
      startTime: startTimeStr,
      endTime: endTimeStr,
      duration: `${Math.floor(durationMins / 60) > 0 ? Math.floor(durationMins / 60) + 'h ' : ''}${durationMins % 60}m`,
      durationMinutes: durationMins, // raw number for sorting
      category: categories[Math.floor(Math.random() * categories.length)],
      status: status,
      completionPercentage: completion,
      focusScore: Math.max(0, score),
      device: devices[Math.floor(Math.random() * devices.length)]
    });
  }
  
  // Sort by newest first by default
  return data.sort((a, b) => new Date(b.date) - new Date(a.date));
};

export const sessionHistoryData = generateData(45); // Generate 45 dummy sessions
