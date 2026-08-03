const fs = require('fs');
const path = require('path');

const baseDir = path.join(__dirname, 'src', 'Pages', 'Statistics');
const dirs = [
  'layout', 'components', 'placeholders', 'sections', 'constants', 'hooks', 'animations', 'utils'
];

dirs.forEach(d => fs.mkdirSync(path.join(baseDir, d), { recursive: true }));

// Constants
fs.writeFileSync(path.join(baseDir, 'constants', 'filters.js'), `export const FILTERS = ["Today", "Week", "Month", "Year", "Custom"];\n`);
fs.writeFileSync(path.join(baseDir, 'constants', 'cards.js'), `export const STAT_CARDS = [
  { id: 'today', title: "Today's Focus", subtitle: "Hours focused today" },
  { id: 'streak', title: "Current Streak", subtitle: "Consecutive days" },
  { id: 'weekly', title: "Weekly Focus", subtitle: "Hours this week" },
  { id: 'total', title: "Total Sessions", subtitle: "Completed sessions" },
  { id: 'longest', title: "Longest Session", subtitle: "Personal best" },
  { id: 'score', title: "Productivity Score", subtitle: "Out of 100" }
];\n`);
fs.writeFileSync(path.join(baseDir, 'constants', 'placeholders.js'), `export const PLACEHOLDER_DATA = {};\n`);

// Animations
fs.writeFileSync(path.join(baseDir, 'animations', 'fade.js'), `export const fadeAnimation = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
  transition: { duration: 0.3 }
};\n`);
fs.writeFileSync(path.join(baseDir, 'animations', 'card.js'), `export const cardHover = {
  whileHover: { scale: 1.02, transition: { duration: 0.2 } },
  whileTap: { scale: 0.98 }
};\n`);

// Hooks
fs.writeFileSync(path.join(baseDir, 'hooks', 'useStatistics.js'), `export const useStatistics = () => { return { data: null, loading: false }; };\n`);
fs.writeFileSync(path.join(baseDir, 'hooks', 'useFilters.js'), `import { useState } from 'react';\nimport { FILTERS } from '../constants/filters';\nexport const useFilters = () => { const [filter, setFilter] = useState(FILTERS[0]); return { filter, setFilter }; };\n`);

// Utils
fs.writeFileSync(path.join(baseDir, 'utils', 'formatters.js'), `export const formatTime = (minutes) => \`\${minutes}m\`;\n`);

// Components
fs.writeFileSync(path.join(baseDir, 'components', 'DashboardContainer.jsx'), `import React from 'react';
const DashboardContainer = ({ children }) => (
  <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 flex flex-col gap-8">
    {children}
  </div>
);
export default DashboardContainer;
`);

fs.writeFileSync(path.join(baseDir, 'components', 'DashboardCard.jsx'), `import React from 'react';
import { motion } from 'framer-motion';
import { cardHover } from '../animations/card';

const DashboardCard = ({ title, subtitle, children, actions, loading, className = "" }) => (
  <motion.div 
    {...cardHover}
    className={\`bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 flex flex-col h-full overflow-hidden \${className}\`}
  >
    {(title || actions) && (
      <div className="flex justify-between items-start mb-4">
        <div>
          {title && <h3 className="text-lg font-medium text-white/90">{title}</h3>}
          {subtitle && <p className="text-sm text-white/50">{subtitle}</p>}
        </div>
        {actions && <div>{actions}</div>}
      </div>
    )}
    <div className="flex-1 w-full relative">
      {loading ? <div className="absolute inset-0 bg-white/5 animate-pulse rounded-xl" /> : children}
    </div>
  </motion.div>
);
export default DashboardCard;
`);

fs.writeFileSync(path.join(baseDir, 'components', 'StatisticsCard.jsx'), `import React from 'react';
import DashboardCard from './DashboardCard';

const StatisticsCard = ({ title, value, subtitle, icon }) => (
  <DashboardCard>
    <div className="flex items-center gap-4">
      <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center text-white/80">
        {icon || <div className="w-6 h-6 bg-white/20 rounded-full" />}
      </div>
      <div>
        <p className="text-sm font-medium text-white/50 mb-1">{title}</p>
        <h4 className="text-2xl sm:text-3xl font-semibold text-white tracking-tight">{value || "0"}</h4>
        {subtitle && <p className="text-xs text-white/40 mt-1">{subtitle}</p>}
      </div>
    </div>
  </DashboardCard>
);
export default StatisticsCard;
`);

