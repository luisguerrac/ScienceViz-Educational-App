
import React, { useState } from 'react';
import { CONCEPTS, UI_COLORS } from '../constants';
import { Concept, UserState, Subject } from '../types';

interface DashboardProps {
  userState: UserState;
  onSelectConcept: (concept: Concept) => void;
  onOpenTeacher: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ userState, onSelectConcept, onOpenTeacher }) => {
  const [filter, setFilter] = useState<Subject | 'All'>('All');

  const filtered = CONCEPTS.filter(c => filter === 'All' || c.subject === filter);

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <header className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="px-2 py-0.5 rounded bg-sky-500/20 text-sky-400 text-xs font-bold uppercase tracking-widest border border-sky-400/20">
              {userState.level}
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight">Explore the Universe</h1>
          <p className="text-slate-400 mt-2 text-lg">Select a visualization to begin your adaptive learning journey.</p>
        </div>
        
        <div className="flex items-center gap-4">
           <button 
            onClick={onOpenTeacher}
            className="px-6 py-2.5 rounded-xl border border-slate-700 bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold transition-all flex items-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
            Educator Panel
          </button>
        </div>
      </header>

      <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
        {['All', 'Biology', 'Chemistry', 'Physics'].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f as any)}
            className={`px-6 py-2 rounded-full font-medium transition-all ${
              filter === f 
                ? 'bg-white text-slate-900 shadow-lg' 
                : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((concept) => {
          const mastery = userState.progress[concept.id] || 0;
          return (
            <div 
              key={concept.id}
              onClick={() => onSelectConcept(concept)}
              className="group relative bg-slate-800/40 hover:bg-slate-800/60 border border-slate-700/50 hover:border-sky-500/50 rounded-3xl p-6 cursor-pointer transition-all duration-300 hover:-translate-y-1"
            >
              <div className="flex justify-between items-start mb-6">
                <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-tight ${UI_COLORS[concept.subject]}`}>
                  {concept.subject}
                </span>
                <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase tracking-tight ${UI_COLORS[concept.difficulty]}`}>
                  {concept.difficulty}
                </span>
              </div>
              
              <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-sky-400 transition-colors">
                {concept.name}
              </h3>
              
              <p className="text-slate-400 text-sm mb-8 line-clamp-2 leading-relaxed">
                {concept.description}
              </p>

              <div className="mt-auto pt-6 border-t border-slate-700/50">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">Mastery</span>
                  <span className="text-xs font-bold text-sky-400">{mastery}%</span>
                </div>
                <div className="h-1.5 w-full bg-slate-700 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-sky-500 transition-all duration-1000" 
                    style={{ width: `${mastery}%` }}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Dashboard;
