import React from 'react';
import DashboardCard from '../components/DashboardCard';

const ChartContainer = ({ title, subtitle, children, loading, actions, className = "" }) => {
  return (
    <DashboardCard
      title={title}
      subtitle={subtitle}
      loading={loading}
      actions={actions}
      className={`min-h-[300px] flex flex-col ${className}`}
    >
      <div className="flex-1 w-full h-full mt-4 relative min-h-[250px]">
        {children}
      </div>
    </DashboardCard>
  );
};

export default React.memo(ChartContainer);
