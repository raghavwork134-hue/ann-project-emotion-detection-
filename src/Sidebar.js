import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  BookOpen, 
  History, 
  Settings, 
  LogOut, 
  LineChart, 
  Users 
} from 'lucide-react';

const Sidebar = ({ role, onLogout }) => {
  const location = useLocation();

  // Student Navigation Links
  const studentLinks = [
    { icon: <LayoutDashboard size={20} />, label: 'Dashboard', path: '/student-dashboard' },
    { icon: <History size={20} />, label: 'Session History', path: '/history' },
    { icon: <BookOpen size={20} />, label: 'My Courses', path: '/courses' },
    { icon: <Settings size={20} />, label: 'Settings', path: '/settings' },
  ];

  // Teacher Navigation Links
  const teacherLinks = [
    { icon: <LayoutDashboard size={20} />, label: 'Overview', path: '/teacher-dashboard' },
    { icon: <Users size={20} />, label: 'Class Analytics', path: '/history' }, // Shared history component
    { icon: <LineChart size={20} />, label: 'Reports', path: '/reports' },
    { icon: <Settings size={20} />, label: 'Settings', path: '/settings' },
  ];

  const links = role === 'student' ? studentLinks : teacherLinks;

  return (
    <div className="w-64 bg-slate-800 border-r border-slate-700 h-screen sticky top-0 flex flex-col z-20">
      <div className="p-6">
        <h1 className="text-2xl font-bold text-blue-500 tracking-tight">CogniSync AI</h1>
      </div>

      <nav className="flex-1 px-4 space-y-2 mt-4">
        {links.map((link, index) => {
          const isActive = location.pathname === link.path;
          return (
            <Link
              key={index}
              to={link.path}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-200 ${
                isActive 
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20' 
                : 'text-slate-400 hover:bg-slate-700 hover:text-white'
              }`}
            >
              {link.icon}
              {link.label}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-slate-700">
        <button 
          onClick={onLogout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold text-red-400 hover:bg-red-500/10 transition-all duration-200"
        >
          <LogOut size={20} />
          Logout
        </button>
      </div>
    </div>
  );
};

export default Sidebar;