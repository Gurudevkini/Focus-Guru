import React, { useMemo } from 'react';
import HeatmapCell from './HeatmapCell';


const Heatmap = ({ data = [] }) => {
  // Organize data by weeks (columns) and days of week (rows)
  const grid = useMemo(() => {
    if (!data || data.length === 0) return [];
    
    const weeks = [];
    let currentWeek = [];
    
    // Fill leading empty days if first date isn't Sunday
    const firstDate = new Date(data[0].date);
    const startDay = firstDate.getDay(); // 0 = Sunday
    
    for (let i = 0; i < startDay; i++) {
      currentWeek.push(null);
    }
    
    data.forEach((day) => {
      currentWeek.push(day);
      if (currentWeek.length === 7) {
        weeks.push(currentWeek);
        currentWeek = [];
      }
    });
    
    if (currentWeek.length > 0) {
      // Pad end of last week
      while (currentWeek.length < 7) {
        currentWeek.push(null);
      }
      weeks.push(currentWeek);
    }
    
    return weeks;
  }, [data]);

  const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  return (
    <div className="w-full overflow-x-auto pb-4 custom-scrollbar">
      <div className="min-w-[800px] flex gap-2">
        <div className="flex flex-col gap-1 sm:gap-2 justify-between pt-[1.5rem] pr-2">
          {daysOfWeek.map((day, i) => (
            <span key={day} className="text-[10px] sm:text-xs text-white/40 h-3 sm:h-4 flex items-center">
              {i % 2 === 1 ? day : ''}
            </span>
          ))}
        </div>
        <div className="flex flex-col gap-1">
          <div className="flex justify-between text-[10px] sm:text-xs text-white/40 mb-1">
            <span>Jan</span>
            <span>Feb</span>
            <span>Mar</span>
            <span>Apr</span>
            <span>May</span>
            <span>Jun</span>
            <span>Jul</span>
            <span>Aug</span>
            <span>Sep</span>
            <span>Oct</span>
            <span>Nov</span>
            <span>Dec</span>
          </div>
          <div className="flex gap-1 sm:gap-2">
            {grid.map((week, wIndex) => (
              <div key={wIndex} className="flex flex-col gap-1 sm:gap-2">
                {week.map((day, dIndex) => (
                  <HeatmapCell key={`${wIndex}-${dIndex}`} data={day} />
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="flex justify-end items-center gap-2 mt-6 text-xs text-white/40 min-w-[800px]">
        <span>Less</span>
        <HeatmapCell data={{ date: '', count: 0, level: 0 }} />
        <HeatmapCell data={{ date: '', count: 0, level: 1 }} />
        <HeatmapCell data={{ date: '', count: 0, level: 2 }} />
        <HeatmapCell data={{ date: '', count: 0, level: 3 }} />
        <HeatmapCell data={{ date: '', count: 0, level: 4 }} />
        <span>More</span>
      </div>
    </div>
  );
};

export default React.memo(Heatmap);
