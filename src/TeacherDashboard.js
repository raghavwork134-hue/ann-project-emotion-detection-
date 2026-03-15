import React, { useState, useEffect } from 'react';
import { 
  PieChart, Pie, Cell, Tooltip, ResponsiveContainer, 
  XAxis, YAxis, CartesianGrid, AreaChart, Area
} from 'recharts';
import { 
  Users, Activity, Brain, Clock, AlertCircle, 
  Zap, BellRing, ChevronRight, LayoutDashboard, Search, X, Sparkles, Lightbulb, MessageSquare, LogOut, CheckCircle2, TrendingUp
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const TeacherDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedStudent, setSelectedStudent] = useState(null);

  // --- DATA SEPARATION LOGIC ---
  const handleEndSession = () => {
    const storageKey = 'teacher_lecture_history';
    const lectureHistory = JSON.parse(localStorage.getItem(storageKey)) || [];
    
    const newEntry = {
      id: Date.now(),
      topic: "Maths Lecture #12: Calculus Basics",
      engagement: 70, 
      date: new Date().toLocaleDateString(),
      totalStudents: 40,
      interventions: 14
    };

    const updatedHistory = [newEntry, ...lectureHistory].slice(0, 10);
    localStorage.setItem(storageKey, JSON.stringify(updatedHistory));
    alert("Lecture Session Ended. Data saved to Class Insights.");
  };

  // --- MOCK DATA ---
  const classMoodData = [
    { name: 'Focused', value: 45, color: '#6366F1' },
    { name: 'Engaged', value: 25, color: '#10B981' },
    { name: 'Confused', value: 12, color: '#3B82F6' },
    { name: 'Frustrated', value: 8, color: '#EF4444' },
    { name: 'Curious', value: 10, color: '#F59E0B' },
  ];

  const timelineData = [
    { time: '0m', Focused: 80, Confused: 10 },
    { time: '20m', Focused: 60, Confused: 30 },
    { time: '40m', Focused: 65, Confused: 25 },
    { time: '60m', Focused: 85, Confused: 10 },
  ];

  const atRiskStudents = [
    { id: 1, name: "Arjun Mehta", status: "Confused", focus: "42%", timeInState: "5m", aiInsight: "Struggling with 'Recursive Depth'.", pedagogy: "Provide visual tree diagrams." },
    { id: 2, name: "Sanya Dua", status: "Bored", focus: "31%", timeInState: "8m", aiInsight: "Completed basic MCQ ahead of class.", pedagogy: "Assign Bonus Challenge." },
    { id: 3, name: "Ishaan Khan", status: "Frustrated", focus: "38%", timeInState: "3m", aiInsight: "Technical friction detected.", pedagogy: "Send quick 1-on-1 prompt." },
  ];

  return (
    <div className="min-h-screen bg-[#050505] text-slate-200 p-6 lg:p-10 font-sans relative">
      
      {/* --- HEADER --- */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-12 gap-6">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-slate-900 rounded-2xl border border-white/5 shadow-xl">
            <LayoutDashboard className="w-8 h-8 text-indigo-500" />
          </div>
          <div>
            <h1 className="text-3xl font-black uppercase italic tracking-tighter text-white">Prof. Dashboard</h1>
            <p className="text-slate-500 font-bold text-[10px] tracking-widest uppercase">Live Pulse: Maths Lecture #12</p>
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input type="text" placeholder="Search student..." className="bg-slate-900 border border-white/5 rounded-xl pl-10 pr-4 py-3 text-xs focus:border-indigo-500 outline-none w-64 transition-all text-white" />
          </div>
          <button className="px-6 py-3 bg-rose-600/10 hover:bg-rose-600/20 text-rose-500 font-black text-[10px] rounded-xl border border-rose-500/30 transition-all flex items-center gap-2 uppercase tracking-widest">
            <BellRing size={14} /> Nudge All
          </button>
          <button onClick={handleEndSession} className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-black text-[10px] rounded-xl shadow-lg transition-all uppercase tracking-widest">
            End Session
          </button>
        </div>
      </div>

      {/* --- VIBRANT HERO STAT CARDS (FULLY COLORED) --- */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
        
        {/* Total Enrolled */}
        <motion.div whileHover={{ scale: 1.02 }} className="bg-[#6366F1] p-10 rounded-[3rem] relative overflow-hidden shadow-2xl min-h-[280px] flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <p className="text-xl font-black text-white/90 uppercase italic tracking-tighter leading-none">Total<br/>Enrolled</p>
            <Users size={40} className="text-white/20" />
          </div>
          <p className="text-8xl font-black text-white tracking-tighter drop-shadow-[0_0_30px_rgba(255,255,255,0.3)]">40</p>
        </motion.div>

        {/* Avg Focus */}
        <motion.div whileHover={{ scale: 1.02 }} className="bg-[#8B5CF6] p-10 rounded-[3rem] relative overflow-hidden shadow-2xl min-h-[280px] flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <p className="text-xl font-black text-white/90 uppercase italic tracking-tighter leading-none">Avg.<br/>Focus</p>
            <Activity size={40} className="text-white/20" />
          </div>
          <p className="text-8xl font-black text-white tracking-tighter drop-shadow-[0_0_30px_rgba(255,255,255,0.3)]">70%</p>
        </motion.div>

        {/* Interventions */}
        <motion.div whileHover={{ scale: 1.02 }} className="bg-[#EC4899] p-10 rounded-[3rem] relative overflow-hidden shadow-2xl min-h-[280px] flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <p className="text-xl font-black text-white/90 uppercase italic tracking-tighter leading-none">Global<br/>Actions</p>
            <Zap size={40} className="text-white/20" />
          </div>
          <p className="text-8xl font-black text-white tracking-tighter drop-shadow-[0_0_30px_rgba(255,255,255,0.3)]">14</p>
        </motion.div>

        {/* At Risk */}
        <motion.div whileHover={{ scale: 1.02 }} className="bg-[#F97316] p-10 rounded-[3rem] relative overflow-hidden shadow-2xl min-h-[280px] flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <p className="text-xl font-black text-white/90 uppercase italic tracking-tighter leading-none">At Risk<br/>Students</p>
            <AlertCircle size={40} className="text-white/20" />
          </div>
          <p className="text-8xl font-black text-white tracking-tighter drop-shadow-[0_0_30px_rgba(255,255,255,0.3)]">03</p>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* --- MOOD DISTRIBUTION --- */}
        <div className="lg:col-span-1 bg-slate-900/40 backdrop-blur-xl p-8 rounded-[3rem] border border-white/5 shadow-2xl">
          <h3 className="font-black italic uppercase text-indigo-400 tracking-tighter mb-8 flex items-center gap-2">
            <TrendingUp size={18} /> Class Sentiment
          </h3>
          <div className="w-full" style={{ height: '300px', minHeight: '300px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={classMoodData} cx="50%" cy="50%" innerRadius={70} outerRadius={100} paddingAngle={5} dataKey="value" stroke="none">
                  {classMoodData.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', border: 'none', borderRadius: '12px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 gap-3 mt-6">
            {classMoodData.map((emo) => (
              <div key={emo.name} className="flex items-center gap-2 bg-black/20 p-3 rounded-2xl border border-white/5">
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: emo.color }} />
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">
                  {emo.name} <span className="text-white ml-1">{emo.value}%</span>
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* --- TIMELINE --- */}
        <div className="lg:col-span-2 bg-slate-900/40 backdrop-blur-xl p-8 rounded-[3rem] border border-white/5 shadow-2xl">
          <div className="flex justify-between items-center mb-10">
            <h3 className="font-black italic uppercase text-indigo-400 tracking-tighter">Attention Heatmap</h3>
            <div className="text-[10px] bg-indigo-600/20 text-indigo-400 px-4 py-2 rounded-full font-black uppercase tracking-widest">Live Feed</div>
          </div>
          <div className="w-full" style={{ height: '350px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={timelineData}>
                <defs>
                  <linearGradient id="colorFocus" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366F1" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#6366F1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
                <XAxis dataKey="time" stroke="#475569" fontSize={10} axisLine={false} tickLine={false} />
                <YAxis stroke="#475569" fontSize={10} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', border: 'none', borderRadius: '12px' }} />
                <Area type="monotone" dataKey="Focused" stroke="#6366F1" fillOpacity={1} fill="url(#colorFocus)" strokeWidth={4} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* --- AT RISK MONITOR --- */}
        <div className="lg:col-span-3 bg-slate-900/40 p-10 rounded-[3rem] border border-white/5 shadow-2xl mt-8">
          <h3 className="font-black italic uppercase text-rose-500 tracking-tighter mb-10">Support Required</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {atRiskStudents.map((student) => (
              <div key={student.id} className="bg-black/40 p-8 rounded-[2.5rem] border border-rose-500/20 group hover:border-rose-500/50 transition-all relative">
                <div className="flex justify-between items-start mb-6">
                  <div className="w-16 h-16 bg-slate-800 rounded-3xl flex items-center justify-center font-black text-indigo-400 text-2xl border border-white/5 shadow-xl">
                    {student.name.charAt(0)}
                  </div>
                  <div className="text-[9px] bg-rose-600/20 text-rose-600 px-3 py-1.5 rounded-lg font-black uppercase tracking-widest">
                    {student.status}
                  </div>
                </div>
                <p className="text-2xl font-black text-white mb-2">{student.name}</p>
                <div className="flex items-center gap-6 text-[10px] font-black text-slate-500 uppercase tracking-widest mb-8">
                  <span className="flex items-center gap-2"><Activity size={14}/> {student.focus}</span>
                  <span className="flex items-center gap-2"><Clock size={14}/> {student.timeInState}</span>
                </div>
                <button onClick={() => setSelectedStudent(student)} className="w-full py-4 bg-indigo-600 hover:bg-indigo-500 text-white text-[10px] font-black uppercase rounded-2xl transition-all tracking-[0.2em]">Assist Now</button>
              </div>
            ))}
            <div className="bg-white/5 rounded-[2.5rem] border border-dashed border-white/10 flex flex-col items-center justify-center cursor-pointer hover:bg-white/10 transition-all text-slate-500">
               <ChevronRight size={48} />
               <p className="text-[10px] font-black uppercase mt-4">Full Roster</p>
            </div>
          </div>
        </div>
      </div>

      {/* --- AI ASSIST MODAL --- */}
      <AnimatePresence>
        {selectedStudent && (
          <div className="fixed inset-0 z-[150] flex items-center justify-center p-6 bg-slate-950/80 backdrop-blur-xl">
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} className="bg-slate-900 border border-white/10 p-10 rounded-[3.5rem] max-w-lg w-full shadow-3xl relative">
              <button onClick={() => setSelectedStudent(null)} className="absolute top-8 right-8 text-slate-500 hover:text-white transition-all p-2 bg-slate-800 rounded-full"><X size={24} /></button>
              <div className="flex items-center gap-6 mb-10">
                <div className="w-20 h-20 bg-slate-800 rounded-[2rem] flex items-center justify-center font-black text-indigo-400 text-4xl border border-white/5">{selectedStudent.name.charAt(0)}</div>
                <div>
                  <h3 className="text-3xl font-black text-white tracking-tighter uppercase italic">{selectedStudent.name}</h3>
                  <div className="flex gap-3 mt-2">
                    <span className="text-[10px] bg-rose-600/20 text-rose-500 px-3 py-1 rounded-full font-black uppercase tracking-widest">Risk Level: High</span>
                    <span className="text-[10px] bg-slate-800 text-slate-400 px-3 py-1 rounded-full font-black uppercase tracking-widest">{selectedStudent.focus} Focus</span>
                  </div>
                </div>
              </div>
              <div className="space-y-6">
                <div className="bg-indigo-600/10 p-6 rounded-[2rem] border border-indigo-500/20">
                  <p className="text-[10px] font-black text-indigo-400 uppercase mb-3 flex items-center gap-2"><Sparkles size={14}/> AI Cognitive Insight</p>
                  <p className="text-sm text-slate-200 leading-relaxed italic font-medium">"{selectedStudent.aiInsight}"</p>
                </div>
                <div className="bg-emerald-600/10 p-6 rounded-[2rem] border border-emerald-500/20">
                  <p className="text-[10px] font-black text-emerald-400 uppercase mb-3 flex items-center gap-2"><Lightbulb size={14}/> Strategy</p>
                  <p className="text-sm text-slate-200 leading-relaxed italic font-medium">{selectedStudent.pedagogy}</p>
                </div>
                <div className="pt-6 flex gap-4">
                   <button onClick={() => setSelectedStudent(null)} className="flex-1 py-5 bg-indigo-600 hover:bg-indigo-500 text-white font-black text-[10px] uppercase rounded-3xl transition-all flex items-center justify-center gap-2 tracking-[0.2em]"><MessageSquare size={16}/> Message</button>
                   <button className="flex-1 py-5 bg-slate-800 hover:bg-slate-700 text-slate-300 font-black text-[10px] uppercase rounded-3xl transition-all border border-white/5 flex items-center justify-center gap-2 tracking-[0.2em]"><Zap size={16}/> Resources</button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default TeacherDashboard;