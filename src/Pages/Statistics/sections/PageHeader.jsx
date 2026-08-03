import React from 'react';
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
