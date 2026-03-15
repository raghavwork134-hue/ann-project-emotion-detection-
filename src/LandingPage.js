import React, { useState, useEffect } from 'react'; // Added useEffect
import { motion, AnimatePresence } from 'framer-motion';
import { 
  BookOpen, Users, ShieldCheck, Lock, X, BrainCircuit, 
  Target, EyeOff, Twitter, Linkedin, Github, Instagram, 
  Globe, ChevronRight 
} from 'lucide-react';

const LandingPage = ({ onLogin }) => {
  const [showModal, setShowModal] = useState(false);
  const [selectedRole, setSelectedRole] = useState(null);
  const [activeSection, setActiveSection] = useState('home'); // Track active section

  // Scroll Spy Logic: Detect which section is in view
  useEffect(() => {
    const sections = ['home', 'about', 'steps', 'benefits', 'privacy'];
    
    const observerOptions = {
      root: null,
      rootMargin: '-40% 0px -40% 0px', // Detects when section is in middle of screen
      threshold: 0
    };

    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    sections.forEach((sectionId) => {
      const element = document.getElementById(sectionId);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  const openLogin = (role) => {
    setSelectedRole(role);
    setShowModal(true);
  };

  const fadeIn = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  // Helper component for Nav Links to keep code clean
  const NavLink = ({ id, label }) => (
    <button 
      onClick={() => scrollToSection(id)} 
      className={`transition-all duration-300 font-bold relative pb-1 ${
        activeSection === id ? 'text-blue-400' : 'text-slate-400 hover:text-blue-300'
      }`}
    >
      {label}
      {/* Animated Underline for Active Section */}
      {activeSection === id && (
        <motion.div 
          layoutId="activeNav"
          className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-500"
          initial={false}
        />
      )}
    </button>
  );

  return (
    <div className="bg-slate-900 text-white min-h-screen font-sans selection:bg-blue-500/30">
      
      {/* 1. NAVBAR */}
      <nav className="fixed top-0 w-full z-50 bg-slate-900/90 backdrop-blur-lg border-b border-slate-800 px-8 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => scrollToSection('home')}>
          <BrainCircuit className="text-blue-500 w-8 h-8" />
          <span className="text-xl font-black tracking-tighter italic uppercase">CogniSync AI</span>
        </div>
        
        {/* Updated Navigation Links with Active Highlighting */}
        <div className="hidden lg:flex items-center gap-8 text-sm">
          <NavLink id="about" label="About" />
          <NavLink id="steps" label="Steps" />
          <NavLink id="benefits" label="Benefits" />
          <NavLink id="privacy" label="Privacy" />
        </div>

        <button 
          onClick={() => openLogin('student')} 
          className="bg-blue-600 hover:bg-blue-500 px-6 py-2 rounded-full text-xs font-bold transition shadow-lg shadow-blue-500/20"
        >
          Get Started
        </button>
      </nav>

      {/* 2. HERO SECTION */}
      <section id="home" className="pt-48 pb-20 px-6 text-center max-w-5xl mx-auto">
        <motion.div initial="hidden" animate="visible" variants={fadeIn}>
          <div className="bg-blue-500/10 text-blue-400 px-4 py-1.5 rounded-full text-sm font-bold mb-8 border border-blue-500/20 inline-flex items-center gap-2">
            <ShieldCheck size={16} /> Privacy-First Learning Ecosystem
          </div>
          <h1 className="text-5xl md:text-7xl font-black mb-6 leading-tight tracking-tight uppercase">
            Unlock Your Learning Potential with <span className="text-blue-500">Emotion AI</span>
          </h1>
          <p className="text-slate-400 text-xl max-w-2xl mx-auto leading-relaxed italic">
            "The first adaptive learning platform that reads the room, even when you are alone."
          </p>
        </motion.div>
      </section>

      {/* 3. ABOUT US SECTION */}
      <section id="about" className="py-24 bg-slate-800/20 px-6 border-y border-slate-800">
        <motion.div whileInView="visible" initial="hidden" viewport={{ once: true }} variants={fadeIn} className="max-w-4xl mx-auto text-center">
          <h2 className="text-blue-500 font-bold uppercase tracking-[0.3em] mb-4 text-xs">Our Organization</h2>
          <h3 className="text-4xl font-black mb-8 uppercase tracking-tighter italic">Bridging the Gap Between Logic and Emotion</h3>
          <p className="text-slate-400 text-lg leading-relaxed mb-6">
            CogniSync AI was founded on a simple realization: **Online education is broken.** While digital content is growing, the human connection is dying. Students often struggle in silence, and teachers are left guessing if their message is actually landing.
          </p>
          <p className="text-slate-400 text-lg leading-relaxed">
            Our organization is dedicated to creating neuro-adaptive tools. We don't just build dashboards; we build "Empathetic Interfaces." Why do we need it? Because learning isn't just a transfer of data—it's an emotional journey that deserves real-time support.
          </p>
        </motion.div>
      </section>

      {/* 4. STEPS SECTION */}
      <section id="steps" className="py-24 px-6 max-w-6xl mx-auto text-center">
        <h2 className="text-4xl font-black text-center mb-16 uppercase italic text-blue-500 tracking-widest">Getting Started</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {[
            { n: "01", t: "Join Portal", d: "Choose between Student or Teacher mode and login with your account." },
            { n: "02", t: "Sync AI", d: "Allow camera access for our on-device neural network to calibrate live." },
            { n: "03", t: "Learn/Teach", d: "Start your video session. The AI will monitor engagement and confusion live." },
            { n: "04", t: "Review Data", d: "Save your session to generate a detailed mood-map of the journey." }
          ].map((step, i) => (
            <motion.div key={i} whileHover={{ y: -10 }} className="p-8 bg-slate-800/40 rounded-3xl border border-slate-700">
              <span className="text-4xl font-black text-slate-700 block mb-4 italic">{step.n}</span>
              <h4 className="font-bold text-white mb-2 uppercase text-sm">{step.t}</h4>
              <p className="text-slate-400 text-xs leading-relaxed">{step.d}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 5. BENEFITS SECTION */}
      <section id="benefits" className="py-24 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <motion.div whileInView="visible" initial="hidden" variants={fadeIn}>
            <h3 className="text-2xl font-bold mb-8 text-blue-400 flex items-center gap-3 underline decoration-blue-500/30 underline-offset-8">How it Helps the Student</h3>
            <div className="space-y-4">
              {[
                "Real-Time 'Confusion' Support: Pause & Hint logic.",
                "Burnout Prevention: Motivational Brain Breaks.",
                "Personal Growth Records: Session Mood-Maps.",
                "Safe, Non-Judgmental Private Learning Environment."
              ].map((text, i) => <div key={i} className="flex items-start gap-3 bg-slate-800/40 p-4 rounded-xl border border-slate-700"><ChevronRight className="text-blue-500 mt-1" size={16}/> <p className="text-slate-300 font-medium text-sm">{text}</p></div>)}
            </div>
          </motion.div>
          <motion.div whileInView="visible" initial="hidden" variants={fadeIn}>
            <h3 className="text-2xl font-bold mb-8 text-indigo-400 flex items-center gap-3 underline decoration-indigo-500/30 underline-offset-8">How it Helps the Teacher</h3>
            <div className="space-y-4">
              {[
                "Class Engagement Heatmap: Detailed confusion tracking.",
                "Identifying At-Risk Students: Flagging sadness trends.",
                "Lesson Optimization: Data-driven curriculum fixes.",
                "Standardized Feedback: Objective data for administrators."
              ].map((text, i) => <div key={i} className="flex items-start gap-3 bg-slate-800/40 p-4 rounded-xl border border-slate-700"><ChevronRight className="text-indigo-500 mt-1" size={16}/> <p className="text-slate-300 font-medium text-sm">{text}</p></div>)}
            </div>
          </motion.div>
        </div>
      </section>

      {/* 6. PRIVACY PROMISE */}
      <section id="privacy" className="py-24 bg-blue-600/5 px-6">
        <div className="max-w-5xl mx-auto">
          <motion.div whileInView="visible" initial="hidden" viewport={{ once: true }} variants={fadeIn} className="text-center mb-16">
            <h2 className="text-4xl font-black mb-4 tracking-tight uppercase">"Your Face, Your Privacy. Period."</h2>
            <p className="text-slate-400 text-lg">We built CogniSync with a Privacy-First architecture.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { i: <ShieldCheck />, t: "100% On-Device Processing", d: "Our AI 'sees' using your computer's power. We never stream, record, or upload your video feed to any server." },
              { i: <EyeOff />, t: "No Video Storage", d: "Once an emotion is detected, the image is instantly discarded. We do not store photos or videos of you." },
              { i: <Target />, t: "Transparent Data", d: "We only save metadata results so you and your teacher can improve the learning experience." },
              { i: <Lock />, t: "You Are In Control", d: "You can turn the camera off at any time. The AI is here to support you only when you want it to." }
            ].map((p, i) => (
              <motion.div key={i} whileHover={{ y: -5 }} className="bg-slate-800 p-8 rounded-3xl border border-slate-700 flex gap-6">
                <div className="p-4 bg-slate-900 rounded-2xl h-fit text-blue-500">{p.i}</div>
                <div>
                  <h4 className="font-bold text-xl mb-2 text-white">{p.t}</h4>
                  <p className="text-slate-400 text-sm leading-relaxed">{p.d}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. PORTAL TRIGGERS */}
      <section id="portals" className="py-24 px-6 max-w-6xl mx-auto text-center">
        <h2 className="text-4xl font-black mb-16 uppercase tracking-tight italic text-white">Choose Your Path</h2>
        <div className="flex flex-col md:flex-row gap-8">
          
          <motion.div 
            whileInView="visible" initial="hidden" viewport={{ once: true }} variants={fadeIn}
            className="flex-1 bg-slate-800/50 p-10 rounded-[2.5rem] border border-slate-700 hover:border-blue-500 transition-all shadow-2xl group flex flex-col items-center"
          >
            <BookOpen className="w-16 h-16 text-blue-400 mb-8 group-hover:scale-110 transition-transform" />
            <h3 className="text-2xl font-bold mb-4 uppercase tracking-tighter">Student Portal</h3>
            <p className="text-slate-400 mb-10 text-lg italic font-medium">
              "I want to learn better and get real-time help when I'm stuck."
            </p>
            <button 
              onClick={() => openLogin('student')} 
              className="w-full py-4 bg-blue-600 hover:bg-blue-500 text-white font-black rounded-2xl transition shadow-lg active:scale-95"
            >
              START LEARNING
            </button>
          </motion.div>

          <motion.div 
            whileInView="visible" initial="hidden" viewport={{ once: true }} variants={fadeIn}
            className="flex-1 bg-slate-800/50 p-10 rounded-[2.5rem] border border-slate-700 hover:border-indigo-500 transition-all shadow-2xl group flex flex-col items-center"
          >
            <Users className="w-16 h-16 text-indigo-400 mb-8 group-hover:scale-110 transition-transform" />
            <h3 className="text-2xl font-bold mb-4 uppercase tracking-tighter">Teacher Portal</h3>
            <p className="text-slate-400 mb-10 text-lg italic font-medium">
              "I want to track class engagement and optimize my teaching."
            </p>
            <button 
              onClick={() => openLogin('teacher')} 
              className="w-full py-4 bg-indigo-600 hover:bg-indigo-500 text-white font-black rounded-2xl transition shadow-lg active:scale-95"
            >
              OPEN ANALYTICS
            </button>
          </motion.div>
        </div>
      </section>

      {/* 8. FOOTER */}
      <footer className="bg-slate-950 pt-20 pb-10 px-10 border-t border-slate-800">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div>
            <div className="flex items-center gap-2 mb-6">
              <BrainCircuit className="text-blue-500 w-8 h-8" />
              <span className="text-xl font-black tracking-tighter italic uppercase">CogniSync AI</span>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed mb-6 italic">Pioneering the future of neuro-adaptive education.</p>
            <div className="flex gap-4">
              <Twitter size={18} className="text-slate-500 hover:text-white cursor-pointer transition" />
              <Linkedin size={18} className="text-slate-500 hover:text-white cursor-pointer transition" />
              <Github size={18} className="text-slate-500 hover:text-white cursor-pointer transition" />
              <Instagram size={18} className="text-slate-500 hover:text-white cursor-pointer transition" />
            </div>
          </div>
          <div><h4 className="font-bold text-white mb-6 uppercase text-xs tracking-[0.2em]">Product</h4>
            <ul className="text-slate-500 text-sm space-y-4 font-medium"><li>Mood Maps</li><li>Cloud Analytics</li></ul>
          </div>
          <div><h4 className="font-bold text-white mb-6 uppercase text-xs tracking-[0.2em]">Org</h4>
            <ul className="text-slate-500 text-sm space-y-4 font-medium"><li>Privacy Policy</li><li>About Us</li></ul>
          </div>
          <div><h4 className="font-bold text-white mb-6 uppercase text-xs tracking-[0.2em]">Contact</h4>
            <ul className="text-slate-500 text-sm space-y-4 font-medium underline decoration-blue-500/20"><li>support@cognisync.ai</li><li><Globe size={14} className="inline mr-2"/>INTL-EN</li></ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto border-t border-slate-900 pt-8 flex flex-col md:flex-row justify-between items-center text-slate-700 text-[10px] font-bold uppercase tracking-[0.5em]">
          <p>© 2026 COGNISYNC AI TECHNOLOGIES INC.</p>
          <div className="flex gap-8"><span>Accessibility</span><span>Legal Notice</span></div>
        </div>
      </footer>

      {/* LOGIN MODAL */}
      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-md flex items-center justify-center z-[100] p-4">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }} 
              animate={{ scale: 1, opacity: 1, y: 0 }} 
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="bg-slate-800 border border-slate-700 w-full max-w-md rounded-[2.5rem] p-10 relative shadow-2xl"
            >
              <button onClick={() => setShowModal(false)} className="absolute top-6 right-6 text-slate-500 hover:text-white transition-colors"><X /></button>
              <h3 className="text-2xl font-black mb-2 uppercase text-blue-500 tracking-tighter">Secure Access</h3>
              <p className="text-slate-400 mb-8 italic text-sm">Logging into {selectedRole} portal...</p>
              <form onSubmit={(e) => { e.preventDefault(); onLogin(selectedRole); }} className="space-y-4">
                <input type="email" placeholder="Email Address" className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-4 outline-none focus:border-blue-500 text-white transition" required />
                <input type="password" placeholder="Password" className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-4 outline-none focus:border-blue-500 text-white transition" required />
                <button className="w-full py-4 bg-blue-600 hover:bg-blue-500 text-white font-black rounded-xl transition uppercase tracking-widest shadow-xl shadow-blue-500/20 active:scale-95">Continue</button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default LandingPage;