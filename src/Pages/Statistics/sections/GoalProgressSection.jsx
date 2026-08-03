import React from 'react';
import ResponsiveGrid from '../components/ResponsiveGrid';
import GoalProgressCard from '../components/GoalProgressCard';
import SectionHeader from '../components/SectionHeader';
import { useGoals } from '../../../hooks/useGoals';
import LoadingSkeleton from '../components/LoadingSkeleton';

const GoalProgressSection = () => {
  const { data, loading } = useGoals();

  if (loading || !data) {
    return (
      <div className="mb-12">
        <SectionHeader title="Your Goals" subtitle="Track your progress and stay on target" />
        <div className="flex flex-col gap-6">
          <LoadingSkeleton height="200px" />
          <ResponsiveGrid columns="2">
            <LoadingSkeleton height="150px" />
            <LoadingSkeleton height="150px" />
          </ResponsiveGrid>
        </div>
      </div>
    );
  }

  return (
    <div className="mb-12">
      <SectionHeader title="Your Goals" subtitle="Track your progress and stay on target" />
      
      <div className="flex flex-col gap-6">
        {/* Main Goal (Daily) */}
        {data.daily && <GoalProgressCard data={data.daily} isMain={true} colorClass="text-[#10b981]" colorHex="#10b981" bgClass="bg-[#10b981]" />}
        
        {/* Secondary Goals */}
        <ResponsiveGrid columns="2">
          {data.weekly && <GoalProgressCard data={data.weekly} colorClass="text-blue-500" bgClass="bg-blue-500" />}
          {data.monthly && <GoalProgressCard data={data.monthly} colorClass="text-purple-500" bgClass="bg-purple-500" />}
        </ResponsiveGrid>
      </div>
    </div>
  );
};

export default GoalProgressSection;
