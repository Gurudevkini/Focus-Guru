import React from 'react';
import ResponsiveGrid from '../components/ResponsiveGrid';
import DashboardCard from '../components/DashboardCard';
import EmptySection from '../components/EmptySection';
import SectionHeader from '../components/SectionHeader';

const InsightsSection = () => (
  <div className="mb-12">
    <SectionHeader title="Insights & Achievements" subtitle="Actionable data based on your habits" />
    <ResponsiveGrid columns="2">
      <DashboardCard title="Productivity Insights">
        <EmptySection description="Collect more data to generate insights" />
      </DashboardCard>
      <DashboardCard title="Achievements">
        <EmptySection description="Complete sessions to unlock badges" />
      </DashboardCard>
    </ResponsiveGrid>
  </div>
);
export default InsightsSection;
