import React from 'react';

const Results = ({ timeLeft, wpm }) => {
  return (
    <div className="w-full max-w-4xl flex justify-between items-end mb-12 text-slate-500">
      <h1 className="text-2xl font-bold text-yellow-500">ReactTyper</h1>
      
      <div className="flex gap-10 text-xl">
        <div className="flex flex-col items-center">
          <span className="text-sm">Time</span>
          <span className="text-slate-100">{timeLeft}</span>
        </div>
        <div className="flex flex-col items-center">
          <span className="text-sm">WPM</span>
          <span className="text-slate-100">{wpm}</span>
        </div>
      </div>
    </div>
  );
};

export default Results;