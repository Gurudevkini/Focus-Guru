import React from 'react';
import DashboardCard from './DashboardCard';
import ProgressRing from './ProgressRing';
import ProgressBar from './ProgressBar';

const GoalProgressCard = ({ data, isMain = false, colorClass = "text-[#10b981]", colorHex = "#10b981", bgClass = "bg-[#10b981]" }) => {
  const { title, current, target, unit } = data;
  const percentage = Math.min((current / target) * 100, 100);
  const remaining = Math.max(target - current, 0);

  if (isMain) {
    return (
      <DashboardCard className="w-full flex flex-col justify-center relative overflow-hidden group">
        <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl pointer-events-none" />
        <h3 className="text-lg font-medium text-white/90 mb-6">{title}</h3>
        <div className="flex flex-col sm:flex-row items-center gap-8 justify-center">
          <ProgressRing percentage={percentage} size={140} color={colorHex} strokeWidth={10} />
          <div className="flex flex-col items-center sm:items-start text-center sm:text-left">
            <p className="text-sm text-white/50 mb-1">Current Progress</p>
            <div className="flex items-baseline gap-2 mb-2">
              <span className="text-4xl font-semibold text-white tracking-tight">{current}</span>
              <span className="text-lg text-white/40">/ {target} {unit}</span>
            </div>
            <p className={`text-sm font-medium ${colorClass}`}>
              {remaining > 0 ? `${remaining} ${unit} remaining` : "Goal Achieved!"}
            </p>
          </div>
        </div>
      </DashboardCard>
    );
  }

  return (
    <DashboardCard className="w-full relative overflow-hidden group">
      <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl pointer-events-none" />
      <div className="flex justify-between items-end mb-4">
        <div>
          <h3 className="text-base font-medium text-white/80 mb-1">{title}</h3>
          <div className="flex items-baseline gap-1">
            <span className="text-2xl font-semibold text-white tracking-tight">{current}</span>
            <span className="text-sm text-white/40">/ {target}</span>
          </div>
        </div>
        <div className="text-right">
          <span className="text-lg font-bold text-white">{Math.round(percentage)}%</span>
        </div>
      </div>
      <ProgressBar percentage={percentage} color={bgClass} className="mb-2" />
      <p className="text-xs text-white/40 text-right">
        {remaining > 0 ? `${remaining} ${unit} remaining` : "Completed"}
      </p>
    </DashboardCard>
  );
};

export default React.memo(GoalProgressCard);
