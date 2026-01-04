
import React from 'react';
import { useApp } from '../App';
import { Card } from '../components/UI';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const WeeklyPlanner: React.FC = () => {
  const { user } = useApp();
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  
  return (
    <div className="p-6 pb-24">
      <header className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Weekly View</h1>
        <div className="flex gap-2">
          <button className="p-2 bg-gray-100 rounded-xl text-gray-400"><ChevronLeft size={18} /></button>
          <button className="p-2 bg-gray-100 rounded-xl text-gray-400"><ChevronRight size={18} /></button>
        </div>
      </header>

      <div className="space-y-4">
        {days.map((day, idx) => (
          <div key={day} className="flex gap-4">
            <div className="w-12 text-center pt-2">
              <p className="text-xs font-bold text-gray-400 uppercase">{day}</p>
              <p className={`text-lg font-bold ${idx === 0 ? 'text-indigo-600' : 'text-gray-900'}`}>{14 + idx}</p>
            </div>
            <div className="flex-1 space-y-2">
              {idx === 0 ? (
                user.tasks.slice(0, 2).map(t => (
                  <div key={t.id} className="bg-white p-3 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-indigo-500"></div>
                    <span className="text-sm font-semibold text-gray-700 truncate">{t.name}</span>
                  </div>
                ))
              ) : (
                <div className="h-12 border-2 border-dashed border-gray-100 rounded-2xl flex items-center justify-center">
                  <span className="text-xs text-gray-300 font-medium">+ Add Plan</span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WeeklyPlanner;
