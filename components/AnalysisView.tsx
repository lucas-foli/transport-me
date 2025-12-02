import React, { useState, useEffect, useRef } from 'react';
import { AnalysisResult } from '../types';
import { CheckCircle2, AlertTriangle, Code, Layers, MessageSquare, Send } from 'lucide-react';
import { streamChatResponse } from '../services/geminiService';

interface AnalysisViewProps {
  result: AnalysisResult;
  originalCode: string;
  onReset: () => void;
}

export const AnalysisView: React.FC<AnalysisViewProps> = ({ result, originalCode, onReset }) => {
  const [activeTab, setActiveTab] = useState<'plan' | 'code'>('plan');
  const [chatOpen, setChatOpen] = useState(false);
  const [messages, setMessages] = useState<{role: 'user' | 'model', text: string}[]>([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, chatOpen]);

  const handleSend = async () => {
    if (!input.trim()) return;
    
    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsTyping(true);

    try {
      const history = [
        { role: 'user', parts: [{ text: `Original Code: \n${originalCode}` }] },
        { role: 'model', parts: [{ text: JSON.stringify(result) }] },
        ...messages.map(m => ({ role: m.role, parts: [{ text: m.text }] }))
      ];

      const stream = streamChatResponse(history, userMsg);
      
      let fullResponse = '';
      setMessages(prev => [...prev, { role: 'model', text: '' }]);

      for await (const chunk of stream) {
        fullResponse += chunk;
        setMessages(prev => {
          const newHistory = [...prev];
          newHistory[newHistory.length - 1].text = fullResponse;
          return newHistory;
        });
      }
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'model', text: "I encountered an error trying to answer that." }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl h-[calc(100vh-80px)] flex gap-6">
      
      {/* Main Content */}
      <div className={`flex-1 flex flex-col transition-all duration-300 ${chatOpen ? 'w-2/3' : 'w-full'}`}>
        {/* Top Bar */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-4">
             <button onClick={onReset} className="text-slate-400 hover:text-white transition-colors text-sm">
                ← Back to Input
             </button>
             <h2 className="text-2xl font-bold text-white">Migration Report</h2>
          </div>
          <div className="flex space-x-2 bg-slate-800 p-1 rounded-lg">
            <button 
              onClick={() => setActiveTab('plan')}
              className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${activeTab === 'plan' ? 'bg-brand-600 text-white shadow-lg' : 'text-slate-400 hover:text-white'}`}
            >
              Strategic Plan
            </button>
            <button 
              onClick={() => setActiveTab('code')}
              className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${activeTab === 'code' ? 'bg-brand-600 text-white shadow-lg' : 'text-slate-400 hover:text-white'}`}
            >
              Refactored Code
            </button>
          </div>
        </div>

        {/* Scrollable Content Area */}
        <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar">
          
          {activeTab === 'plan' ? (
            <div className="space-y-6 animate-in fade-in duration-500">
              {/* Summary Card */}
              <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
                <h3 className="text-brand-400 text-sm font-bold uppercase tracking-wider mb-2">Executive Summary</h3>
                <p className="text-slate-200 leading-relaxed">{result.summary}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Tech Stack */}
                <div className="bg-slate-800/30 border border-slate-700 rounded-xl p-6">
                  <div className="flex items-center mb-4 text-purple-400">
                    <Layers className="w-5 h-5 mr-2" />
                    <h3 className="font-bold">Recommended Stack</h3>
                  </div>
                  <ul className="space-y-2">
                    {result.techStackRecommendation.map((item, idx) => (
                      <li key={idx} className="flex items-center text-slate-300 text-sm">
                        <span className="w-1.5 h-1.5 bg-purple-500 rounded-full mr-2"></span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Risk Assessment */}
                <div className="bg-slate-800/30 border border-slate-700 rounded-xl p-6">
                  <div className="flex items-center mb-4 text-yellow-500">
                    <AlertTriangle className="w-5 h-5 mr-2" />
                    <h3 className="font-bold">Risk Assessment</h3>
                  </div>
                  <p className="text-slate-300 text-sm leading-relaxed border-l-2 border-yellow-500/30 pl-3">
                    {result.riskAssessment}
                  </p>
                </div>
              </div>

              {/* Steps */}
              <div className="bg-slate-900 border border-slate-700 rounded-xl p-6">
                 <h3 className="text-white font-bold mb-4 flex items-center">
                    <CheckCircle2 className="w-5 h-5 mr-2 text-green-500" />
                    Migration Checklist
                 </h3>
                 <div className="space-y-4">
                    {result.steps.map((step, idx) => (
                      <div key={idx} className="flex items-start">
                        <div className="flex-shrink-0 w-6 h-6 rounded-full bg-slate-800 border border-slate-600 flex items-center justify-center text-xs font-mono text-slate-400 mt-0.5 mr-3">
                          {idx + 1}
                        </div>
                        <p className="text-slate-300 text-sm leading-relaxed">{step}</p>
                      </div>
                    ))}
                 </div>
              </div>
            </div>
          ) : (
            <div className="h-full animate-in fade-in duration-500 flex flex-col">
              <div className="bg-slate-950 border border-slate-800 rounded-xl overflow-hidden flex-1 flex flex-col">
                <div className="bg-slate-900 border-b border-slate-800 px-4 py-2 flex items-center justify-between">
                  <span className="text-xs font-mono text-slate-400">MigratedComponent.tsx</span>
                  <div className="flex items-center space-x-2">
                     <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                     <span className="text-xs text-slate-500">TypeScript</span>
                  </div>
                </div>
                <div className="flex-1 overflow-auto p-4 relative group">
                  <pre className="text-sm font-mono text-slate-300 leading-relaxed whitespace-pre-wrap">
                    <code>{result.codeSnippet}</code>
                  </pre>
                  <button 
                    onClick={() => navigator.clipboard.writeText(result.codeSnippet)}
                    className="absolute top-4 right-4 p-2 bg-slate-800 text-slate-400 rounded hover:text-white hover:bg-slate-700 opacity-0 group-hover:opacity-100 transition-opacity"
                    title="Copy Code"
                  >
                    <Code className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Chat Sidebar Toggle */}
      {!chatOpen && (
        <button 
          onClick={() => setChatOpen(true)}
          className="fixed bottom-8 right-8 p-4 bg-brand-600 rounded-full shadow-lg shadow-brand-600/30 text-white hover:bg-brand-500 transition-all z-50"
        >
          <MessageSquare className="w-6 h-6" />
        </button>
      )}

      {/* Chat Sidebar */}
      {chatOpen && (
        <div className="w-96 bg-slate-900 border-l border-slate-800 flex flex-col animate-in slide-in-from-right duration-300 shadow-2xl z-40 fixed right-0 top-16 bottom-0">
          <div className="p-4 border-b border-slate-800 flex justify-between items-center bg-slate-900">
            <h3 className="font-bold text-white flex items-center">
              <span className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></span>
              Architect Assistant
            </h3>
            <button onClick={() => setChatOpen(false)} className="text-slate-500 hover:text-white">
              ✕
            </button>
          </div>
          
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.length === 0 && (
              <div className="text-center text-slate-500 text-sm mt-10">
                <p>Ask me anything about the migration plan.</p>
                <p className="text-xs mt-2">e.g., "How do I handle state here?"</p>
              </div>
            )}
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] rounded-lg p-3 text-sm ${msg.role === 'user' ? 'bg-brand-600 text-white' : 'bg-slate-800 text-slate-300'}`}>
                  {msg.text}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-slate-800 rounded-lg p-3">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-slate-500 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-slate-500 rounded-full animate-bounce delay-100"></div>
                    <div className="w-2 h-2 bg-slate-500 rounded-full animate-bounce delay-200"></div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className="p-4 border-t border-slate-800 bg-slate-900">
            <div className="relative">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask follow-up questions..."
                className="w-full bg-slate-800 text-white rounded-lg pl-4 pr-10 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-brand-500"
              />
              <button 
                onClick={handleSend}
                disabled={!input.trim() || isTyping}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-brand-400 disabled:opacity-50"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
