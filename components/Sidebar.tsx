import React from 'react';
import { DayPlan } from '../types';

interface SidebarProps {
  curriculum: DayPlan[];
  selectedDay: number;
  completedProblems: string[];
  onSelectDay: (day: number) => void;
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ 
  curriculum, 
  selectedDay, 
  completedProblems,
  onSelectDay, 
  isOpen, 
  setIsOpen 
}) => {
  // Calculate total progress
  const totalProblems = curriculum.reduce((acc, day) => acc + day.problems.length, 0);
  const completedCount = completedProblems.length;
  const progressPercent = Math.round((completedCount / totalProblems) * 100);

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-20 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      <aside className={`
        fixed top-0 left-0 z-30 h-full w-72 bg-slate-900 border-r border-slate-700 transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 lg:static
      `}>
        <div className="flex flex-col h-full">
          <div className="p-6 border-b border-slate-700 bg-slate-900">
            <h1 className="text-2xl font-bold text-white flex items-center gap-2">
              <span className="text-dart-blue text-3xl">⌘</span>
              DSA Master
            </h1>
            <p className="text-xs text-dart-blue mt-1 font-mono tracking-wider">DART EDITION</p>
          </div>

          <div className="p-6 border-b border-slate-700">
            <div className="flex justify-between text-sm text-slate-400 mb-2">
              <span>Progress</span>
              <span>{progressPercent}%</span>
            </div>
            <div className="w-full bg-slate-700 rounded-full h-2.5">
              <div 
                className="bg-dart-blue h-2.5 rounded-full transition-all duration-500" 
                style={{ width: `${progressPercent}%` }}
              ></div>
            </div>
            <p className="text-xs text-slate-500 mt-2">{completedCount} / {totalProblems} Solved</p>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-2">
            {curriculum.map((plan) => {
              const dayTotal = plan.problems.length;
              const dayCompleted = plan.problems.filter(p => completedProblems.includes(p.id)).length;
              const isComplete = dayTotal === dayCompleted && dayTotal > 0;

              return (
                <button
                  key={plan.day}
                  onClick={() => {
                    onSelectDay(plan.day);
                    setIsOpen(false);
                  }}
                  className={`w-full text-left p-3 rounded-lg transition-colors border border-transparent
                    ${selectedDay === plan.day 
                      ? 'bg-dart-blue/10 border-dart-blue/30 text-white' 
                      : 'text-slate-400 hover:bg-slate-800 hover:text-white'}
                  `}
                >
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-semibold text-sm">Day {plan.day}</span>
                    {isComplete && <span className="text-green-400 text-xs">✔ Done</span>}
                  </div>
                  <div className="text-xs opacity-80 truncate">{plan.topic}</div>
                  <div className="mt-1 h-1 w-full bg-slate-700 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-green-500 transition-all" 
                      style={{ width: `${(dayCompleted / dayTotal) * 100}%` }} 
                    />
                  </div>
                </button>
              );
            })}
          </div>

          <div className="p-4 border-t border-slate-700 text-center">
             <a href="https://flutter.dev" target="_blank" rel="noreferrer" className="text-xs text-slate-500 hover:text-dart-blue transition-colors">
                Powered by Flutter Spirit & React
             </a>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;