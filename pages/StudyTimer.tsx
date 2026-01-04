
import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../App';
import { Button, Card, Input } from '../components/UI';
import { Play, Pause, RotateCcw, CheckCircle2, Settings2 } from 'lucide-react';

const StudyTimer: React.FC = () => {
  const { config, user } = useApp();
  const [activePreset, setActivePreset] = useState(config.timerPresets[0]);
  const [timeLeft, setTimeLeft] = useState(activePreset * 60);
  const [isActive, setIsActive] = useState(false);
  const [showCustom, setShowCustom] = useState(false);
  const [customValue, setCustomValue] = useState(activePreset.toString());
  
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (isActive && timeLeft > 0) {
      timerRef.current = setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setIsActive(false);
      if (timerRef.current) clearInterval(timerRef.current);
      // Play a soft notification sound if needed
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [isActive, timeLeft]);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const handleCustomSubmit = () => {
    const mins = parseInt(customValue);
    if (mins > 0 && mins < 480) {
      setActivePreset(mins);
      setTimeLeft(mins * 60);
      setIsActive(false);
      setShowCustom(false);
    }
  };

  const reset = () => {
    setIsActive(false);
    setTimeLeft(activePreset * 60);
  };

  const currentTask = user.tasks.find(t => !t.completed);

  return (
    <div className="min-h-screen bg-gray-900 text-white p-8 flex flex-col items-center justify-center animate-in zoom-in-95 duration-700">
      <header className="absolute top-8 w-full px-8 flex justify-between items-center">
        <h2 className="text-xl font-bold opacity-80">Focus Space</h2>
        <button onClick={() => setShowCustom(!showCustom)} className="p-2 bg-gray-800 rounded-full text-gray-400">
          <Settings2 size={20} />
        </button>
      </header>

      {showCustom && (
        <div className="absolute top-24 z-50 w-full px-12 animate-in slide-in-from-top-4 duration-300">
          <Card className="bg-gray-800 border-none text-white">
            <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Set Custom Minutes</label>
            <div className="flex gap-2">
              <Input 
                type="number" 
                value={customValue} 
                onChange={(e) => setCustomValue(e.target.value)}
                className="bg-gray-700 text-white placeholder-gray-500" 
              />
              <Button onClick={handleCustomSubmit} className="py-2 px-4">Set</Button>
            </div>
          </Card>
        </div>
      )}

      <div className="flex gap-2 mb-12">
        {config.timerPresets.map(p => (
          <button 
            key={p} 
            onClick={() => { setActivePreset(p); setTimeLeft(p * 60); setIsActive(false); }}
            className={`px-4 py-2 rounded-2xl text-xs font-bold transition-all ${activePreset === p ? 'bg-indigo-600 text-white' : 'bg-gray-800 text-gray-500'}`}
          >
            {p}m
          </button>
        ))}
      </div>

      <div className="relative w-72 h-72 flex items-center justify-center mb-12">
        <svg className="absolute w-full h-full -rotate-90">
          <circle 
            cx="144" cy="144" r="130" 
            stroke="currentColor" strokeWidth="6" fill="transparent"
            className="text-gray-800"
          />
          <circle 
            cx="144" cy="144" r="130" 
            stroke="currentColor" strokeWidth="6" fill="transparent"
            strokeDasharray={816}
            strokeDashoffset={816 * (1 - timeLeft / (activePreset * 60))}
            className="text-indigo-500 transition-all duration-1000 ease-linear"
          />
        </svg>
        <div className="text-center">
          <h1 className="text-7xl font-black tabular-nums">{formatTime(timeLeft)}</h1>
          <p className="text-gray-500 font-medium uppercase tracking-widest mt-2 text-[10px]">Remain</p>
        </div>
      </div>

      <div className="w-full max-w-xs text-center mb-12">
        {currentTask ? (
          <div className="bg-gray-800/50 p-4 rounded-3xl border border-gray-800">
            <p className="text-[10px] font-bold text-indigo-400 uppercase mb-1">Targeting</p>
            <h3 className="text-sm font-bold text-gray-200">{currentTask.name}</h3>
          </div>
        ) : (
          <p className="text-gray-500 italic text-sm">Flow state active.</p>
        )}
      </div>

      <div className="flex items-center gap-8">
        <button 
          onClick={reset}
          className="w-12 h-12 rounded-full bg-gray-800 text-gray-400 flex items-center justify-center active:scale-95 transition-all"
        >
          <RotateCcw size={20} />
        </button>
        <button 
          onClick={() => setIsActive(!isActive)}
          className={`w-20 h-20 rounded-full flex items-center justify-center shadow-2xl active:scale-90 transition-all ${isActive ? 'bg-orange-500' : 'bg-indigo-600'}`}
        >
          {isActive ? <Pause size={32} /> : <Play size={32} className="ml-1" />}
        </button>
        <button 
          className="w-12 h-12 rounded-full bg-gray-800 text-gray-400 flex items-center justify-center active:scale-95 transition-all"
        >
          <CheckCircle2 size={20} />
        </button>
      </div>
    </div>
  );
};

export default StudyTimer;
