import React from 'react';
const SectionHeader = ({ title, subtitle }) => (
  <div className="mb-6">
    <h2 className="text-xl sm:text-2xl font-semibold text-white/90 tracking-tight">{title}</h2>
    {subtitle && <p className="text-sm text-white/50 mt-1">{subtitle}</p>}
  </div>
);
export default SectionHeader;
