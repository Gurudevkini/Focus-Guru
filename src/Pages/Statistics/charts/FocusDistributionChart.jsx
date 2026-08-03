import React from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import ChartContainer from './ChartContainer';


const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-[#1e1e24]/90 backdrop-blur-md border border-white/10 p-3 rounded-lg shadow-xl flex items-center gap-2">
        <div 
          className="w-3 h-3 rounded-full" 
          style={{ backgroundColor: payload[0].payload.color }}
        />
        <p className="text-white/60 text-xs">{payload[0].name}</p>
        <p className="text-white font-medium ml-2">
          {`${payload[0].value}%`}
        </p>
      </div>
    );
  }
  return null;
};

const renderLegendText = (value) => {
  return <span className="text-white/70 text-sm ml-1">{value}</span>;
};

const FocusDistributionChart = ({ data, loading }) => {
  const chartData = data || [];
  return (
    <ChartContainer 
      title="Focus Distribution" 
      subtitle="Categories breakdown"
      loading={loading}
    >
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={chartData}
            innerRadius="60%"
            outerRadius="80%"
            paddingAngle={5}
            dataKey="value"
            stroke="none"
            animationDuration={1500}
            animationEasing="ease-out"
          >
            {chartData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
          <Legend 
            verticalAlign="bottom" 
            height={36} 
            iconType="circle"
            formatter={renderLegendText}
          />
        </PieChart>
      </ResponsiveContainer>
    </ChartContainer>
  );
};

export default React.memo(FocusDistributionChart);
