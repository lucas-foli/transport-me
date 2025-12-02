import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { InputSection } from './components/InputSection';
import { AnalysisView } from './components/AnalysisView';
import { analyzeProjectCode } from './services/geminiService';
import { AppStep, AnalysisResult } from './types';

function App() {
  const [currentStep, setCurrentStep] = useState<AppStep>(AppStep.LANDING);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [originalCode, setOriginalCode] = useState<string>('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleStart = () => {
    setCurrentStep(AppStep.INPUT);
  };

  const handleAnalyze = async (code: string) => {
    setIsAnalyzing(true);
    setOriginalCode(code);
    try {
      const result = await analyzeProjectCode(code);
      setAnalysisResult(result);
      setCurrentStep(AppStep.REPORT);
    } catch (error) {
      alert("Analysis failed. Please try again or check your API key.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleReset = () => {
    setCurrentStep(AppStep.INPUT);
    setAnalysisResult(null);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white font-sans selection:bg-brand-500/30">
      <Header />
      
      <main className="relative">
        {currentStep === AppStep.LANDING && (
          <Hero onStart={handleStart} />
        )}

        {currentStep === AppStep.INPUT && (
          <InputSection 
            onAnalyze={handleAnalyze} 
            isLoading={isAnalyzing} 
          />
        )}

        {currentStep === AppStep.REPORT && analysisResult && (
          <AnalysisView 
            result={analysisResult} 
            originalCode={originalCode}
            onReset={handleReset}
          />
        )}
      </main>

      {/* Decorative background elements that persist */}
      <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden">
        <div className="absolute -top-[20%] -right-[10%] w-[800px] h-[800px] bg-indigo-600/10 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[0%] left-[0%] w-[600px] h-[600px] bg-blue-600/5 rounded-full blur-[100px]"></div>
      </div>
    </div>
  );
}

export default App;