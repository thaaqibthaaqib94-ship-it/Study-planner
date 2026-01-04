
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useApp } from '../App';
import { Card, Button, Input } from '../components/UI';
import { 
  User, Bell, Shield, HelpCircle, LogOut, Lock, Crown, 
  Settings2, Eye, Palette, Database, Moon, Sun, Monitor,
  Type, CheckCircle2, Cloud
} from 'lucide-react';

const Settings: React.FC = () => {
  const { user, updateUser } = useApp();
  const navigate = useNavigate();
  const [showBackupSuccess, setShowBackupSuccess] = useState(false);

  const handleLogout = () => {
    updateUser({ isLoggedIn: false, onboarded: false, isAdmin: false });
    navigate('/welcome');
  };

  const updateSettings = (key: keyof typeof user.settings, value: any) => {
    updateUser({
      settings: { ...user.settings, [key]: value }
    });
  };

  const handleManualBackup = () => {
    setShowBackupSuccess(true);
    setTimeout(() => setShowBackupSuccess(false), 3000);
  };

  const SectionTitle: React.FC<{ children: React.ReactNode; icon: React.ReactNode }> = ({ children, icon }) => (
    <h3 className="flex items-center gap-2 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mt-8 mb-4">
      {icon} {children}
    </h3>
  );

  return (
    <div className="p-6 pb-32 animate-in fade-in duration-700 bg-[#FBFBFF] min-h-screen">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Settings</h1>
        <p className="text-sm text-gray-500 mt-1">A quiet place to personalize your routine.</p>
      </header>

      {/* Account Section */}
      <section>
        <SectionTitle icon={<User size={12} />}>Personal Profile</SectionTitle>
        <Card className="p-5">
          <div className="space-y-5">
            <div>
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2 block">Nickname</label>
              <Input 
                value={user.nickname || ''} 
                onChange={(e) => updateUser({ nickname: e.target.value })}
                placeholder="What should we call you?"
                className="bg-gray-50/50 border-gray-100 font-medium text-gray-800"
              />
            </div>
            <div className="pt-2 flex items-center justify-between text-xs text-gray-500">
              <span>Account linked to: <span className="font-semibold">{user.isAdmin ? 'Admin' : 'Student'}</span></span>
              <button className="text-indigo-600 font-bold">Edit Details</button>
            </div>
          </div>
        </Card>
      </section>

      {/* Study Preferences */}
      <section>
        <SectionTitle icon={<Settings2 size={12} />}>Study Routine</SectionTitle>
        <Card className="p-5 space-y-6">
          <div className="flex justify-between items-center">
            <div>
              <span className="text-sm font-semibold text-gray-700 block">Focus Session</span>
              <span className="text-[10px] text-gray-400">Duration for deep study</span>
            </div>
            <select 
              value={user.settings.studyDuration}
              onChange={(e) => updateSettings('studyDuration', parseInt(e.target.value))}
              className="text-sm bg-gray-50 border-none rounded-xl px-3 py-2 outline-none text-indigo-600 font-bold focus:ring-2 focus:ring-indigo-100"
            >
              {[15, 25, 45, 60, 90].map(v => <option key={v} value={v}>{v} mins</option>)}
            </select>
          </div>
          
          <div className="flex justify-between items-center border-t border-gray-50 pt-4">
            <div>
              <span className="text-sm font-semibold text-gray-700 block">Rest Period</span>
              <span className="text-[10px] text-gray-400">Time to recharge</span>
            </div>
            <select 
              value={user.settings.breakDuration}
              onChange={(e) => updateSettings('breakDuration', parseInt(e.target.value))}
              className="text-sm bg-gray-50 border-none rounded-xl px-3 py-2 outline-none text-indigo-600 font-bold focus:ring-2 focus:ring-indigo-100"
            >
              {[5, 10, 15, 20].map(v => <option key={v} value={v}>{v} mins</option>)}
            </select>
          </div>

          <div className="flex justify-between items-center border-t border-gray-50 pt-4">
            <div>
              <span className="text-sm font-semibold text-gray-700 block">Daily Study Goal</span>
              <span className="text-[10px] text-gray-400">Total minutes target</span>
            </div>
            <div className="flex items-center gap-2">
              <input 
                type="number" 
                value={user.settings.dailyGoalMinutes}
                onChange={(e) => updateSettings('dailyGoalMinutes', parseInt(e.target.value))}
                className="w-16 text-center text-sm bg-gray-50 border-none rounded-xl px-2 py-2 outline-none text-indigo-600 font-bold focus:ring-2 focus:ring-indigo-100"
              />
              <span className="text-[10px] font-bold text-gray-400 uppercase">min</span>
            </div>
          </div>
        </Card>
      </section>

      {/* Notifications */}
      <section>
        <SectionTitle icon={<Bell size={12} />}>Notifications</SectionTitle>
        <Card className="p-5">
          <div className="space-y-4">
            <label className="flex items-center justify-between cursor-pointer">
              <span className="text-sm font-semibold text-gray-700">Gentle Reminders</span>
              <div 
                onClick={() => updateSettings('notificationsEnabled', !user.settings.notificationsEnabled)}
                className={`w-12 h-6 rounded-full p-1 transition-all duration-300 ${user.settings.notificationsEnabled ? 'bg-indigo-500' : 'bg-gray-200'}`}
              >
                <div className={`w-4 h-4 bg-white rounded-full transition-transform duration-300 ${user.settings.notificationsEnabled ? 'translate-x-6' : 'translate-x-0'}`}></div>
              </div>
            </label>
            <p className="text-[10px] text-gray-400 leading-relaxed italic">
              "We only nudge you when it truly helps your focus. No streaks, no guilt, just support."
            </p>
          </div>
        </Card>
      </section>

      {/* Focus Controls */}
      <section>
        <SectionTitle icon={<Eye size={12} />}>Focus & Distraction</SectionTitle>
        <Card className="p-5 space-y-5">
          <label className="flex items-center justify-between cursor-pointer">
            <div>
              <span className="text-sm font-semibold text-gray-700 block">Smart Mute</span>
              <span className="text-[10px] text-gray-400">Silence device during study</span>
            </div>
            <input 
              type="checkbox" 
              checked={user.settings.focusModeEnabled}
              onChange={() => updateSettings('focusModeEnabled', !user.settings.focusModeEnabled)}
              className="w-5 h-5 accent-indigo-500 rounded-lg cursor-pointer"
            />
          </label>
          <label className="flex items-center justify-between cursor-pointer border-t border-gray-50 pt-4">
            <div>
              <span className="text-sm font-semibold text-gray-700 block">Hide Pending List</span>
              <span className="text-[10px] text-gray-400">Reduce stress in focus mode</span>
            </div>
            <input 
              type="checkbox" 
              checked={user.settings.hideTasksInFocus}
              onChange={() => updateSettings('hideTasksInFocus', !user.settings.hideTasksInFocus)}
              className="w-5 h-5 accent-indigo-500 rounded-lg cursor-pointer"
            />
          </label>
        </Card>
      </section>

      {/* Appearance */}
      <section>
        <SectionTitle icon={<Palette size={12} />}>Appearance</SectionTitle>
        <Card className="p-5 space-y-6">
          <div className="grid grid-cols-3 gap-3">
            {[
              { id: 'light', icon: <Sun size={14} />, label: 'Light' },
              { id: 'dark', icon: <Moon size={14} />, label: 'Dark' },
              { id: 'system', icon: <Monitor size={14} />, label: 'System' }
            ].map(t => (
              <button
                key={t.id}
                onClick={() => updateSettings('theme', t.id as any)}
                className={`flex flex-col items-center justify-center p-3 rounded-2xl border-2 transition-all duration-300 ${
                  user.settings.theme === t.id ? 'border-indigo-500 bg-indigo-50 text-indigo-600' : 'border-gray-50 text-gray-400 hover:border-gray-100'
                }`}
              >
                {t.icon}
                <span className="text-[10px] font-bold mt-1 uppercase tracking-wider">{t.label}</span>
              </button>
            ))}
          </div>
          
          <div className="flex justify-between items-center border-t border-gray-50 pt-4">
            <span className="text-sm font-semibold text-gray-700 flex items-center gap-2">
              <Type size={14} className="text-gray-400" /> Comfortable Text
            </span>
            <div className="flex gap-1.5">
              {['small', 'medium', 'large'].map(f => (
                <button
                  key={f}
                  onClick={() => updateSettings('fontSize', f as any)}
                  className={`w-9 h-9 rounded-xl flex items-center justify-center font-bold transition-all ${
                    user.settings.fontSize === f ? 'bg-indigo-500 text-white shadow-md' : 'bg-gray-100 text-gray-400 hover:bg-gray-200'
                  }`}
                >
                  {f.charAt(0).toUpperCase()}
                </button>
              ))}
            </div>
          </div>
        </Card>
      </section>

      {/* Data Section */}
      <section>
        <SectionTitle icon={<Database size={12} />}>Data & Safety</SectionTitle>
        <div className="space-y-3">
          <button 
            onClick={handleManualBackup}
            className="w-full flex items-center gap-4 p-4 bg-white rounded-3xl border border-gray-100 active:scale-95 transition-all text-left shadow-sm group"
          >
            <div className="w-10 h-10 rounded-2xl bg-green-50 flex items-center justify-center text-green-500 group-hover:scale-110 transition-transform">
              {showBackupSuccess ? <CheckCircle2 size={20} /> : <Cloud size={20} />}
            </div>
            <div className="flex-1">
              <span className="font-semibold text-gray-800 block text-sm">
                {showBackupSuccess ? 'Backup Complete' : 'Manual Backup'}
              </span>
              <span className="text-[10px] text-gray-400">Secure your data now</span>
            </div>
          </button>
          
          {user.isAdmin && (
            <Link to="/admin" className="w-full flex items-center gap-4 p-4 bg-gray-900 rounded-3xl shadow-xl shadow-gray-200 active:scale-[0.98] transition-all group overflow-hidden relative">
              <div className="absolute top-0 right-0 p-4 opacity-10 rotate-12 group-hover:scale-125 transition-transform">
                <Crown size={64} className="text-white" />
              </div>
              <div className="w-10 h-10 rounded-2xl bg-gray-800 flex items-center justify-center text-indigo-400">
                <Lock size={20} />
              </div>
              <div className="flex-1">
                <span className="font-bold text-white block text-sm">Admin Control Panel</span>
                <span className="text-[10px] text-indigo-300 font-medium">Manage Global System Defaults</span>
              </div>
            </Link>
          )}

          <button 
            onClick={handleLogout} 
            className="w-full flex items-center justify-center gap-2 p-4 text-gray-400 font-bold text-xs uppercase tracking-widest hover:text-red-500 transition-colors mt-4"
          >
            <LogOut size={16} /> Log Out
          </button>
        </div>
      </section>

      <div className="text-center pt-12 pb-8 opacity-25">
        <p className="text-[10px] font-black uppercase tracking-[0.3em] mb-1">MindfulStudy Scholar</p>
        <p className="text-[10px]">Your safe, quiet place for progress.</p>
      </div>
    </div>
  );
};

export default Settings;
