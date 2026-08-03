import React from 'react';
import LoadingSkeleton from '../components/LoadingSkeleton';
const ChartPlaceholder = () => <div className="p-4"><LoadingSkeleton paragraph={{rows: 6}} /></div>;
export default ChartPlaceholder;
