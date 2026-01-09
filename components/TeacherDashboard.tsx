
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const MOCK_STATS = [
  { name: 'Biology', students: 45, avgMastery: 78, color: '#10b981' },
  { name: 'Chemistry', students: 38, avgMastery: 64, color: '#f59e0b' },
  { name: 'Physics', students: 52, avgMastery: 72, color: '#0ea5e9' },
];

const RECENT_ACTIVITY = [
  { id: 1, user: 'Ana Silva', action: 'Completed DNA Quiz', score: '95%', time: '2 mins ago' },
  { id: 2, user: 'Juan Perez', action: 'Started Photosynthesis', score: '-', time: '10 mins ago' },
  { id: 3, user: 'Beto Costa', action: 'Completed Atomic Structure', score: '82%', time: '45 mins ago' },
];

const TeacherDashboard: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  return (
    <div className="fixed inset-0 z-50 bg-slate-950 flex">
      <div className="w-64 bg-slate-900 border-r border-slate-800 p-6 hidden md:flex flex-col">
        <h2 className="text-xl font-bold text-white mb-8">Educator Hub</h2>
        <nav className="space-y-2">
          {['Overview', 'Class Analytics', 'Assignments', 'Content Builder', 'Settings'].map(item => (
            <button key={item} className={`w-full text-left px-4 py-2 rounded-lg text-sm font-semibold ${item === 'Overview' ? 'bg-sky-500/10 text-sky-400' : 'text-slate-400 hover:bg-slate-800'}`}>
              {item}
            </button>
          ))}
        </nav>
        <button onClick={onClose} className="mt-auto flex items-center gap-2 text-slate-400 hover:text-white transition-colors">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7 7-7" /></svg>
          Exit Dashboard
        </button>
      </div>

      <main className="flex-1 overflow-y-auto p-8">
        <div className="max-w-6xl mx-auto">
          <header className="flex justify-between items-center mb-10">
            <div>
              <h1 className="text-3xl font-bold text-white">Classroom Performance</h1>
              <p className="text-slate-400">Monitoring 135 students across 3 subjects</p>
            </div>
            <div className="flex gap-4">
              <button className="px-6 py-2 bg-sky-600 hover:bg-sky-500 text-white rounded-xl font-bold shadow-lg shadow-sky-900/20 transition-all">Export Reports</button>
              <button onClick={onClose} className="md:hidden p-2 text-slate-400"><svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg></button>
            </div>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            {MOCK_STATS.map(stat => (
              <div key={stat.name} className="bg-slate-900 border border-slate-800 p-6 rounded-2xl">
                <p className="text-slate-500 text-sm font-bold uppercase tracking-widest mb-1">{stat.name}</p>
                <div className="text-3xl font-bold text-white mb-4">{stat.avgMastery}% <span className="text-sm font-normal text-slate-400">avg. mastery</span></div>
                <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full" style={{ width: `${stat.avgMastery}%`, backgroundColor: stat.color }} />
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl">
              <h3 className="text-lg font-bold text-white mb-6">Mastery by Subject</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={MOCK_STATS}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                    <XAxis dataKey="name" stroke="#94a3b8" />
                    <YAxis stroke="#94a3b8" />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '12px', color: '#f8fafc' }}
                      itemStyle={{ color: '#38bdf8' }}
                    />
                    <Bar dataKey="avgMastery" radius={[4, 4, 0, 0]}>
                      {MOCK_STATS.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl">
              <h3 className="text-lg font-bold text-white mb-6">Real-time Student Activity</h3>
              <div className="space-y-4">
                {RECENT_ACTIVITY.map(item => (
                  <div key={item.id} className="flex items-center justify-between p-4 bg-slate-800/40 rounded-xl border border-slate-800 hover:border-slate-700 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-sky-500/20 text-sky-400 flex items-center justify-center rounded-full font-bold">
                        {item.user[0]}
                      </div>
                      <div>
                        <p className="text-white font-semibold text-sm">{item.user}</p>
                        <p className="text-slate-400 text-xs">{item.action}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-emerald-400 font-bold text-sm">{item.score}</p>
                      <p className="text-slate-500 text-[10px]">{item.time}</p>
                    </div>
                  </div>
                ))}
              </div>
              <button className="w-full mt-6 py-3 text-sm font-bold text-slate-400 hover:text-white border border-slate-800 rounded-xl transition-colors">
                View All Activity
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default TeacherDashboard;
