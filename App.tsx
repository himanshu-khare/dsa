import React, { useState, useEffect } from 'react';
import { Menu, GraduationCap, StickyNote } from 'lucide-react';
import Sidebar from './components/Sidebar';
import ProblemCard from './components/ProblemCard';
import AITutorModal from './components/AITutorModal';
import NotesModal from './components/NotesModal';
import { CURRICULUM } from './constants';
import { Problem, AIMode } from './types';

const App: React.FC = () => {
  const [selectedDay, setSelectedDay] = useState<number>(1);
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(false);
  const [completedProblems, setCompletedProblems] = useState<string[]>([]);
  
  // Notes State
  const [notes, setNotes] = useState<Record<string, string>>({});
  const [activeNote, setActiveNote] = useState<{id: string, title: string} | null>(null);

  // Modal State
  const [activeProblem, setActiveProblem] = useState<Problem | null>(null);
  const [modalMode, setModalMode] = useState<AIMode | null>(null);

  // Load progress and notes from local storage on mount
  useEffect(() => {
    const savedProgress = localStorage.getItem('dsa_progress');
    if (savedProgress) {
      setCompletedProblems(JSON.parse(savedProgress));
    }

    const savedNotes = localStorage.getItem('dsa_notes');
    if (savedNotes) {
      setNotes(JSON.parse(savedNotes));
    }
  }, []);

  // Save progress
  const toggleProblem = (id: string) => {
    setCompletedProblems(prev => {
      const newProgress = prev.includes(id) 
        ? prev.filter(p => p !== id) 
        : [...prev, id];
      localStorage.setItem('dsa_progress', JSON.stringify(newProgress));
      return newProgress;
    });
  };

  // Save note
  const handleSaveNote = (id: string, content: string) => {
    setNotes(prev => {
      const newNotes = { ...prev, [id]: content };
      localStorage.setItem('dsa_notes', JSON.stringify(newNotes));
      return newNotes;
    });
  };

  const handleOpenNotes = (id: string, title: string) => {
    setActiveNote({ id, title });
  };

  const currentDayPlan = CURRICULUM.find(d => d.day === selectedDay) || CURRICULUM[0];

  const handleAskAI = (problem: Problem, mode: AIMode) => {
    setActiveProblem(problem);
    setModalMode(mode);
  };

  const handleTopicGuide = () => {
    setActiveProblem(null);
    setModalMode('topic_guide');
  };

  const closeModal = () => {
    setModalMode(null);
    setActiveProblem(null);
  };

  return (
    <div className="flex h-screen bg-[#0f172a] text-slate-200 font-sans overflow-hidden">
      
      {/* Sidebar Navigation */}
      <Sidebar 
        curriculum={CURRICULUM}
        selectedDay={selectedDay}
        completedProblems={completedProblems}
        onSelectDay={setSelectedDay}
        isOpen={isSidebarOpen}
        setIsOpen={setIsSidebarOpen}
      />

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col h-full relative overflow-hidden">
        
        {/* Mobile Header */}
        <header className="lg:hidden flex items-center p-4 border-b border-slate-700 bg-slate-900">
          <button 
            onClick={() => setIsSidebarOpen(true)}
            className="p-2 mr-4 text-slate-400 hover:text-white"
          >
            <Menu size={24} />
          </button>
          <h1 className="text-lg font-bold">DSA Master</h1>
        </header>

        {/* Content Scroll Area */}
        <div className="flex-1 overflow-y-auto p-4 lg:p-10 scroll-smooth">
          <div className="max-w-4xl mx-auto">
            
            {/* Header Section */}
            <div className="mb-10">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-4">
                <div>
                  <div className="flex items-center gap-4 mb-2">
                    <span className="text-xs font-mono text-dart-blue border border-dart-blue/30 bg-dart-blue/10 px-2 py-1 rounded">
                      DAY {currentDayPlan.day}
                    </span>
                    <h1 className="text-3xl lg:text-4xl font-bold text-white tracking-tight">
                      {currentDayPlan.topic}
                    </h1>
                  </div>
                  <p className="text-slate-400 text-lg leading-relaxed max-w-2xl">
                    {currentDayPlan.description}
                  </p>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-2 sm:self-start md:self-auto">
                   {/* Topic Guide Button */}
                  <button
                    onClick={handleTopicGuide}
                    className="flex items-center justify-center gap-2 px-5 py-3 bg-purple-600/20 hover:bg-purple-600/30 text-purple-300 border border-purple-500/30 rounded-xl transition-all hover:scale-105 active:scale-95 font-semibold shadow-lg shadow-purple-900/10 whitespace-nowrap"
                  >
                    <GraduationCap size={20} />
                    Guide
                  </button>
                  
                  {/* Topic Notes Button */}
                  <button
                    onClick={() => handleOpenNotes(`topic-${currentDayPlan.day}`, `${currentDayPlan.topic} Notes`)}
                    className="flex items-center justify-center gap-2 px-5 py-3 bg-yellow-500/10 hover:bg-yellow-500/20 text-yellow-500 border border-yellow-500/20 rounded-xl transition-all hover:scale-105 active:scale-95 font-semibold shadow-lg shadow-yellow-900/10 whitespace-nowrap"
                  >
                    <StickyNote size={20} />
                    Notes
                  </button>
                </div>
              </div>
            </div>

            {/* Problem List */}
            <div className="space-y-4">
              {currentDayPlan.problems.map(problem => (
                <ProblemCard 
                  key={problem.id}
                  problem={problem}
                  isCompleted={completedProblems.includes(problem.id)}
                  onToggleComplete={toggleProblem}
                  onAskAI={handleAskAI}
                  onOpenNotes={handleOpenNotes}
                  hasNotes={!!notes[problem.id] && notes[problem.id].trim().length > 0}
                />
              ))}
            </div>

            {/* Empty State / Encouragement */}
            {currentDayPlan.problems.length === 0 && (
              <div className="text-center py-20 text-slate-500">
                <p>No problems scheduled for today. Take a break!</p>
              </div>
            )}
            
            <div className="h-20" /> {/* Bottom spacer */}
          </div>
        </div>
      </main>

      {/* AI Tutor Modal */}
      {modalMode && (
        <AITutorModal 
          problem={activeProblem}
          topic={currentDayPlan.topic}
          mode={modalMode}
          onClose={closeModal}
        />
      )}

      {/* Notes Modal */}
      {activeNote && (
        <NotesModal
          id={activeNote.id}
          title={activeNote.title}
          initialContent={notes[activeNote.id] || ""}
          onSave={handleSaveNote}
          onClose={() => setActiveNote(null)}
        />
      )}

    </div>
  );
};

export default App;