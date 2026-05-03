import React from 'react';

function ProgressBar({ current, total }) {
  const percentage = Math.round((current / total) * 100);

  return (
    <div className="w-full mb-6 relative">
      <div className="flex justify-between text-sm text-slate-500 mb-2">
        <span className="font-semibold text-indigo-600">
          السؤال {current} من {total}
        </span>
        <span className="font-semibold">{percentage}%</span>
      </div>
      <div className="w-full bg-slate-200 rounded-full h-3">
        <div
          className="bg-indigo-600 h-3 rounded-full transition-all duration-500 ease-out"
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
    </div>
  );
}

export default ProgressBar;
