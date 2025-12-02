import React from 'react';
import { ArrowRight, Code2, Database, Zap } from 'lucide-react';

interface HeroProps {
  onStart: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onStart }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] text-center px-4 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-500/10 rounded-full blur-[100px] -z-10"></div>
      
      <div className="mb-6 inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-slate-800/50 border border-slate-700/50 backdrop-blur-sm">
        <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
        <span className="text-xs font-medium text-slate-300">Powered by Gemini 2.5 Flash</span>
      </div>

      <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white mb-6 max-w-4xl">
        Bring your legacy app <br />
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-300 to-brand-600">
          into the modern era
        </span>
      </h1>

      <p className="text-lg md:text-xl text-slate-400 mb-10 max-w-2xl">
        Don't rewrite from scratch. Use AI to analyze your existing codebase and generate a tailored migration plan to React, TypeScript, and Tailwind.
      </p>

      <button 
        onClick={onStart}
        className="group relative inline-flex items-center justify-center px-8 py-4 font-bold text-white transition-all duration-200 bg-brand-600 font-lg rounded-xl hover:bg-brand-500 hover:shadow-lg hover:shadow-brand-500/25 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-600 focus:ring-offset-slate-900"
      >
        <span>Start Migration Analysis</span>
        <ArrowRight className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" />
      </button>

      <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 text-left max-w-5xl">
        <FeatureCard 
          icon={<Code2 className="w-6 h-6 text-brand-400" />}
          title="Code Analysis"
          description="Past your legacy snippets. We identify patterns and suggest modern hooks."
        />
        <FeatureCard 
          icon={<Zap className="w-6 h-6 text-yellow-400" />}
          title="Instant Refactor"
          description="Get immediate React + Tailwind examples based on your old logic."
        />
        <FeatureCard 
          icon={<Database className="w-6 h-6 text-purple-400" />}
          title="Stack Recommendations"
          description="We suggest the best libraries for state, routing, and data fetching."
        />
      </div>
    </div>
  );
};

const FeatureCard: React.FC<{icon: React.ReactNode, title: string, description: string}> = ({ icon, title, description }) => (
  <div className="p-6 rounded-2xl bg-slate-800/40 border border-slate-700/50 backdrop-blur-sm hover:border-brand-500/30 transition-colors">
    <div className="mb-4 bg-slate-900/50 w-12 h-12 flex items-center justify-center rounded-lg border border-slate-700">
      {icon}
    </div>
    <h3 className="text-lg font-semibold text-white mb-2">{title}</h3>
    <p className="text-slate-400 leading-relaxed">{description}</p>
  </div>
);
