import React from 'react';
import { Box, Layers, ArrowRightLeft } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-800 bg-slate-900/80 backdrop-blur">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="bg-brand-500 p-2 rounded-lg">
            <ArrowRightLeft className="w-5 h-5 text-white" />
          </div>
          <span className="font-bold text-xl tracking-tight text-white">
            Port<span className="text-brand-400">AI</span>
          </span>
        </div>
        
        <nav className="hidden md:flex items-center space-x-6">
          <a href="#" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">Documentation</a>
          <a href="#" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">Templates</a>
          <a href="#" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">About</a>
        </nav>

        <div className="flex items-center">
          <div className="px-3 py-1 rounded-full bg-slate-800 border border-slate-700 text-xs font-mono text-slate-400">
            v1.0.0
          </div>
        </div>
      </div>
    </header>
  );
};