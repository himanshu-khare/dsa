import React from 'react';
import { Problem, Difficulty, AIMode } from '../types';
import { CheckCircle, Circle, ExternalLink, Lightbulb, Code2, BookOpen, StickyNote } from 'lucide-react';

interface ProblemCardProps {
  problem: Problem;
  isCompleted: boolean;
  onToggleComplete: (id: string) => void;
  onAskAI: (problem: Problem, mode: AIMode) => void;
  onOpenNotes: (id: string, title: string) => void;
  hasNotes: boolean;
}

const ProblemCard: React.FC<ProblemCardProps> = ({ problem, isCompleted, onToggleComplete, onAskAI, onOpenNotes, hasNotes }) => {
  const getDifficultyColor = (diff: Difficulty) => {
    switch (diff) {
      case Difficulty.Easy: return 'text-green-400 bg-green-400/10 border-green-400/20';
      case Difficulty.Medium: return 'text-yellow-400 bg-yellow-400/10 border-yellow-400/20';
      case Difficulty.Hard: return 'text-red-400 bg-red-400/10 border-red-400/20';
    }
  };

  return (
    <div className={`
      relative p-6 rounded-xl border transition-all duration-300
      ${isCompleted ? 'bg-slate-800/50 border-green-900/50' : 'bg-slate-800 border-slate-700'}
      hover:border-dart-blue/30 group
    `}>
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <h3 className={`text-lg font-bold ${isCompleted ? 'text-slate-400 line-through' : 'text-white'}`}>
              {problem.title}
            </h3>
            <span className={`px-2 py-0.5 rounded text-xs font-mono border ${getDifficultyColor(problem.difficulty)}`}>
              {problem.difficulty}
            </span>
            {hasNotes && (
              <span className="flex items-center gap-1 px-2 py-0.5 rounded text-xs font-medium text-yellow-500 bg-yellow-500/10 border border-yellow-500/20">
                <StickyNote size={10} /> Note
              </span>
            )}
          </div>
          <div className="text-sm text-slate-400 font-mono">
            Pattern: <span className="text-dart-blue">{problem.pattern}</span>
          </div>
        </div>
        
        <button 
          onClick={() => onToggleComplete(problem.id)}
          className={`transition-colors ${isCompleted ? 'text-green-400' : 'text-slate-600 hover:text-slate-400'}`}
        >
          {isCompleted ? <CheckCircle size={28} /> : <Circle size={28} />}
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-2 mt-6">
        <button 
          onClick={() => onAskAI(problem, 'explain')}
          className="flex items-center justify-center gap-2 px-3 py-2 text-xs font-medium text-slate-300 bg-slate-700 hover:bg-slate-600 rounded-lg transition-colors"
        >
          <BookOpen size={14} /> Explain
        </button>
        <button 
          onClick={() => onAskAI(problem, 'hint')}
          className="flex items-center justify-center gap-2 px-3 py-2 text-xs font-medium text-slate-300 bg-slate-700 hover:bg-slate-600 rounded-lg transition-colors"
        >
          <Lightbulb size={14} /> Tricks
        </button>
        <button 
          onClick={() => onAskAI(problem, 'solution')}
          className="flex items-center justify-center gap-2 px-3 py-2 text-xs font-medium text-slate-300 bg-slate-700 hover:bg-slate-600 rounded-lg transition-colors"
        >
          <Code2 size={14} /> Solution
        </button>
         <button 
          onClick={() => onOpenNotes(problem.id, problem.title)}
          className="flex items-center justify-center gap-2 px-3 py-2 text-xs font-medium text-slate-300 bg-slate-700 hover:bg-slate-600 rounded-lg transition-colors"
        >
          <StickyNote size={14} className={hasNotes ? "text-yellow-400" : ""} /> Notes
        </button>
        <a 
          href={`https://leetcode.com/problems/${problem.title.toLowerCase().replace(/ /g, '-')}`}
          target="_blank"
          rel="noreferrer"
          className="flex items-center justify-center gap-2 px-3 py-2 text-xs font-medium text-dart-blue bg-dart-blue/10 hover:bg-dart-blue/20 rounded-lg transition-colors col-span-2 md:col-span-1"
        >
          <ExternalLink size={14} /> LeetCode
        </a>
      </div>
    </div>
  );
};

export default ProblemCard;