import React from 'react';
import SessionStatusBadge from './SessionStatusBadge';

const SessionHistoryCard = ({ session }) => {
  return (
    <div className="bg-white/5 border border-white/10 rounded-xl p-4 flex flex-col gap-3 hover:bg-white/[0.07] transition-colors">
      <div className="flex justify-between items-start">
        <div className="flex flex-col">
          <span className="text-white font-medium text-sm">{session.category}</span>
          <span className="text-white/40 text-xs">{session.date} • {session.startTime} - {session.endTime}</span>
        </div>
        <SessionStatusBadge status={session.status} />
      </div>
      
      <div className="flex justify-between items-end pt-2 border-t border-white/5 mt-1">
        <div className="flex flex-col">
          <span className="text-white/40 text-[10px] uppercase tracking-wider mb-1">Duration</span>
          <span className="text-white text-sm font-medium">{session.duration}</span>
        </div>
        <div className="flex flex-col text-right">
          <span className="text-white/40 text-[10px] uppercase tracking-wider mb-1">Focus Score</span>
          <span className={`text-sm font-bold ${session.focusScore >= 80 ? 'text-emerald-400' : session.focusScore >= 50 ? 'text-orange-400' : 'text-red-400'}`}>
            {session.focusScore}%
          </span>
        </div>
      </div>
    </div>
  );
};

export default React.memo(SessionHistoryCard);
