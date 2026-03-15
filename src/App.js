import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LandingPage from './LandingPage';
import StudentDashboard from './StudentDashboard';
import TeacherDashboard from './TeacherDashboard';
import LectureHistory from './LectureHistory'; 
import SessionHistory from './SessionHistory'; // <--- MAKE SURE THIS IS IMPORTED
import Sidebar from './Sidebar';

function App() {
  const [role, setRole] = useState(null);

  useEffect(() => {
    const savedRole = localStorage.getItem('userRole');
    if (savedRole) setRole(savedRole);
  }, []);

  const handleLogin = (selectedRole) => {
    localStorage.setItem('userRole', selectedRole);
    setRole(selectedRole);
  };

  const handleLogout = () => {
    localStorage.removeItem('userRole');
    setRole(null);
  };

  return (
    <Router>
      <div className="flex min-h-screen bg-[#050505] text-white font-sans overflow-hidden">
        
        {role && (
          <Sidebar role={role} onLogout={handleLogout} />
        )}

        <main className="flex-1 overflow-y-auto h-screen custom-scrollbar">
          <Routes>
            <Route 
              path="/" 
              element={!role ? <LandingPage onLogin={handleLogin} /> : <Navigate to={`/${role}-dashboard`} />} 
            />

            <Route 
              path="/student-dashboard" 
              element={role === 'student' ? <StudentDashboard /> : <Navigate to="/" />} 
            />

            <Route 
              path="/teacher-dashboard" 
              element={role === 'teacher' ? <TeacherDashboard /> : <Navigate to="/" />} 
            />

            {/* --- FIXED: DIFFERENT CONTENT FOR DIFFERENT ROLES --- */}
            <Route 
              path="/history" 
              element={
                role === 'teacher' 
                  ? <LectureHistory /> 
                  : role === 'student' 
                    ? <SessionHistory role="student" /> 
                    : <Navigate to="/" />
              } 
            />

            <Route 
              path="/settings" 
              element={role ? <Placeholder title="Settings" /> : <Navigate to="/" />} 
            />
            
            <Route 
              path="/courses" 
              element={role ? <Placeholder title="My Courses" /> : <Navigate to="/" />} 
            />

            <Route 
              path="/reports" 
              element={role ? <Placeholder title="Reports" /> : <Navigate to="/" />} 
            />

            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

// Helper component to keep the file clean
const Placeholder = ({ title }) => (
  <div className="flex items-center justify-center h-full">
    <div className="text-center">
      <h2 className="text-slate-700 font-black uppercase italic tracking-[0.3em] text-4xl mb-2">{title}</h2>
      <p className="text-slate-800 font-bold uppercase text-xs tracking-widest">Module Coming Soon</p>
    </div>
  </div>
);

export default App;