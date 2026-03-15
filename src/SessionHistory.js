import React, { useState, useEffect } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { History, Calendar, TrendingUp, User, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

const SessionHistory = ({ role }) => {
  const [sessions, setSessions] = useState([]);

  useEffect(() => {
    // SECURITY: Only load student data here
    const savedSessions = JSON.parse(localStorage.getItem('sessions')) || [];
    setSessions(savedSessions);
  }, []);

  return (
    <div className="p-8 max-w-6xl mx-auto min-h-screen text-slate-200 bg-[#020617]">
      
      {/* HEADER */}
      <div className="flex justify-between items-center mb-10">
        <div className="flex items-center gap-4">
          <Link to="/student-dashboard" className="p-3 bg-slate-900 rounded-2xl hover:bg-indigo-600 transition-all text-slate-400 hover:text-white">
            <ArrowLeft size={20} />
          </Link>
          <div>
            <h2 className="text-4xl font-black uppercase italic tracking-tighter text-white">
              My Study Logs
            </h2>
            <p className="text-indigo-500 text-[10px] font-black uppercase tracking-[0.2em]">
              Personal Focus & Engagement History
            </p>
          </div>
        </div>
        <div className="bg-slate-900 px-6 py-2 rounded-2xl border border-white/5 text-center">
          <p className="text-[10px] font-black text-slate-500 uppercase">Sessions</p>
          <p className="text-xl font-black text-white">{sessions.length}</p>
        </div>
      </div>

      {sessions.length > 0 ? (
        <>
          {/* GRAPH SECTION */}
          <div className="bg-slate-900/50 p-8 rounded-[3rem] border border-white/5 shadow-2xl mb-10">
            <h3 className="text-sm font-black uppercase text-slate-400 mb-6 flex items-center gap-2">
              <TrendingUp className="text-indigo-400" size={18} /> Engagement Trend
            </h3>
            <div className="w-full h-72" style={{ height: 300, minHeight: 300 }}>
              <ResponsiveContainer width="100%" height="100%" debounce={50}>
                <AreaChart data={[...sessions].reverse()}>
                  <defs>
                    <linearGradient id="colorStudent" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366F1" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#6366F1" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
                  <XAxis dataKey="date" stroke="#475569" fontSize={10} axisLine={false} tickLine={false} />
                  <YAxis stroke="#475569" fontSize={10} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ backgroundColor: '#0f172a', border: 'none', borderRadius: '12px' }} />
                  <Area type="monotone" dataKey="engagement" stroke="#6366F1" fillOpacity={1} fill="url(#colorStudent)" strokeWidth={4} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* LIST SECTION */}
          <div className="space-y-4">
            {sessions.map((s) => (
              <div key={s.id} className="bg-slate-900/40 p-6 rounded-[2rem] border border-white/5 flex justify-between items-center hover:border-indigo-500/30 transition-all group">
                <div className="flex items-center gap-6">
                  <div className="bg-indigo-600/10 p-4 rounded-2xl text-indigo-400">
                    <Calendar size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg text-white group-hover:text-indigo-400 transition-colors">{s.topic}</h4>
                    <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest mt-1">{s.date}</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-black text-white">{s.engagement}%</div>
                  <div className="text-[10px] font-black text-indigo-500 uppercase tracking-widest">Focus Level</div>
                </div>
              </div>
            ))}
          </div>
        </>
      ) : (
        <div className="text-center py-20 bg-slate-900/20 rounded-[3rem] border border-dashed border-white/5">
          <p className="text-slate-500 font-black uppercase tracking-widest">No study sessions recorded yet.</p>
        </div>
      )}
    </div>
  );
};

export default SessionHistory;