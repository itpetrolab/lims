import React from 'react';
import { LayoutDashboard, FlaskConical, PlusCircle, Settings, LogOut, Activity, ListChecks } from 'lucide-react';

interface SidebarProps {
  activeView: string;
  onChangeView: (view: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeView, onChangeView }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
    { id: 'samples', label: 'Samples List', icon: <FlaskConical size={20} /> },
    { id: 'preparation', label: 'Preparasi', icon: <ListChecks size={20} /> },
    { id: 'register', label: 'Register Sample', icon: <PlusCircle size={20} /> },
    { id: 'analytics', label: 'Lab Analytics', icon: <Activity size={20} /> },
  ];

  return (
    <div className="w-64 bg-slate-900 text-slate-300 h-screen flex flex-col shadow-xl fixed left-0 top-0 z-20 transition-all duration-300">
      <div className="p-6 flex items-center space-x-3 border-b border-slate-800">
        <div className="w-8 h-8 bg-indigo-500 rounded-lg flex items-center justify-center text-white font-bold">
          P
        </div>
        <span className="text-xl font-bold text-white tracking-tight">Petrolab LIMS</span>
      </div>

      <nav className="flex-1 px-4 py-6 space-y-2">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onChangeView(item.id)}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors duration-200 ${
              activeView === item.id
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-900/20'
                : 'hover:bg-slate-800 hover:text-white'
            }`}
          >
            {item.icon}
            <span className="font-medium">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-800">
        <button 
          onClick={() => onChangeView('settings')}
          className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
            activeView === 'settings' 
              ? 'bg-indigo-600 text-white shadow-md shadow-indigo-900/20' 
              : 'hover:bg-slate-800 hover:text-white text-slate-400'
          }`}
        >
          <Settings size={20} />
          <span>Settings</span>
        </button>
        <button className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg hover:bg-red-900/20 hover:text-red-400 transition-colors mt-1 text-slate-400">
          <LogOut size={20} />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );
};