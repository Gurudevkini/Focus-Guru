import React from 'react';
import { heatmapColors } from '../constants/heatmapData';

const HeatmapCell = ({ data }) => {
  if (!data) {
    return <div className="w-3 h-3 sm:w-4 sm:h-4 rounded-sm bg-transparent" />;
  }

  const { date, count, level } = data;
  const colorClass = heatmapColors[level] || heatmapColors[0];

  return (
    <div className="relative group">
      <div 
        className={`w-3 h-3 sm:w-4 sm:h-4 rounded-sm transition-all duration-300 ${colorClass} hover:ring-2 hover:ring-white/50 cursor-pointer`}
      />
      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-[#1e1e24] border border-white/10 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50 shadow-xl">
        <span className="font-medium text-[#10b981]">{count} sessions</span> on {date}
      </div>
    </div>
  );
};

export default React.memo(HeatmapCell);
