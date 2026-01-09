
import React, { useState } from 'react';
import SimulationEngine from './SimulationEngine';
import QuizModule from './QuizModule';
import { getExplanation } from '../services/geminiService';
import { Concept, UserState, Message } from '../types';

interface ConceptViewProps {
  concept: Concept;
  userState: UserState;
  onBack: () => void;
  onUpdateProgress: (conceptId: string, mastery: number) => void;
}

const ConceptView: React.FC<ConceptViewProps> = ({ concept, userState, onBack, onUpdateProgress }) => {
  const [activeTab, setActiveTab] = useState<'learn' | 'quiz'>('learn');
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isTyping) return;

    const userMsg: Message = { role: 'user', text: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    try {
      const response = await getExplanation(concept.name, input, userState.level, userState.language);
      setMessages(prev => [...prev, { role: 'model', text: response || 'Sorry, I am having trouble connecting right now.' }]);
    } catch (err) {
      console.error(err);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col">
      <nav className="border-b border-slate-800 bg-slate-900/50 backdrop-blur sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <button 
            onClick={onBack}
            className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors font-medium"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
            Dashboard
          </button>
          
          <div className="flex bg-slate-800 p-1 rounded-lg">
            <button 
              onClick={() => setActiveTab('learn')}
              className={`px-6 py-1.5 rounded-md text-sm font-bold transition-all ${activeTab === 'learn' ? 'bg-sky-500 text-white shadow-lg' : 'text-slate-400 hover:text-slate-200'}`}
            >
              Simulation & Learn
            </button>
            <button 
              onClick={() => setActiveTab('quiz')}
              className={`px-6 py-1.5 rounded-md text-sm font-bold transition-all ${activeTab === 'quiz' ? 'bg-sky-500 text-white shadow-lg' : 'text-slate-400 hover:text-slate-200'}`}
            >
              Mastery Quiz
            </button>
          </div>

          <div className="text-right">
            <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest leading-none">Module</div>
            <div className="text-sm font-bold text-slate-200 leading-tight">{concept.name}</div>
          </div>
        </div>
      </nav>

      <main className="flex-1 overflow-hidden p-6 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-80px)]">
        {activeTab === 'learn' ? (
          <>
            <div className="lg:col-span-2 flex flex-col gap-6">
              <div className="flex-1">
                <SimulationEngine concept={concept} />
              </div>
              <div className="bg-slate-900/50 p-6 rounded-2xl border border-slate-800">
                <h3 className="text-lg font-bold text-slate-100 mb-2">Scientific Context</h3>
                <p className="text-slate-400 leading-relaxed text-sm">
                  {concept.description} Interactions in this simulation are rendered in real-time. Use the AI Tutor on the right to dive deeper into specifics for your academic level.
                </p>
              </div>
            </div>

            <div className="bg-slate-900 flex flex-col rounded-2xl border border-slate-800 overflow-hidden shadow-2xl">
              <div className="p-4 border-b border-slate-800 bg-slate-900/80">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                  <h3 className="font-bold text-slate-200">AI Tutor: ScienceViz</h3>
                </div>
                <p className="text-xs text-slate-500 mt-1">Adaptive {userState.level} Mode</p>
              </div>
              
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {messages.length === 0 && (
                  <div className="text-center py-12 px-6">
                    <div className="w-16 h-16 bg-sky-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
                       <svg className="w-8 h-8 text-sky-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" /></svg>
                    </div>
                    <p className="text-slate-400 text-sm">Ask any question about {concept.name}. I'll adapt my explanation to your learning level.</p>
                  </div>
                )}
                {messages.map((m, i) => (
                  <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[85%] p-3 rounded-2xl text-sm leading-relaxed ${
                      m.role === 'user' 
                        ? 'bg-sky-600 text-white rounded-br-none' 
                        : 'bg-slate-800 text-slate-200 rounded-bl-none border border-slate-700'
                    }`}>
                      {m.text}
                    </div>
                  </div>
                ))}
                {isTyping && (
                  <div className="flex justify-start">
                    <div className="bg-slate-800 p-4 rounded-2xl rounded-bl-none border border-slate-700">
                      <div className="flex gap-1">
                        <div className="w-1.5 h-1.5 bg-sky-400 rounded-full animate-bounce"></div>
                        <div className="w-1.5 h-1.5 bg-sky-400 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                        <div className="w-1.5 h-1.5 bg-sky-400 rounded-full animate-bounce [animation-delay:0.4s]"></div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <form onSubmit={handleSendMessage} className="p-4 bg-slate-900 border-t border-slate-800">
                <div className="relative">
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask something..."
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl py-3 pl-4 pr-12 text-sm text-slate-200 focus:outline-none focus:ring-2 focus:ring-sky-500 transition-all"
                  />
                  <button 
                    type="submit"
                    className="absolute right-2 top-2 p-1.5 bg-sky-600 hover:bg-sky-500 text-white rounded-lg transition-colors"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg>
                  </button>
                </div>
              </form>
            </div>
          </>
        ) : (
          <div className="col-span-1 lg:col-span-3 flex items-center justify-center p-6">
            <QuizModule 
              concept={concept} 
              userState={userState} 
              onComplete={(m) => {
                onUpdateProgress(concept.id, m);
                setActiveTab('learn');
              }} 
            />
          </div>
        )}
      </main>
    </div>
  );
};

export default ConceptView;
