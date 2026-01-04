
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../App';
import { Button, Card, Input } from '../components/UI';
import { 
  ChevronLeft, Save, Trash2, Plus, Sparkles, Clock, Palette, 
  BellRing, ShieldAlert, Zap
} from 'lucide-react';
import { GoogleGenAI } from '@google/genai';

const AdminPanel: React.FC = () => {
  const { config, updateConfig } = useApp();
  const navigate = useNavigate();
  const [localConfig, setLocalConfig] = useState(config);
  const [isGenerating, setIsGenerating] = useState(false);

  const save = () => {
    updateConfig(localConfig);
    alert('System Synchronized: Global defaults updated for all students.');
  };

  const togglePage = (page: string) => {
    const enabled = localConfig.enabledPages.includes(page);
    setLocalConfig({
      ...localConfig,
      enabledPages: enabled 
        ? localConfig.enabledPages.filter(p => p !== page)
        : [...localConfig.enabledPages, page]
    });
  };

  const generateTip = async () => {
    setIsGenerating(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: "Generate a short, calm, focus-oriented study tip for university students. Max 15 words.",
        config: { temperature: 0.7 }
      });
      
      const newTip = {
        id: Math.random().toString(),
        type: 'Tip' as const,
        content: response.text || "Patience leads to mastery.",
        date: new Date().toISOString().split('T')[0]
      };

      setLocalConfig({
        ...localConfig,
        announcements: [newTip, ...localConfig.announcements]
      });
    } catch (e) {
      console.error(e);
      alert("AI bridge failed. Ensure key is valid.");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen pb-32 animate-in fade-in duration-500">
      <header className="flex items-center gap-4 mb-8">
        <button onClick={() => navigate(-1)} className="p-2 bg-white rounded-2xl text-gray-500 shadow-sm transition-transform active:scale-90">
          <ChevronLeft size={24} />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">System Controls</h1>
          <p className="text-[10px] text-indigo-500 font-black uppercase tracking-[0.2em]">Master Admin Panel</p>
        </div>
      </header>

      <div className="space-y-8">
        {/* GLOBAL SYSTEM DEFAULTS */}
        <section>
          <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-4 flex items-center gap-2">
            <Clock size={12} className="text-indigo-500" /> Default Durations
          </h3>
          <Card className="space-y-4 p-5">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-bold text-gray-400 uppercase mb-2">Default Study (min)</label>
                <Input 
                  type="number"
                  value={localConfig.defaultStudyDuration}
                  onChange={e => setLocalConfig({...localConfig, defaultStudyDuration: parseInt(e.target.value)})}
                  className="bg-gray-50 border-gray-100"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-gray-400 uppercase mb-2">Default Break (min)</label>
                <Input 
                  type="number"
                  value={localConfig.defaultBreakDuration}
                  onChange={e => setLocalConfig({...localConfig, defaultBreakDuration: parseInt(e.target.value)})}
                  className="bg-gray-50 border-gray-100"
                />
              </div>
            </div>
          </Card>
        </section>

        {/* NOTIFICATION LIMITS */}
        <section>
          <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-4 flex items-center gap-2">
            <BellRing size={12} className="text-orange-500" /> Interaction Limits
          </h3>
          <Card className="p-5">
            <div>
              <label className="block text-[10px] font-bold text-gray-400 uppercase mb-2">Max Daily Notifications</label>
              <Input 
                type="number"
                value={localConfig.maxNotificationReminders}
                onChange={e => setLocalConfig({...localConfig, maxNotificationReminders: parseInt(e.target.value)})}
                className="bg-gray-50 border-gray-100"
              />
              <p className="mt-2 text-[10px] text-gray-400 italic font-medium">Prevents app fatigue by capping nudges.</p>
            </div>
          </Card>
        </section>

        {/* FEATURE TOGGLES */}
        <section>
          <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-4 flex items-center gap-2">
             <Zap size={12} className="text-yellow-500" /> Core Feature Set
          </h3>
          <Card className="p-5 space-y-1">
            {[
              { id: 'dashboard', label: 'Student Dashboard' },
              { id: 'analytics', label: 'Progress Visuals' },
              { id: 'timer', label: 'Pomodoro Timer' },
              { id: 'reflection', label: 'Daily Reflection' },
              { id: 'announcements', label: 'Global Notice Board' }
            ].map(page => (
              <label key={page.id} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-2xl cursor-pointer transition-colors group">
                <span className="font-semibold text-gray-700 group-hover:text-indigo-600 transition-colors text-sm">{page.label}</span>
                <input 
                  type="checkbox" 
                  checked={localConfig.enabledPages.includes(page.id)}
                  onChange={() => togglePage(page.id)}
                  className="w-5 h-5 rounded-lg accent-indigo-600 cursor-pointer"
                />
              </label>
            ))}
          </Card>
        </section>

        {/* THEMES */}
        <section>
          <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-4 flex items-center gap-2">
            <Palette size={12} className="text-purple-500" /> Available System Themes
          </h3>
          <Card className="space-y-3 p-5">
             <div className="flex flex-wrap gap-2">
               {localConfig.availableThemes.map((theme, i) => (
                 <div key={i} className="flex items-center gap-2 bg-indigo-50 text-indigo-700 px-3 py-1.5 rounded-xl text-xs font-bold border border-indigo-100">
                   {theme}
                   <button 
                    onClick={() => setLocalConfig({...localConfig, availableThemes: localConfig.availableThemes.filter((_, idx) => idx !== i)})}
                    className="text-indigo-300 hover:text-red-500 transition-colors"
                   >
                    <Trash2 size={12} />
                   </button>
                 </div>
               ))}
             </div>
             <Button variant="outline" className="w-full text-xs py-3 border-dashed border-2 flex items-center justify-center gap-2 mt-4 rounded-2xl font-black uppercase tracking-widest opacity-60 hover:opacity-100 transition-opacity">
               <Plus size={14} /> Add System Theme
             </Button>
          </Card>
        </section>

        {/* ANNOUNCEMENT MANAGEMENT */}
        <section>
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest flex items-center gap-2">
              <ShieldAlert size={12} className="text-red-500" /> Global Announcements
            </h3>
            <button 
              onClick={generateTip}
              disabled={isGenerating}
              className="text-indigo-600 text-[10px] font-black uppercase tracking-widest flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm hover:shadow-md disabled:opacity-50 transition-all active:scale-95"
            >
              <Sparkles size={14} /> {isGenerating ? 'Thinking...' : 'AI Generated Tip'}
            </button>
          </div>
          <Card className="space-y-4 p-5">
            {localConfig.announcements.length === 0 ? (
              <p className="text-center text-xs text-gray-400 py-4">No global messages active.</p>
            ) : (
              localConfig.announcements.map((ann, idx) => (
                <div key={ann.id} className="flex items-start gap-4 p-4 bg-gray-50 rounded-2xl relative border border-gray-100 group animate-in slide-in-from-left-2 duration-300" style={{ animationDelay: `${idx * 100}ms` }}>
                  <div className="flex-1">
                    <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest">{ann.type}</span>
                    <p className="text-sm font-medium text-gray-800 mt-1 leading-relaxed">{ann.content}</p>
                  </div>
                  <button 
                    onClick={() => setLocalConfig({
                      ...localConfig,
                      announcements: localConfig.announcements.filter((_, i) => i !== idx)
                    })}
                    className="text-gray-300 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))
            )}
          </Card>
        </section>

        {/* COLORS */}
        <section>
          <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-4 flex items-center gap-2">
            <Palette size={12} className="text-indigo-500" /> Global Branding
          </h3>
          <Card className="grid grid-cols-2 gap-4 p-5">
            <div>
              <label className="block text-[10px] font-bold text-gray-400 uppercase mb-2">Primary System Color</label>
              <div className="flex items-center gap-3">
                <input 
                  type="color" 
                  value={localConfig.primaryColor} 
                  onChange={e => setLocalConfig({...localConfig, primaryColor: e.target.value})}
                  className="w-12 h-12 rounded-2xl border-none bg-transparent cursor-pointer shadow-sm overflow-hidden"
                />
                <span className="text-xs font-mono font-bold text-gray-500 uppercase">{localConfig.primaryColor}</span>
              </div>
            </div>
          </Card>
        </section>
      </div>

      <div className="fixed bottom-8 left-6 right-6 max-w-md mx-auto z-[60]">
        <Button onClick={save} className="w-full h-16 shadow-2xl shadow-indigo-100 flex items-center justify-center gap-3 bg-gray-900 border-none rounded-[2rem] text-sm font-black uppercase tracking-[0.2em] hover:bg-black transition-colors">
          <Save size={20} className="text-indigo-400" /> Apply Global Changes
        </Button>
      </div>
    </div>
  );
};

export default AdminPanel;
