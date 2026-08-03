import React from 'react';
import ResponsiveGrid from '../components/ResponsiveGrid';
import StatisticsCard from '../components/StatisticsCard';
import { Timer, Calendar, Flame, CheckCircle, Award, Zap } from 'lucide-react';
import { useStatistics } from '../../../hooks/useStatistics';
import LoadingSkeleton from '../components/LoadingSkeleton';

const iconMap = {
  today: Timer,
  weekly: Calendar,
  streak: Flame,
  total: CheckCircle,
  longest: Award,
  score: Zap
};

const StatsGrid = () => {
  const { data, loading } = useStatistics();

  if (loading) {
    return (
      <div className="mb-12">
        <ResponsiveGrid columns="3">
          {Array.from({ length: 6 }).map((_, i) => (
            <LoadingSkeleton key={`skel-${i}`} height="120px" />
          ))}
        </ResponsiveGrid>
      </div>
    );
  }

  return (
    <div className="mb-12">
      <ResponsiveGrid columns="3">
        {data.map(stat => (
          <StatisticsCard 
            key={stat.id} 
            title={stat.title} 
            subtitle={stat.subtitle} 
            value={stat.value}
            change={stat.change}
            trend={stat.trend}
            icon={iconMap[stat.id] || Zap}
          />
        ))}
      </ResponsiveGrid>
    </div>
  );
};

export default StatsGrid;
