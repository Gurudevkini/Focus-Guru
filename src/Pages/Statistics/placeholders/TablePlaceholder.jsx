import React from 'react';
import LoadingSkeleton from '../components/LoadingSkeleton';
const TablePlaceholder = () => <div className="p-4"><LoadingSkeleton paragraph={{rows: 5}} /></div>;
export default TablePlaceholder;
