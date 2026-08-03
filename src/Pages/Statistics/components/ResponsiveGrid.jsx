import React from 'react';
const ResponsiveGrid = ({ children, columns = "3", className = "" }) => {
  const gridClass = columns === "3" ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3" : "grid-cols-1 lg:grid-cols-2";
  return <div className={`grid ${gridClass} gap-6 ${className}`}>{children}</div>;
};
export default ResponsiveGrid;