fs.writeFileSync(path.join(baseDir, 'components', 'SectionHeader.jsx'), `import React from 'react';
const SectionHeader = ({ title, subtitle }) => (
  <div className="mb-6">
    <h2 className="text-xl sm:text-2xl font-semibold text-white/90 tracking-tight">{title}</h2>
    {subtitle && <p className="text-sm text-white/50 mt-1">{subtitle}</p>}
  </div>
);
export default SectionHeader;
`);

fs.writeFileSync(path.join(baseDir, 'components', 'ResponsiveGrid.jsx'), `import React from 'react';
const ResponsiveGrid = ({ children, columns = "3", className = "" }) => {
  const gridClass = columns === "3" ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3" : "grid-cols-1 lg:grid-cols-2";
  return <div className={\`grid \${gridClass} gap-6 \${className}\`}>{children}</div>;
};
export default ResponsiveGrid;
`);

fs.writeFileSync(path.join(baseDir, 'components', 'LoadingSkeleton.jsx'), `import React from 'react';
import { Skeleton, ConfigProvider, theme } from 'antd';
const LoadingSkeleton = ({ active = true, paragraph = { rows: 4 } }) => (
  <ConfigProvider theme={{ algorithm: theme.darkAlgorithm }}>
    <div className="w-full h-full min-h-[150px]">
      <Skeleton active={active} paragraph={paragraph} />
    </div>
  </ConfigProvider>
);
export default LoadingSkeleton;
`);

fs.writeFileSync(path.join(baseDir, 'components', 'EmptySection.jsx'), `import React from 'react';
import { Empty, ConfigProvider, theme } from 'antd';
const EmptySection = ({ description = "No Data Available" }) => (
  <ConfigProvider theme={{ algorithm: theme.darkAlgorithm }}>
    <div className="w-full h-full min-h-[200px] flex items-center justify-center">
      <Empty description={<span className="text-white/50">{description}</span>} image={Empty.PRESENTED_IMAGE_SIMPLE} />
    </div>
  </ConfigProvider>
);
export default EmptySection;
`);

// Placeholders
fs.writeFileSync(path.join(baseDir, 'placeholders', 'ChartPlaceholder.jsx'), `import React from 'react';
import LoadingSkeleton from '../components/LoadingSkeleton';
const ChartPlaceholder = () => <div className="p-4"><LoadingSkeleton paragraph={{rows: 6}} /></div>;
export default ChartPlaceholder;
`);

fs.writeFileSync(path.join(baseDir, 'placeholders', 'HeatmapPlaceholder.jsx'), `import React from 'react';
import LoadingSkeleton from '../components/LoadingSkeleton';
const HeatmapPlaceholder = () => <div className="p-4"><LoadingSkeleton paragraph={{rows: 3}} /></div>;
export default HeatmapPlaceholder;
`);

fs.writeFileSync(path.join(baseDir, 'placeholders', 'TablePlaceholder.jsx'), `import React from 'react';
import LoadingSkeleton from '../components/LoadingSkeleton';
const TablePlaceholder = () => <div className="p-4"><LoadingSkeleton paragraph={{rows: 5}} /></div>;
export default TablePlaceholder;
`);

// Sections
fs.writeFileSync(path.join(baseDir, 'sections', 'PageHeader.jsx'), `import React from 'react';
import { Button } from 'antd';
import { DownloadOutlined, CalendarOutlined } from '@ant-design/icons';

const PageHeader = () => (
  <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-white/10">
    <div>
      <h1 className="text-3xl sm:text-4xl font-bold text-white tracking-tight font-jost">Statistics Dashboard</h1>
      <p className="text-white/50 mt-2 font-light">Track your deep work progress and insights.</p>
    </div>
    <div className="flex flex-wrap items-center gap-4">
      <span className="text-xs text-white/40 hidden sm:inline-block">Last Updated: Just now</span>
      <Button icon={<CalendarOutlined />} ghost disabled className="opacity-50">Filter Date</Button>
      <Button icon={<DownloadOutlined />} type="primary" disabled className="bg-white/10 border-white/20 text-white/50 hover:!bg-white/20">Export Data</Button>
    </div>
  </div>
);
export default PageHeader;
`);

fs.writeFileSync(path.join(baseDir, 'sections', 'FilterSection.jsx'), `import React from 'react';
import { useFilters } from '../hooks/useFilters';
import { FILTERS } from '../constants/filters';

const FilterSection = () => {
  const { filter, setFilter } = useFilters();
  return (
    <div className="flex flex-wrap gap-2 mb-8 mt-2">
      {FILTERS.map(f => (
        <button
          key={f}
          onClick={() => setFilter(f)}
          className={\`px-5 py-2 rounded-full text-sm font-medium transition-colors duration-300 focus:outline-none \${filter === f ? 'bg-white text-black' : 'bg-white/5 text-white/60 hover:bg-white/10 hover:text-white/90'}\`}
        >
          {f}
        </button>
      ))}
    </div>
  );
};
export default FilterSection;
`);

