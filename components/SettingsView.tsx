import React, { useState } from 'react';
import { Save, Bell, User, Shield, Globe, Lock, Mail, Server } from 'lucide-react';

export const SettingsView = () => {
  const [activeTab, setActiveTab] = useState('general');

  // Mock state for settings
  const [settings, setSettings] = useState({
    labName: 'Petrolab LIMS Main Facility',
    timezone: 'UTC+07:00',
    emailAlerts: true,
    smsAlerts: false,
    autoReport: true,
    userName: 'Dr. Sarah Miller',
    role: 'Laboratory Manager'
  });

  const handleSave = () => {
    // In a real app, this would make an API call
    alert("Settings saved successfully!");
  };

  const tabs = [
    { id: 'general', label: 'General', icon: <Globe size={18} /> },
    { id: 'notifications', label: 'Notifications', icon: <Bell size={18} /> },
    { id: 'profile', label: 'Profile', icon: <User size={18} /> },
    { id: 'security', label: 'Security', icon: <Shield size={18} /> },
  ];

  return (
    <div className="p-8 animate-fade-in max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold text-slate-800 mb-2">Settings</h1>
      <p className="text-slate-500 mb-8">Manage system configuration and user preferences.</p>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Settings Sidebar */}
        <div className="w-full md:w-64 flex-shrink-0">
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center space-x-3 px-4 py-3 text-sm font-medium transition-colors ${
                  activeTab === tab.id
                    ? 'bg-indigo-50 text-indigo-600 border-l-4 border-indigo-600'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900 border-l-4 border-transparent'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            ))}
          </div>
          
          <div className="mt-6 bg-indigo-900 rounded-xl p-6 text-white text-center">
            <Server size={32} className="mx-auto mb-3 opacity-80" />
            <h3 className="font-bold text-sm">System Status</h3>
            <div className="mt-3 text-xs opacity-70 space-y-1">
              <p>Version 2.4.1 (Stable)</p>
              <p>Server: Online</p>
              <p>Database: Connected</p>
            </div>
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1">
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 min-h-[500px] flex flex-col">
            {activeTab === 'general' && (
              <div className="space-y-6 animate-fade-in flex-1">
                <h2 className="text-xl font-semibold text-slate-800 border-b border-slate-100 pb-4">General Settings</h2>
                <div className="grid gap-6">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Laboratory Name</label>
                    <input 
                      type="text" 
                      value={settings.labName} 
                      onChange={(e) => setSettings({...settings, labName: e.target.value})}
                      className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                    />
                    <p className="text-xs text-slate-500 mt-1">Appears on all generated reports.</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Timezone</label>
                    <select 
                      value={settings.timezone}
                      onChange={(e) => setSettings({...settings, timezone: e.target.value})}
                      className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none bg-white"
                    >
                      <option>UTC-08:00 (Pacific Time)</option>
                      <option>UTC-05:00 (Eastern Time)</option>
                      <option>UTC+00:00 (London)</option>
                      <option>UTC+07:00 (Jakarta)</option>
                      <option>UTC+08:00 (Singapore)</option>
                    </select>
                  </div>
                  
                  <div className="pt-4 border-t border-slate-100">
                    <h3 className="text-sm font-medium text-slate-700 mb-3">System Defaults</h3>
                    <div className="flex items-center space-x-4">
                      <label className="flex items-center space-x-2">
                        <input type="radio" name="units" className="text-indigo-600 focus:ring-indigo-500" defaultChecked />
                        <span className="text-sm text-slate-600">Metric (cSt, °C)</span>
                      </label>
                      <label className="flex items-center space-x-2">
                        <input type="radio" name="units" className="text-indigo-600 focus:ring-indigo-500" />
                        <span className="text-sm text-slate-600">Imperial (SUS, °F)</span>
                      </label>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'notifications' && (
              <div className="space-y-6 animate-fade-in flex-1">
                <h2 className="text-xl font-semibold text-slate-800 border-b border-slate-100 pb-4">Notification Preferences</h2>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg border border-slate-100">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 bg-white rounded-full shadow-sm text-indigo-600">
                        <Mail size={18} />
                      </div>
                      <div>
                        <h3 className="font-medium text-slate-800">Email Alerts</h3>
                        <p className="text-xs text-slate-500">Receive emails for critical results immediately.</p>
                      </div>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" checked={settings.emailAlerts} onChange={() => setSettings({...settings, emailAlerts: !settings.emailAlerts})} className="sr-only peer" />
                      <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-indigo-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
                    </label>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg border border-slate-100">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 bg-white rounded-full shadow-sm text-indigo-600">
                        <Bell size={18} />
                      </div>
                      <div>
                        <h3 className="font-medium text-slate-800">Daily Summary</h3>
                        <p className="text-xs text-slate-500">Receive a digest of lab activity at 8:00 AM.</p>
                      </div>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" checked={true} readOnly className="sr-only peer" />
                      <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-indigo-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
                    </label>
                  </div>
                </div>
              </div>
            )}
            
             {activeTab === 'profile' && (
              <div className="space-y-6 animate-fade-in flex-1">
                 <h2 className="text-xl font-semibold text-slate-800 border-b border-slate-100 pb-4">User Profile</h2>
                 <div className="flex items-center space-x-4 mb-6">
                    <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600 font-bold text-2xl">
                      {settings.userName.charAt(0)}
                    </div>
                    <div>
                      <h3 className="font-bold text-lg text-slate-800">{settings.userName}</h3>
                      <p className="text-slate-500 text-sm">{settings.role}</p>
                    </div>
                 </div>
                 <div className="grid gap-6 max-w-md">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
                      <input 
                        type="text" 
                        value={settings.userName} 
                        onChange={(e) => setSettings({...settings, userName: e.target.value})}
                        className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                      />
                    </div>
                     <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Email Address</label>
                      <input 
                        type="email" 
                        value="sarah.miller@petrolab.com" 
                        readOnly
                        className="w-full px-4 py-2 border border-slate-300 rounded-lg bg-slate-50 text-slate-500 cursor-not-allowed"
                      />
                    </div>
                 </div>
              </div>
            )}

            {activeTab === 'security' && (
              <div className="space-y-6 animate-fade-in flex-1">
                 <h2 className="text-xl font-semibold text-slate-800 border-b border-slate-100 pb-4">Security</h2>
                 
                 <div className="space-y-4">
                   <div className="p-4 border border-slate-200 rounded-lg">
                     <div className="flex items-center space-x-2 mb-2">
                       <Lock size={16} className="text-slate-500" />
                       <h3 className="font-medium text-slate-800">Change Password</h3>
                     </div>
                     <div className="grid gap-3">
                       <input type="password" placeholder="Current Password" className="w-full px-3 py-2 border border-slate-300 rounded focus:ring-2 focus:ring-indigo-500 outline-none text-sm" />
                       <input type="password" placeholder="New Password" className="w-full px-3 py-2 border border-slate-300 rounded focus:ring-2 focus:ring-indigo-500 outline-none text-sm" />
                       <input type="password" placeholder="Confirm New Password" className="w-full px-3 py-2 border border-slate-300 rounded focus:ring-2 focus:ring-indigo-500 outline-none text-sm" />
                     </div>
                   </div>
                 </div>
              </div>
            )}

            <div className="mt-8 pt-6 border-t border-slate-100 flex justify-end">
              <button 
                onClick={handleSave}
                className="flex items-center space-x-2 px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors shadow-md shadow-indigo-200"
              >
                <Save size={18} />
                <span>Save Changes</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};