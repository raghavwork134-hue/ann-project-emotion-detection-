import React, { useEffect, useRef, useState } from 'react';
import * as faceapi from '@vladmandic/face-api';
import YouTube from 'react-youtube';
import { motion, AnimatePresence } from 'framer-motion';
import { HfInference } from "@huggingface/inference";
import { 
  BrainCircuit, Search, ArrowLeft, Save, X, Sparkles, RefreshCw,
  Activity, Target, History, CheckCircle2, HelpCircle, Lightbulb, Ghost, Trophy, LogOut
} from 'lucide-react';

// Initialize Inference with your Token
const hf = new HfInference(process.env.REACT_APP_HF_TOKEN, {
  use_cache: false,
});

const StudentDashboard = () => {
  const videoRef = useRef(null);
  const playerRef = useRef(null);
  const confusionFrames = useRef(0);
  const hasTriggeredMidway = useRef(false);

  // --- STATES ---
  const [emotion, setEmotion] = useState("Initializing...");
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [currentVideo, setCurrentVideo] = useState(null);
  const [isSearching, setIsSearching] = useState(false);
  const [activeAvatar, setActiveAvatar] = useState(null); 
  const [chatMessage, setChatMessage] = useState("");
  const [quizData, setQuizData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  
  // FIXED: Added missing engagementScore state
  const [engagementScore, setEngagementScore] = useState(100);
  const [historicalSessions, setHistoricalSessions] = useState([]);

  // --- HUGGING FACE LOGIC ---
  const fetchAiContent = async (type) => {
    setIsLoading(true);
    setChatMessage("");
    setQuizData(null);
    
    const topic = currentVideo?.snippet?.title || searchQuery || "this concept";
    
    const systemPrompt = type === 'professor' 
      ? "You are a friendly Professor. Explain concepts in exactly 2 simple sentences. Do not use complex jargon."
      : "You are a Quiz Coach. Generate 1 MCQ in JSON format. Return ONLY the JSON object, no prose.";

    const userPrompt = type === 'professor'
      ? `Explain "${topic}" for a beginner.`
      : `Generate a multiple choice question about "${topic}" in this format: {"q": "...", "opt": ["...", "...", "..."], "ans": 0}`;

    try {
      const response = await hf.chatCompletion({
      model: "Qwen/Qwen2.5-Coder-32B-Instruct", 
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt }
      ],
      max_tokens: 200,
      temperature: 0.7,
    }, {
      // This tells the library exactly where to go, bypassing the "auto-router"
      wait_for_model: true
    });

      const result = response.choices[0].message.content.trim();

      if (type === 'professor') {
        if (result) setChatMessage(result); else throw new Error("Empty response");
      } else {
        const jsonMatch = result.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          setQuizData(JSON.parse(jsonMatch[0]));
        } else {
          throw new Error("No JSON found");
        }
      }
    } catch (e) {
      console.error("AI Connection Error:", e);
      setChatMessage("Oops! I'm unable to connect to the Knowledge Cloud right now. Let's resume the video and try again in a bit.");
    } finally {
      setIsLoading(false);
    }
  };

  // --- SEARCH LOGIC ---
  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchQuery) return;
    setIsSearching(true);
    setCurrentVideo(null); 
    hasTriggeredMidway.current = false;

    try {
      const response = await fetch(`https://www.googleapis.com/youtube/v3/search?part=snippet&maxResults=6&q=${searchQuery}&type=video&key=${process.env.REACT_APP_YOUTUBE_API_KEY}`);
      const data = await response.json();
      setSearchResults(data.items || []);
    } catch (e) { 
      console.error(e); 
    } finally { 
      setIsSearching(false); 
    }
  };

  // --- END SESSION LOGIC ---
  const endSession = () => {
    const newSession = {
      id: Date.now(),
      topic: currentVideo?.snippet?.title || searchQuery,
      date: new Date().toLocaleDateString(),
      engagement: Math.round(engagementScore),
    };
    
    const updated = [newSession, ...(historicalSessions || [])].slice(0, 5);
    setHistoricalSessions(updated);
    
    // Save to Student-Specific Key
    localStorage.setItem('sessions', JSON.stringify(updated));
    
    // Reset View
    setCurrentVideo(null);
    setSearchResults([]);
    setSearchQuery("");
    setEngagementScore(100);
  };

  // --- MODEL & WEBCAM LOADING ---
  useEffect(() => {
    const loadModels = async () => {
      const MODEL_URL = 'https://raw.githubusercontent.com/justadudewhohacks/face-api.js/master/weights';
      try {
        await Promise.all([
          faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL),
          faceapi.nets.faceExpressionNet.loadFromUri(MODEL_URL)
        ]);
        setEmotion("Scanning...");
        navigator.mediaDevices.getUserMedia({ video: true })
          .then(stream => { if (videoRef.current) videoRef.current.srcObject = stream; })
          .catch(() => setEmotion("Camera Blocked"));
      } catch (error) { setEmotion("AI Error"); }
    };
    loadModels();
    
    // Safely Load Historical Sessions
    const saved = JSON.parse(localStorage.getItem('sessions')) || [];
    setHistoricalSessions(saved);
  }, []);

  // --- DETECTION LOOP ---
  useEffect(() => {
    let interval = setInterval(async () => {
      if (currentVideo && !activeAvatar && videoRef.current) {
        // Video Progress Tracking
        if (playerRef.current && playerRef.current.getDuration) {
          const progress = (playerRef.current.getCurrentTime() / playerRef.current.getDuration()) * 100;
          if (progress >= 50 && !hasTriggeredMidway.current) {
            hasTriggeredMidway.current = true;
            playerRef.current.pauseVideo();
            setActiveAvatar('coach');
          }
        }
        
        // Emotion detection
        const detections = await faceapi.detectSingleFace(videoRef.current, new faceapi.TinyFaceDetectorOptions()).withFaceExpressions();
        if (detections) {
          const topEmotion = Object.keys(detections.expressions).reduce((a, b) => detections.expressions[a] > detections.expressions[b] ? a : b);
          setEmotion(topEmotion);
          
          // Simple Engagement Score Logic
          if (['happy', 'neutral'].includes(topEmotion)) setEngagementScore(prev => Math.min(prev + 0.1, 100));
          if (['sad', 'angry'].includes(topEmotion)) setEngagementScore(prev => Math.max(prev - 0.2, 0));

          if (['sad', 'angry', 'fearful'].includes(topEmotion)) {
            confusionFrames.current++;
            if (confusionFrames.current > 40) {
              playerRef.current?.pauseVideo();
              setActiveAvatar('professor');
              confusionFrames.current = 0;
            }
          } else { 
            confusionFrames.current = 0; 
          }
        }
      }
    }, 200);
    return () => clearInterval(interval);
  }, [currentVideo, activeAvatar]);

  return (
    <div className="p-8 max-w-7xl mx-auto min-h-screen text-slate-200 bg-[#020617] font-sans">
      
      {/* HEADER */}
      <header className="flex flex-col lg:flex-row justify-between items-center mb-10 gap-6">
        <div className="flex items-center gap-3">
          <BrainCircuit className="text-indigo-500 w-10 h-10" />
          <h1 className="text-2xl font-black italic uppercase tracking-tighter">FocusLab</h1>
        </div>
        <form onSubmit={handleSearch} className="flex w-full lg:w-1/2">
          <input 
            value={searchQuery} 
            onChange={(e) => setSearchQuery(e.target.value)} 
            placeholder="Search for a topic..." 
            className="w-full bg-slate-900 border border-slate-800 rounded-l-2xl px-6 py-3 outline-none focus:border-indigo-500 text-white" 
          />
          <button type="submit" className="bg-indigo-600 px-6 rounded-r-2xl hover:bg-indigo-500 transition-all flex items-center justify-center">
            {isSearching ? <RefreshCw className="animate-spin" size={20} /> : <Search size={20} />}
          </button>
        </form>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* MAIN VIDEO AREA */}
        <div className={`lg:col-span-3 transition-all duration-700 ${activeAvatar ? 'blur-3xl grayscale opacity-50' : ''}`}>
          {!currentVideo ? (
             <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {searchResults?.map(v => (
                  <div key={v.id.videoId} onClick={() => setCurrentVideo(v)} className="cursor-pointer bg-slate-900 rounded-3xl overflow-hidden border border-slate-800 hover:border-indigo-500 transition-all shadow-xl group">
                    <img src={v.snippet.thumbnails.medium.url} className="w-full h-44 object-cover group-hover:scale-105 transition-transform" alt="" />
                    <div className="p-5 font-bold text-sm text-slate-300">{v.snippet.title}</div>
                  </div>
                ))}
             </div>
          ) : (
            <div className="bg-slate-900 rounded-[3rem] overflow-hidden border border-slate-800 shadow-2xl relative">
              <div className="p-4 flex justify-between bg-slate-900 px-8 border-b border-white/5">
                <button 
                  onClick={() => setCurrentVideo(null)} 
                  className="flex items-center gap-2 text-xs font-black uppercase text-slate-500 hover:text-white transition-all"
                >
                  <ArrowLeft size={16} /> Back to Search
                </button>
                <button 
                  onClick={endSession} 
                  className="flex items-center gap-2 text-xs font-black uppercase bg-rose-600 px-4 py-2 rounded-full text-white hover:bg-rose-500 transition-all shadow-lg shadow-rose-900/20"
                >
                  <LogOut size={14} /> End Session
                </button>
              </div>
              <YouTube 
                videoId={currentVideo.id.videoId} 
                opts={{ height: '500', width: '100%', playerVars: { autoplay: 1, origin: window.location.origin }}} 
                onReady={(e) => { playerRef.current = e.target; }}
              />
            </div>
          )}
        </div>

        {/* SIDEBAR */}
        <div className="space-y-6">
          <div className="bg-slate-900 p-6 rounded-[2.5rem] border border-slate-800 shadow-xl">
            <h3 className="text-[10px] font-black text-indigo-400 uppercase tracking-widest mb-4">Focus Monitor</h3>
            <div className="relative rounded-2xl overflow-hidden aspect-video bg-black">
              <video ref={videoRef} autoPlay muted className="w-full h-full opacity-50 object-cover" />
            </div>
            <div className="flex justify-between items-center mt-4">
               <span className="text-[10px] font-black uppercase text-indigo-400 tracking-widest">{emotion}</span>
               <span className="text-[10px] font-black text-white">{Math.round(engagementScore)}%</span>
            </div>
          </div>
          
          <div className="bg-slate-900 p-6 rounded-[2.5rem] border border-slate-800 shadow-xl max-h-[300px] overflow-y-auto">
             <h3 className="text-[10px] font-black text-slate-400 uppercase mb-4 flex items-center gap-2"><History size={14}/> Recent History</h3>
             {historicalSessions?.length > 0 ? historicalSessions.map((s, i) => (
                <div key={i} className="text-[10px] flex justify-between p-2 border-b border-white/5 last:border-0">
                  <span className="truncate w-32 font-bold text-slate-300">{s.topic}</span>
                  <span className="text-emerald-500 font-black">{s.engagement}%</span>
                </div>
             )) : <p className="text-[9px] text-slate-600 uppercase font-black text-center">No logs yet</p>}
          </div>
        </div>
      </div>

      {/* --- AVATAR OVERLAY --- */}
      <AnimatePresence>
        {activeAvatar && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-6 bg-slate-950/80 backdrop-blur-xl">
            <motion.div initial={{ scale: 0.8 }} animate={{ scale: 1 }} className={`p-10 rounded-[4rem] max-w-md w-full border ${activeAvatar === 'coach' ? 'bg-emerald-950/90 border-emerald-500/30' : 'bg-indigo-950/90 border-indigo-500/30'}`}>
              <div className={`w-20 h-20 mx-auto mb-6 rounded-3xl flex items-center justify-center shadow-2xl ${activeAvatar === 'coach' ? 'bg-emerald-600' : 'bg-indigo-600'}`}>
                {activeAvatar === 'coach' ? <Trophy size={40} className="text-white" /> : <Ghost size={40} className="text-white" />}
              </div>
              <h2 className="text-center text-xl font-black uppercase italic mb-6">
                {activeAvatar === 'coach' ? 'Coach Sync' : 'Professor Focus'}
              </h2>
              <div className="space-y-6">
                {!chatMessage && !quizData && !isLoading ? (
                  <div className="text-center">
                    <p className="font-bold italic text-slate-300 mb-8">
                      {activeAvatar === 'coach' ? "Midway Milestone! Ready for a quick quiz?" : "Stuck? Let me break this down for you."}
                    </p>
                    <div className="grid gap-3">
                      <button onClick={() => fetchAiContent(activeAvatar === 'coach' ? 'coach' : 'professor')} className={`py-4 rounded-2xl font-black text-xs uppercase tracking-widest ${activeAvatar === 'coach' ? 'bg-emerald-600' : 'bg-indigo-600'} text-white`}>
                        Start Now
                      </button>
                      <button onClick={() => { setActiveAvatar(null); playerRef.current?.playVideo(); }} className="py-4 bg-slate-800 rounded-2xl text-[10px] font-black uppercase text-slate-500">
                        Skip
                      </button>
                    </div>
                  </div>
                ) : isLoading ? (
                  <div className="text-center py-10"><RefreshCw className="animate-spin mx-auto text-indigo-400" size={30} /></div>
                ) : (
                  <div className="text-left animate-in fade-in slide-in-from-bottom-4">
                    {activeAvatar === 'professor' ? (
                      <p className="italic text-indigo-200 leading-relaxed">"{chatMessage}"</p>
                    ) : (
                      <div className="space-y-4">
                        <p className="font-bold italic text-white">"{quizData?.q}"</p>
                        {quizData?.opt.map((o, i) => (
                          <button 
                            key={i} 
                            onClick={() => { 
                              const isCorrect = i === quizData.ans;
                              alert(isCorrect ? 'Correct! Engagement Boosted.' : 'Incorrect! Keep learning.'); 
                              if(isCorrect) setEngagementScore(prev => Math.min(prev + 10, 100));
                              setActiveAvatar(null); 
                              playerRef.current?.playVideo(); 
                            }} 
                            className="w-full py-3 bg-white/5 border border-white/10 rounded-xl text-xs hover:bg-emerald-600 transition-all"
                          >
                            {o}
                          </button>
                        ))}
                      </div>
                    )}
                    <button onClick={() => { setActiveAvatar(null); setChatMessage(""); setQuizData(null); playerRef.current?.playVideo(); }} className="w-full mt-8 py-4 bg-white text-black rounded-2xl font-black text-xs uppercase">Resume Video</button>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default StudentDashboard;