import React, { useState } from 'react';
import { FileCode, Loader2, UploadCloud } from 'lucide-react';

interface InputSectionProps {
  onAnalyze: (code: string) => void;
  isLoading: boolean;
}

export const InputSection: React.FC<InputSectionProps> = ({ onAnalyze, isLoading }) => {
  const [code, setCode] = useState('');
  const [dragActive, setDragActive] = useState(false);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      const text = await file.text();
      setCode(text);
    }
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const text = await file.text();
      setCode(text);
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-12 px-4 animate-in fade-in slide-in-from-bottom-8 duration-500">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-white mb-3">Input Source Code</h2>
        <p className="text-slate-400">Paste your legacy component, class, or configuration file below. </p>
      </div>

      <div className="bg-slate-900 rounded-xl border border-slate-700 overflow-hidden shadow-2xl">
        {/* Toolbar */}
        <div className="bg-slate-800/50 px-4 py-3 border-b border-slate-700 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="flex space-x-1.5">
              <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/50"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500/20 border border-yellow-500/50"></div>
              <div className="w-3 h-3 rounded-full bg-green-500/20 border border-green-500/50"></div>
            </div>
            <span className="text-xs text-slate-500 font-mono ml-4">legacy_app.js</span>
          </div>
          
          <label className="cursor-pointer inline-flex items-center px-3 py-1.5 text-xs font-medium text-slate-300 bg-slate-800 hover:bg-slate-700 border border-slate-600 rounded transition-colors">
            <UploadCloud className="w-3 h-3 mr-1.5" />
            Upload File
            <input type="file" className="hidden" onChange={handleFileChange} accept=".js,.jsx,.ts,.tsx,.py,.php,.html,.css" />
          </label>
        </div>

        {/* Text Area */}
        <div 
          className={`relative h-[400px] w-full transition-colors ${dragActive ? 'bg-slate-800/50' : 'bg-transparent'}`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
        >
          <textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="// Paste your legacy code here..."
            className="w-full h-full bg-slate-950 p-6 text-sm font-mono text-slate-300 focus:outline-none resize-none"
            spellCheck={false}
          />
          
          {dragActive && (
            <div className="absolute inset-0 flex items-center justify-center bg-slate-900/80 border-2 border-dashed border-brand-500 m-2 rounded-lg pointer-events-none">
              <p className="text-brand-400 font-medium">Drop file to load content</p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="bg-slate-800/50 px-6 py-4 border-t border-slate-700 flex justify-between items-center">
          <span className="text-xs text-slate-500">
            {code.length > 0 ? `${code.length} characters` : 'Waiting for input...'}
          </span>
          <button
            onClick={() => onAnalyze(code)}
            disabled={!code.trim() || isLoading}
            className="inline-flex items-center justify-center px-6 py-2.5 text-sm font-bold text-white transition-all bg-brand-600 rounded-lg hover:bg-brand-500 disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg hover:shadow-brand-500/20"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Analyzing Architecture...
              </>
            ) : (
              <>
                <FileCode className="w-4 h-4 mr-2" />
                Generate Migration Plan
              </>
            )}
          </button>
        </div>
      </div>
      
      <div className="mt-6 flex justify-center space-x-8 text-slate-500 text-xs">
         <span>Supports: JavaScript, Python, PHP, jQuery</span>
         <span>•</span>
         <span>Max size: 30KB</span>
         <span>•</span>
         <span>Secure Analysis</span>
      </div>
    </div>
  );
};