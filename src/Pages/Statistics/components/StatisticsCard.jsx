import React from 'react';
import { motion } from 'framer-motion';
import DashboardCard from './DashboardCard';
import { ArrowUpRight, ArrowDownRight, Minus } from 'lucide-react';

const StatisticsCard = ({ title, value, subtitle, icon: Icon, change, trend, loading, className = "" }) => {
  
  const getTrendColor = () => {
    if (trend === 'up') return 'text-green-400 bg-green-400/10 border-green-400/20';
    if (trend === 'down') return 'text-red-400 bg-red-400/10 border-red-400/20';
    return 'text-gray-400 bg-gray-400/10 border-gray-400/20';
  };

  const TrendIcon = () => {
    if (trend === 'up') return <ArrowUpRight size={14} />;
    if (trend === 'down') return <ArrowDownRight size={14} />;
    return <Minus size={14} />;
  };

  return (
    <DashboardCard loading={loading} className={`group relative ${className}`}>
      {/* Subtle background glow effect on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl pointer-events-none" />
      
      <div className="flex flex-col h-full z-10 relative">
        <div className="flex justify-between items-start mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white/80 group-hover:bg-white/10 group-hover:text-white transition-all duration-300 shadow-sm">
              {Icon ? <Icon size={20} strokeWidth={1.5} aria-hidden="true" /> : <div className="w-5 h-5 bg-white/20 rounded-full" aria-hidden="true" />}
            </div>
            <p className="text-sm font-medium text-white/60 group-hover:text-white/80 transition-colors duration-300">{title}</p>
          </div>
          
          {change && (
            <div className={`flex items-center gap-1 px-2.5 py-1 rounded-full border text-xs font-medium ${getTrendColor()} transition-colors duration-300`}>
              <TrendIcon />
              {change}
            </div>
          )}
        </div>
        
        <div className="mt-auto">
          <motion.h4 
            className="text-3xl sm:text-4xl font-semibold text-white tracking-tight font-jost"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            {value || "0"}
          </motion.h4>
          {subtitle && (
            <p className="text-xs text-white/40 mt-2 font-light tracking-wide">{subtitle}</p>
          )}
        </div>
      </div>
    </DashboardCard>
  );
};

export default React.memo(StatisticsCard);
