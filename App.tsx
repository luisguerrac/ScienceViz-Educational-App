
import React, { useState, useEffect } from 'react';
import { UserState, Concept, Level, Language } from './types';
import Dashboard from './components/Dashboard';
import ConceptView from './components/ConceptView';
import TeacherDashboard from './components/TeacherDashboard';

const App: React.FC = () => {
  const [userState, setUserState] = useState<UserState>(() => {
    const saved = localStorage.getItem('scienceviz_user');
    return saved ? JSON.parse(saved) : {
      level: 'High School',
      language: 'English',
      progress: {}
    };
  });

  const [selectedConcept, setSelectedConcept] = useState<Concept | null>(null);
  const [isTeacherView, setIsTeacherView] = useState(false);
  const [isConfigOpen, setIsConfigOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('scienceviz_user', JSON.stringify(userState));
  }, [userState]);

  const updateProgress = (conceptId: string, mastery: number) => {
    setUserState(prev => {
      const current = prev.progress[conceptId] || 0;
      return {
        ...prev,
        progress: {
          ...prev.progress,
          [conceptId]: Math.max(current, mastery)
        }
      };
    });
  };

  const setLevel = (level: Level) => setUserState(p => ({ ...p, level }));
  const setLanguage = (language: Language) => setUserState(p => ({ ...p, language }));

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200">
      {/* Navbar */}
      <nav className="h-20 border-b border-slate-900 bg-slate-950/80 backdrop-blur sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-tr from-sky-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-sky-500/20">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.642.316a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.823.362l-1.17.976a1 1 0 00.35 1.726l1.482.23a.85.85 0 00.81-.31l.369-.485a2 2 0 011.06-.773l2.479-.707a6 6 0 014.155.297l.642.316a6 6 0 004.155.297l2.479.707a2 2 0 001.06.773l.369.485a.85.85 0 00.81.31l1.482-.23a1 1 0 00.35-1.726l-1.17-.976zM9 9a3 3 0 100-6 3 3 0 000 6z" /></svg>
            </div>
            <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">ScienceViz</span>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-1 bg-slate-900 border border-slate-800 p-1 rounded-xl">
              <select 
                value={userState.language}
                onChange={(e) => setLanguage(e.target.value as Language)}
                className="bg-transparent border-none text-xs font-bold text-slate-400 hover:text-white focus:ring-0 cursor-pointer px-3"
              >
                <option value="English">EN</option>
                <option value="Spanish">ES</option>
                <option value="Portuguese">PT</option>
              </select>
              <div className="w-px h-4 bg-slate-800"></div>
              <button 
                onClick={() => setIsConfigOpen(true)}
                className="px-3 py-1 text-xs font-bold text-slate-400 hover:text-white uppercase tracking-wider"
              >
                {userState.level}
              </button>
            </div>
            
            <div className="w-8 h-8 rounded-full bg-slate-800 border border-slate-700 overflow-hidden">
               <img src="https://picsum.photos/32/32?random=1" alt="Avatar" />
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      {selectedConcept ? (
        <ConceptView 
          concept={selectedConcept} 
          userState={userState}
          onBack={() => setSelectedConcept(null)}
          onUpdateProgress={updateProgress}
        />
      ) : isTeacherView ? (
        <TeacherDashboard onClose={() => setIsTeacherView(false)} />
      ) : (
        <Dashboard 
          userState={userState} 
          onSelectConcept={setSelectedConcept}
          onOpenTeacher={() => setIsTeacherView(true)}
        />
      )}

      {/* Settings Modal */}
      {isConfigOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-6">
          <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm" onClick={() => setIsConfigOpen(false)}></div>
          <div className="relative bg-slate-900 border border-slate-800 p-8 rounded-3xl w-full max-w-md shadow-2xl">
            <h2 className="text-2xl font-bold text-white mb-6">Learning Preferences</h2>
            
            <div className="space-y-6">
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-3">Target Education Level</label>
                <div className="grid grid-cols-1 gap-2">
                  {(['Middle School', 'High School', 'University'] as Level[]).map(l => (
                    <button
                      key={l}
                      onClick={() => setLevel(l)}
                      className={`w-full py-3 px-4 rounded-xl text-left border-2 transition-all ${userState.level === l ? 'border-sky-500 bg-sky-500/10 text-white' : 'border-slate-800 hover:border-slate-700 text-slate-400'}`}
                    >
                      {l}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-3">Content Language</label>
                <div className="grid grid-cols-3 gap-2">
                  {(['English', 'Spanish', 'Portuguese'] as Language[]).map(lang => (
                    <button
                      key={lang}
                      onClick={() => setLanguage(lang)}
                      className={`py-2 px-1 rounded-xl text-center border-2 text-xs font-bold transition-all ${userState.language === lang ? 'border-sky-500 bg-sky-500/10 text-white' : 'border-slate-800 hover:border-slate-700 text-slate-400'}`}
                    >
                      {lang}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <button 
              onClick={() => setIsConfigOpen(false)}
              className="w-full mt-8 bg-sky-600 hover:bg-sky-500 py-4 rounded-2xl text-white font-bold transition-all shadow-lg shadow-sky-900/20"
            >
              Apply Settings
            </button>
          </div>
        </div>
      )}

      {/* Footer (Simplified) */}
      {!selectedConcept && !isTeacherView && (
        <footer className="py-12 border-t border-slate-900 text-center">
          <p className="text-slate-500 text-sm">© 2024 ScienceViz AI. Empowering students with interactive discovery.</p>
        </footer>
      )}
    </div>
  );
};

export default App;
