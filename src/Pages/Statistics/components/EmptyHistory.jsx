import React from 'react';
import DashboardCard from './DashboardCard';
import { Calendar, Focus } from 'lucide-react'; // Or any icon you're using

const EmptyHistory = () => {
  return (
    <DashboardCard className="w-full flex flex-col items-center justify-center py-16 text-center">
      <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mb-6">
        <Calendar className="w-10 h-10 text-white/20" />
      </div>
      <h3 className="text-xl font-medium text-white mb-2">No Sessions Yet</h3>
      <p className="text-white/40 max-w-sm mb-8">
        Your focus history will appear here once you complete your first session. Track your progress over time.
      </p>
      <button className="bg-[#10b981] hover:bg-[#10b981]/90 text-white font-medium px-6 py-3 rounded-lg transition-colors flex items-center gap-2">
        Start Your First Focus Session
      </button>
    </DashboardCard>
  );
};

export default React.memo(EmptyHistory);
