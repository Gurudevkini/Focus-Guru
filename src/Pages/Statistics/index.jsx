import React from 'react';
import StatisticsLayout from './layout/StatisticsLayout';
import DashboardContainer from './components/DashboardContainer';
import PageHeader from './sections/PageHeader';
import FilterSection from './sections/FilterSection';
import StatsGrid from './sections/StatsGrid';
import ChartsGrid from './sections/ChartsGrid';
import GoalProgressSection from './sections/GoalProgressSection';
import HeatmapSection from './sections/HeatmapSection';
import SessionHistory from './sections/SessionHistory';
import InsightsSection from './sections/InsightsSection';

const StatisticsDashboard = () => {
  return (
    <StatisticsLayout
      content={
        <DashboardContainer>
          <PageHeader />
          <FilterSection />
          <StatsGrid />
          <ChartsGrid />
          <GoalProgressSection />
          <HeatmapSection />
          <div className="flex flex-col">
            <SessionHistory />
            <InsightsSection />
          </div>
        </DashboardContainer>
      }
    />
  );
};

export default StatisticsDashboard;
