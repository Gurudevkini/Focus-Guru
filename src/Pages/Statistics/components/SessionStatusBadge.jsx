import React from 'react';

const SessionStatusBadge = ({ status }) => {
  let colorStyles = '';
  
  switch (status) {
    case 'Completed':
      colorStyles = 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
      break;
    case 'Interrupted':
      colorStyles = 'bg-orange-500/10 text-orange-400 border-orange-500/20';
      break;
    case 'Cancelled':
      colorStyles = 'bg-red-500/10 text-red-400 border-red-500/20';
      break;
    default:
      colorStyles = 'bg-gray-500/10 text-gray-400 border-gray-500/20';
  }

  return (
    <span className={`px-2.5 py-1 text-xs font-medium rounded-full border ${colorStyles}`}>
      {status}
    </span>
  );
};

export default React.memo(SessionStatusBadge);