fs.writeFileSync(path.join(baseDir, 'sections', 'StatsGrid.jsx'), `import React from 'react';
import ResponsiveGrid from '../components/ResponsiveGrid';
import StatisticsCard from '../components/StatisticsCard';
import { STAT_CARDS } from '../constants/cards';

const StatsGrid = () => (
  <div className="mb-12">
    <ResponsiveGrid columns="3">
      {STAT_CARDS.map(card => (
        <StatisticsCard key={card.id} title={card.title} subtitle={card.subtitle} value="--" />
      ))}
    </ResponsiveGrid>
  </div>
);
export default StatsGrid;
`);

fs.writeFileSync(path.join(baseDir, 'sections', 'ChartsGrid.jsx'), `import React from 'react';
import ResponsiveGrid from '../components/ResponsiveGrid';
import DashboardCard from '../components/DashboardCard';
import ChartPlaceholder from '../placeholders/ChartPlaceholder';
import SectionHeader from '../components/SectionHeader';

const ChartsGrid = () => (
  <div className="mb-12">
    <SectionHeader title="Performance Overview" subtitle="Visualize your focus trends over time" />
    <ResponsiveGrid columns="2">
      <DashboardCard title="Weekly Focus"><ChartPlaceholder /></DashboardCard>
      <DashboardCard title="Monthly Trends"><ChartPlaceholder /></DashboardCard>
      <DashboardCard title="Focus Distribution"><ChartPlaceholder /></DashboardCard>
      <DashboardCard title="Trend Analysis"><ChartPlaceholder /></DashboardCard>
    </ResponsiveGrid>
  </div>
);
export default ChartsGrid;
`);

fs.writeFileSync(path.join(baseDir, 'sections', 'HeatmapSection.jsx'), `import React from 'react';
import DashboardCard from '../components/DashboardCard';
import HeatmapPlaceholder from '../placeholders/HeatmapPlaceholder';
import SectionHeader from '../components/SectionHeader';

const HeatmapSection = () => (
  <div className="mb-12">
    <SectionHeader title="Consistency Heatmap" subtitle="Your daily contribution graph" />
    <DashboardCard className="w-full">
      <HeatmapPlaceholder />
    </DashboardCard>
  </div>
);
export default HeatmapSection;
`);

fs.writeFileSync(path.join(baseDir, 'sections', 'SessionHistory.jsx'), `import React from 'react';
import DashboardCard from '../components/DashboardCard';
import TablePlaceholder from '../placeholders/TablePlaceholder';
import SectionHeader from '../components/SectionHeader';

const SessionHistory = () => (
  <div className="mb-12">
    <SectionHeader title="Session History" subtitle="Recent focus sessions logged" />
    <DashboardCard className="w-full">
      <TablePlaceholder />
    </DashboardCard>
  </div>
);
export default SessionHistory;
`);

fs.writeFileSync(path.join(baseDir, 'sections', 'InsightsSection.jsx'), `import React from 'react';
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
`);

// Layout
fs.writeFileSync(path.join(baseDir, 'layout', 'StatisticsLayout.jsx'), `import React from 'react';
import { motion } from 'framer-motion';
import { fadeAnimation } from '../animations/fade';
import NavBar from '../../../Component/NavBar'; 

const StatisticsLayout = ({ header, content }) => (
  <div className="min-h-screen bg-[#0a0a0a] text-white overflow-x-hidden">
    <NavBar />
    
    {/* Background elements */}
    <div className="fixed inset-0 bg-[#0d0d0d] z-0 pointer-events-none" />
    <div className="fixed inset-0 bg-[radial-gradient(white_1px,transparent_1px)] [background-size:16px_16px] opacity-10 z-0 pointer-events-none" />
    <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_center,transparent_40%,rgba(0,0,0,0.5))]" aria-hidden="true" />
    
    {/* Main Content */}
    <motion.main 
      {...fadeAnimation}
      className="relative z-10 pt-28 pb-16 w-full"
    >
      {header}
      {content}
    </motion.main>
  </div>
);
export default StatisticsLayout;
`);

// Index
fs.writeFileSync(path.join(baseDir, 'index.jsx'), `import React from 'react';
import StatisticsLayout from './layout/StatisticsLayout';
import DashboardContainer from './components/DashboardContainer';
import PageHeader from './sections/PageHeader';
import FilterSection from './sections/FilterSection';
import StatsGrid from './sections/StatsGrid';
import ChartsGrid from './sections/ChartsGrid';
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
`);

console.log("Stats scaffold created successfully.");
