import React from 'react';
import { motion } from 'framer-motion';
import { cardHover } from '../animations/card';

const DashboardCard = ({ title, subtitle, children, actions, loading, className = "" }) => (
  <motion.div 
    {...cardHover}
    className={`bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 flex flex-col h-full overflow-hidden ${className}`}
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
