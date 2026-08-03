import React from 'react';
import DashboardCard from '../components/DashboardCard';
import Heatmap from '../components/Heatmap';
import SectionHeader from '../components/SectionHeader';
import { useHeatmap } from '../../../hooks/useHeatmap';

const HeatmapSection = () => {
  const { data, loading } = useHeatmap();

  return (
    <div className="mb-12">
      <SectionHeader title="Consistency Heatmap" subtitle="Your daily contribution graph" />
      <DashboardCard className="w-full" loading={loading}>
        <Heatmap data={data} />
      </DashboardCard>
    </div>
  );
};

export default HeatmapSection;
