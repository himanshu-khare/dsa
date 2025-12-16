import React, { useState, useEffect } from 'react';
import { X, Save, StickyNote } from 'lucide-react';

interface NotesModalProps {
  id: string;
  title: string;
  initialContent: string;
  onSave: (id: string, content: string) => void;
  onClose: () => void;
}

const NotesModal: React.FC<NotesModalProps> = ({ id, title, initialContent, onSave, onClose }) => {
  const [content, setContent] = useState(initialContent);
  const [isSaved, setIsSaved] = useState(false);

  const handleSave = () => {
    onSave(id, content);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-slate-900 w-full max-w-2xl rounded-2xl shadow-2xl border border-slate-700 flex flex-col overflow-hidden">
        
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-slate-800 bg-slate-900/50">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-yellow-500/20">
              <StickyNote className="text-yellow-400" size={20} />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white">My Notes</h2>
              <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold truncate max-w-[200px] md:max-w-md">
                {title}
              </p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-slate-800 rounded-full text-slate-400 hover:text-white transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 p-0 bg-slate-950">
          <textarea
            className="w-full h-[60vh] p-6 bg-transparent text-slate-300 resize-none focus:outline-none placeholder:text-slate-600 font-mono text-sm leading-relaxed"
            placeholder="Write your thoughts, approach, or key takeaways here..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            spellCheck={false}
          />
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-800 bg-slate-900 flex justify-between items-center">
          <div className="text-xs text-slate-500 italic">
            {isSaved ? 'Saved to local storage' : 'Changes are local to this device'}
          </div>
          <div className="flex gap-3">
            <button 
              onClick={onClose}
              className="px-4 py-2 text-sm text-slate-300 hover:bg-slate-800 rounded-lg transition-colors"
            >
              Close
            </button>
            <button 
              onClick={handleSave}
              className={`
                flex items-center gap-2 px-6 py-2 text-sm font-semibold rounded-lg transition-all
                ${isSaved 
                  ? 'bg-green-500/20 text-green-400 border border-green-500/30' 
                  : 'bg-dart-blue hover:bg-blue-600 text-white shadow-lg shadow-blue-900/20'}
              `}
            >
              <Save size={16} />
              {isSaved ? 'Saved!' : 'Save Note'}
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default NotesModal;