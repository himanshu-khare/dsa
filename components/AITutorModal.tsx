import React, { useEffect, useState, useRef } from 'react';
import { X, Sparkles, Copy, Check, BookOpen, Quote } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import remarkGfm from 'remark-gfm';
import { Problem, AIMode } from '../types';
import { getGeminiExplanation } from '../services/geminiService';

interface AITutorModalProps {
  problem: Problem | null;
  topic: string;
  mode: AIMode | null;
  onClose: () => void;
}

const AITutorModal: React.FC<AITutorModalProps> = ({ problem, topic, mode, onClose }) => {
  const [content, setContent] = useState<string>("");
  const [isLoading, setIsLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fetchData = async () => {
      if (mode) {
        setIsLoading(true);
        setContent("");
        // If mode is topic_guide, problem might be null, so we pass empty string as title
        const title = problem ? problem.title : "";
        const response = await getGeminiExplanation(title, topic, mode);
        setContent(response);
        setIsLoading(false);
      }
    };
    fetchData();
  }, [problem, mode, topic]);

  const handleCopy = () => {
    if (contentRef.current) {
      // Extract text content from the ref
      const textToCopy = contentRef.current.innerText;
      navigator.clipboard.writeText(textToCopy);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  if (!mode) return null;

  const getTitle = () => {
    switch (mode) {
      case 'explain': return "Conceptual Explanation";
      case 'hint': return "Tricks & Hints";
      case 'solution': return "Dart Solution";
      case 'topic_guide': return "Topic Guide & Cheatsheet";
    }
  };

  const getMainHeading = () => {
    return problem ? problem.title : `${topic} - Concepts`;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
      <div className="bg-slate-900 w-full max-w-4xl max-h-[90vh] rounded-2xl shadow-2xl border border-slate-700 flex flex-col overflow-hidden animate-in fade-in zoom-in duration-200">
        
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-slate-800 bg-slate-900/50">
          <div className="flex items-center gap-3">
            <div className={`p-2 rounded-lg ${mode === 'topic_guide' ? 'bg-purple-500/20' : 'bg-dart-blue/20'}`}>
              {mode === 'topic_guide' ? (
                 <BookOpen className="text-purple-400" size={20} />
              ) : (
                 <Sparkles className="text-dart-blue" size={20} />
              )}
            </div>
            <div>
              <h2 className="text-lg font-bold text-white">{getMainHeading()}</h2>
              <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold">{getTitle()}</p>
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
        <div className="flex-1 overflow-y-auto p-6 md:p-8 bg-slate-950" ref={contentRef}>
          {isLoading ? (
            <div className="flex flex-col items-center justify-center h-64 space-y-4">
              <div className="relative w-16 h-16">
                <div className="absolute inset-0 border-4 border-slate-700 rounded-full"></div>
                <div className="absolute inset-0 border-4 border-dart-blue rounded-full border-t-transparent animate-spin"></div>
              </div>
              <p className="text-slate-400 animate-pulse font-medium">Consulting the Algo Gods...</p>
            </div>
          ) : (
            <div className="max-w-none">
               <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                components={{
                  // Code Blocks
                  code({node, inline, className, children, ...props}: any) {
                    const match = /language-(\w+)/.exec(className || '')
                    return !inline && match ? (
                      <div className="my-6 rounded-lg overflow-hidden border border-slate-800 shadow-lg">
                        <div className="bg-slate-900 px-4 py-2 border-b border-slate-800 flex items-center justify-between">
                          <span className="text-xs font-mono text-slate-400">{match[1]}</span>
                        </div>
                        <SyntaxHighlighter
                          {...props}
                          style={vscDarkPlus}
                          language={match[1]}
                          PreTag="div"
                          customStyle={{ margin: 0, padding: '1.5rem', fontSize: '0.9rem', lineHeight: '1.5' }}
                        >
                          {String(children).replace(/\n$/, '')}
                        </SyntaxHighlighter>
                      </div>
                    ) : (
                      <code {...props} className="bg-slate-800/80 text-sky-300 px-1.5 py-0.5 rounded font-mono text-sm border border-slate-700">
                        {children}
                      </code>
                    )
                  },
                  // Headings
                  h1: ({node, ...props}) => <h1 className="text-2xl md:text-3xl font-bold text-white mt-8 mb-6 pb-4 border-b border-slate-800" {...props} />,
                  h2: ({node, ...props}) => <h2 className="text-xl md:text-2xl font-bold text-dart-blue mt-10 mb-4 flex items-center gap-2" {...props} />,
                  h3: ({node, ...props}) => <h3 className="text-lg md:text-xl font-semibold text-purple-300 mt-8 mb-3" {...props} />,
                  
                  // Text & Lists
                  p: ({node, ...props}) => <p className="text-slate-300 leading-7 md:leading-8 mb-4 text-[15px]" {...props} />,
                  ul: ({node, ...props}) => <ul className="list-disc list-outside ml-6 mb-6 space-y-2 text-slate-300 marker:text-dart-blue" {...props} />,
                  ol: ({node, ...props}) => <ol className="list-decimal list-outside ml-6 mb-6 space-y-2 text-slate-300 marker:text-dart-blue" {...props} />,
                  li: ({node, ...props}) => <li className="pl-2 leading-7" {...props} />,
                  
                  // Emphasis
                  strong: ({node, ...props}) => <strong className="font-bold text-white" {...props} />,
                  em: ({node, ...props}) => <em className="text-purple-200 not-italic" {...props} />,
                  
                  // Blockquotes
                  blockquote: ({node, ...props}) => (
                    <div className="flex gap-4 p-4 my-6 bg-slate-900/50 border-l-4 border-dart-blue rounded-r-lg">
                      <Quote className="text-dart-blue shrink-0 mt-1" size={20} />
                      <blockquote className="text-slate-300 italic" {...props} />
                    </div>
                  ),
                  
                  // Horizontal Rule
                  hr: ({node, ...props}) => <hr className="border-slate-800 my-8" {...props} />,
                  
                  // Tables (Basic support)
                  table: ({node, ...props}) => <div className="overflow-x-auto my-6 rounded-lg border border-slate-700"><table className="min-w-full text-left text-sm text-slate-300 border-collapse bg-slate-900/50" {...props} /></div>,
                  th: ({node, ...props}) => <th className="bg-slate-900 font-bold p-4 border-b border-slate-700 text-white" {...props} />,
                  td: ({node, ...props}) => <td className="p-4 border-b border-slate-800 even:bg-slate-900/30" {...props} />,
                }}
              >
                {content}
              </ReactMarkdown>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-800 bg-slate-900 flex justify-end gap-3 z-10">
          <button 
            onClick={handleCopy}
            className="flex items-center gap-2 px-4 py-2 text-sm text-slate-300 hover:bg-slate-800 rounded-lg transition-colors border border-transparent hover:border-slate-700"
            disabled={isLoading}
          >
            {copied ? <Check size={16} className="text-green-400" /> : <Copy size={16} />}
            {copied ? 'Copied' : 'Copy'}
          </button>
          <button 
            onClick={onClose}
            className="px-6 py-2 text-sm font-semibold bg-dart-blue hover:bg-sky-600 text-white rounded-lg transition-colors shadow-lg shadow-blue-900/20"
          >
            Done
          </button>
        </div>

      </div>
    </div>
  );
};

export default AITutorModal;