import React from 'react';
import ResponsiveGrid from '../components/ResponsiveGrid';
import SectionHeader from '../components/SectionHeader';
import { useCharts } from '../../../hooks/useCharts';

import WeeklyFocusChart from '../charts/WeeklyFocusChart';
import MonthlyTrendChart from '../charts/MonthlyTrendChart';
import FocusDistributionChart from '../charts/FocusDistributionChart';
import ProductivityTrendChart from '../charts/ProductivityTrendChart';

const ChartsGrid = () => {
  const { data, loading } = useCharts();

  return (
    <div className="mb-12">
      <SectionHeader title="Performance Overview" subtitle="Visualize your focus trends over time" />
      <ResponsiveGrid columns="2">
        <WeeklyFocusChart data={data?.weeklyFocus} loading={loading} />
        <MonthlyTrendChart data={data?.monthlyTrend} loading={loading} />
        <FocusDistributionChart data={data?.distribution} loading={loading} />
        <ProductivityTrendChart data={data?.productivityTrend} loading={loading} />
      </ResponsiveGrid>
    </div>
  );
};

export default React.memo(ChartsGrid);
