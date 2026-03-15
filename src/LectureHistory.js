import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Sparkles, ArrowLeft, Download, Users, Activity, 
  Search, Filter, BookOpen, CheckCircle2, TrendingUp, 
  Calendar, Zap, Target, AlertTriangle, Trash2, PlusCircle, X
} from 'lucide-react';
import { Link } from 'react-router-dom';

const LectureHistory = () => {
  const [realHistory, setRealHistory] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [showAddModal, setShowAddModal] = useState(false);
  const [newLecture, setNewLecture] = useState({ topic: "", engagement: 70, date: new Date().toISOString().split('T')[0] });

  const storageKey = 'teacher_lecture_history';

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (!saved || saved.length === 0) {
      const sampleData = [
        { id: 1, topic: "Introduction to Calculus", engagement: 88, date: "2026-03-15" },
        { id: 2, topic: "Vector Spaces & Matrices", engagement: 42, date: "2026-03-14" },
        { id: 3, topic: "Differential Equations", engagement: 75, date: "2026-03-12" },
        { id: 4, topic: "Integrals & Area", engagement: 91, date: "2026-03-10" },
        { id: 5, topic: "Probability Theory", engagement: 62, date: "2026-03-08" },
      ];
      saveData(sampleData);
    } else {
      setRealHistory(saved);
    }
  }, []);

  const saveData = (data) => {
    setRealHistory(data);
    localStorage.setItem(storageKey, JSON.stringify(data));
  };

  const addLecture = (e) => {
    e.preventDefault();
    if (!newLecture.topic || !newLecture.date) return;
    
    const lectureToAdd = {
      ...newLecture,
      id: Date.now(),
      engagement: parseInt(newLecture.engagement),
    };

    saveData([lectureToAdd, ...realHistory]);
    setNewLecture({ topic: "", engagement: 70, date: new Date().toISOString().split('T')[0] });
    setShowAddModal(false);
  };

  const deleteLecture = (id) => {
    if(window.confirm("Delete this session record?")){
        const updated = realHistory.filter(l => l.id !== id);
        saveData(updated);
    }
  };

  const totalLectures = realHistory.length;
  const avgFocus = totalLectures > 0 
    ? Math.round(realHistory.reduce((acc, curr) => acc + curr.engagement, 0) / totalLectures)
    : 0;

  const highEngagement = realHistory.filter(l => l.engagement >= 80).length;
  const steadyEngagement = realHistory.filter(l => l.engagement >= 50 && l.engagement < 80).length;
  const lowEngagement = realHistory.filter(l => l.engagement < 50).length;

  const filteredHistory = realHistory.filter(item => 
    item.topic.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#050505] text-slate-200 p-6 lg:p-10 font-sans relative">
      
      {/* HEADER */}
      <div className="mb-12 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-4">
          <Link to="/teacher-dashboard" className="p-3 bg-slate-900 rounded-2xl hover:bg-indigo-600 transition-all text-slate-400">
            <ArrowLeft size={20} />
          </Link>
          <h1 className="text-3xl font-black uppercase italic tracking-tighter text-white">Class Insights History</h1>
        </div>
        <div className="flex gap-3">
          <button onClick={() => setShowAddModal(true)} className="bg-[#00A878] text-white px-6 py-3 rounded-xl font-black text-[10px] uppercase shadow-lg hover:brightness-110 transition-all flex items-center gap-2">
             <PlusCircle size={16}/> Add Session
          </button>
          <button className="bg-white text-black px-6 py-3 rounded-xl font-black text-[10px] uppercase shadow-lg hover:bg-indigo-500 hover:text-white transition-all">
            <Download size={16} className="inline mr-2"/> Download CSV
          </button>
        </div>
      </div>

      {/* --- GIANT STAT CARDS --- */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
        
        {/* Total Lectures */}
        <motion.div whileHover={{ scale: 1.02 }} className="bg-[#6366F1] p-12 rounded-[3rem] relative overflow-hidden shadow-2xl min-h-[300px] flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <p className="text-xl font-black text-white/90 uppercase italic tracking-tighter leading-none">Total<br/>Lectures</p>
            <BookOpen size={40} className="text-white/20" />
          </div>
          <p className="text-9xl font-black text-white tracking-tighter drop-shadow-[0_0_30px_rgba(255,255,255,0.3)]">{totalLectures}</p>
        </motion.div>

        {/* Global Focus */}
        <motion.div whileHover={{ scale: 1.02 }} className="bg-[#00A878] p-12 rounded-[3rem] relative overflow-hidden shadow-2xl min-h-[300px] flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <p className="text-xl font-black text-white/90 uppercase italic tracking-tighter leading-none">Global Focus<br/>Aggregate</p>
            <Zap size={40} className="text-white/20" />
          </div>
          <p className="text-9xl font-black text-white tracking-tighter drop-shadow-[0_0_30px_rgba(255,255,255,0.3)]">{avgFocus}%</p>
        </motion.div>

        {/* Health Status */}
        <motion.div whileHover={{ scale: 1.02 }} className={`${avgFocus > 70 ? 'bg-[#00A878]' : 'bg-[#FF0040]'} p-12 rounded-[3rem] relative overflow-hidden shadow-2xl min-h-[300px] flex flex-col justify-between`}>
          <div className="flex justify-between items-start">
            <p className="text-xl font-black text-white/90 uppercase italic tracking-tighter leading-none">Class Health<br/>Status</p>
            {avgFocus > 70 ? <CheckCircle2 size={40} className="text-white/20" /> : <AlertTriangle size={40} className="text-white/20" />}
          </div>
          <p className="text-6xl font-black text-white leading-[0.85] uppercase italic tracking-tighter drop-shadow-[0_0_20px_rgba(255,255,255,0.2)]">
            {avgFocus > 70 ? 'Excellent' : 'Needs Review'}
          </p>
        </motion.div>
      </div>

      {/* --- PERFORMANCE STREAM --- */}
      <div className="bg-[#0A0A0A] p-10 rounded-[3rem] border border-white/5 shadow-2xl mb-12">
        <h3 className="font-black italic uppercase text-slate-500 tracking-tighter mb-10 flex items-center gap-2">
            <TrendingUp size={20} className="text-indigo-500" /> Aggregate Performance Stream
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {[
            { label: 'High Focus', count: highEngagement, color: 'emerald' },
            { label: 'Steady Focus', count: steadyEngagement, color: 'indigo' },
            { label: 'Risk Sessions', count: lowEngagement, color: 'rose' },
          ].map((tier, i) => (
            <div key={i} className="space-y-3">
               <div className="flex justify-between text-[10px] font-black uppercase tracking-widest">
                  <span className={`text-${tier.color}-500`}>{tier.label}</span>
                  <span className="text-white">{tier.count} Sessions</span>
               </div>
               <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                  <motion.div initial={{ width: 0 }} animate={{ width: `${totalLectures > 0 ? (tier.count / totalLectures) * 100 : 0}%` }} className={`h-full bg-${tier.color}-500`} />
               </div>
            </div>
          ))}
        </div>
      </div>

      {/* --- LOG DATABASE --- */}
      <div className="bg-[#0A0A0A] rounded-[3rem] border border-white/5 overflow-hidden">
        <div className="p-8 border-b border-white/5 flex justify-between items-center">
          <h3 className="font-black italic uppercase text-slate-500 tracking-tighter">Lecture Log Database</h3>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-600" size={14} />
            <input value={searchTerm} onChange={e => setSearchTerm(e.target.value)} placeholder="Filter by topic..." className="bg-black/40 border border-white/5 rounded-xl pl-10 pr-4 py-2 text-xs focus:border-indigo-500 outline-none w-64 text-white" />
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="text-[10px] font-black text-slate-700 uppercase tracking-widest border-b border-white/5">
                <th className="px-8 py-6">Date</th>
                <th className="px-8 py-6">Topic</th>
                <th className="px-8 py-6 text-center">Engagement</th>
                <th className="px-8 py-6 text-right">Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredHistory.map((lecture) => (
                <tr key={lecture.id} className="border-b border-white/5 hover:bg-white/[0.02] transition-all group">
                  <td className="px-8 py-6 text-xs text-slate-500 font-bold">{lecture.date}</td>
                  <td className="px-8 py-6 text-sm font-black text-white uppercase tracking-tight">{lecture.topic}</td>
                  <td className="px-8 py-6">
                    <div className="flex items-center justify-center gap-3">
                       <div className="w-32 h-1.5 bg-white/5 rounded-full overflow-hidden">
                          <div className={`h-full ${lecture.engagement > 70 ? 'bg-[#00A878]' : 'bg-[#6366F1]'}`} style={{ width: `${lecture.engagement}%` }} />
                       </div>
                       <span className="text-[10px] font-black text-white">{lecture.engagement}%</span>
                    </div>
                  </td>
                  <td className="px-8 py-6 text-right">
                    <button onClick={() => deleteLecture(lecture.id)} className="text-rose-600 hover:text-rose-400 p-2 opacity-0 group-hover:opacity-100 transition-all">
                        <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* --- ADD MODAL --- */}
      <AnimatePresence>
        {showAddModal && (
          <div className="fixed inset-0 z-[200] bg-black/90 backdrop-blur-xl flex items-center justify-center p-6">
            <motion.form initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 20, opacity: 0 }} onSubmit={addLecture} className="bg-slate-900 p-10 rounded-[3rem] border border-white/10 max-w-lg w-full shadow-3xl space-y-8 relative">
                <button type="button" onClick={() => setShowAddModal(false)} className="absolute top-8 right-8 text-slate-500 hover:text-white"><X size={24}/></button>
                <h3 className="text-3xl font-black text-white italic uppercase tracking-tighter">Add Manual Record</h3>
                <div className="space-y-4">
                    <input value={newLecture.topic} onChange={e => setNewLecture({...newLecture, topic: e.target.value})} placeholder="Topic Title" className="w-full bg-black/50 border border-white/5 rounded-2xl px-6 py-4 text-white focus:border-indigo-500 outline-none" required />
                    <div className="grid grid-cols-2 gap-4">
                        <input type="number" min="0" max="100" value={newLecture.engagement} onChange={e => setNewLecture({...newLecture, engagement: e.target.value})} placeholder="Engagement %" className="bg-black/50 border border-white/5 rounded-2xl px-6 py-4 text-white focus:border-indigo-500 outline-none" required />
                        <input type="date" value={newLecture.date} onChange={e => setNewLecture({...newLecture, date: e.target.value})} className="bg-black/50 border border-white/5 rounded-2xl px-6 py-4 text-white focus:border-indigo-500 outline-none" required />
                    </div>
                </div>
                <button type="submit" className="w-full py-5 bg-[#00A878] text-white font-black uppercase tracking-widest rounded-2xl shadow-xl hover:brightness-110">Save to History</button>
            </motion.form>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default LectureHistory;