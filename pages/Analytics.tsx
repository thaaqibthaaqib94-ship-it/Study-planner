
import React from 'react';
import { useApp } from '../App';
import { Card } from '../components/UI';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, PieChart as RePie, Pie } from 'recharts';
import { Trophy, TrendingUp, Calendar as CalIcon } from 'lucide-react';

const Analytics: React.FC = () => {
  const { user, config } = useApp();

  if (!config.showCharts) {
    return (
      <div className="p-8 text-center text-gray-400 py-32 animate-in fade-in duration-500">
        <h2 className="text-2xl font-bold mb-2">Metrics Paused</h2>
        <p>Your progress is still being tracked internally.</p>
      </div>
    );
  }

  const completionData = [
    { name: 'Mon', tasks: 2 },
    { name: 'Tue', tasks: 5 },
    { name: 'Wed', tasks: 3 },
    { name: 'Thu', tasks: 7 },
    { name: 'Fri', tasks: 4 },
    { name: 'Sat', tasks: 2 },
    { name: 'Sun', tasks: 4 },
  ];

  const totalCompleted = user.tasks.filter(t => t.completed).length;
  const totalHours = Math.floor(totalCompleted * 0.75); // Dummy calculation

  return (
    <div className="p-6 pb-24 space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-700">
      <header>
        <h1 className="text-2xl font-bold text-gray-900">Your Progress</h1>
        <p className="text-sm text-gray-400 font-medium">Visualization of your hard work.</p>
      </header>

      <div className="grid grid-cols-2 gap-4">
        <Card className="bg-gradient-to-br from-indigo-50 to-indigo-100 border-none p-5 flex flex-col justify-between h-32">
          <div className="bg-white/50 w-8 h-8 rounded-lg flex items-center justify-center text-indigo-600 mb-2">
            <Trophy size={18} />
          </div>
          <div>
            <h2 className="text-2xl font-black text-indigo-900">{totalCompleted}</h2>
            <p className="text-[10px] font-bold text-indigo-500 uppercase">Tasks Done</p>
          </div>
        </Card>
        <Card className="bg-gradient-to-br from-purple-50 to-purple-100 border-none p-5 flex flex-col justify-between h-32">
          <div className="bg-white/50 w-8 h-8 rounded-lg flex items-center justify-center text-purple-600 mb-2">
            <TrendingUp size={18} />
          </div>
          <div>
            <h2 className="text-2xl font-black text-purple-900">{totalHours}h</h2>
            <p className="text-[10px] font-bold text-purple-500 uppercase">Deep Focus</p>
          </div>
        </Card>
      </div>

      <Card className="overflow-hidden">
        <div className="flex justify-between items-center mb-6">
          <h3 className="font-bold text-gray-900">Weekly Consistency</h3>
          <span className="text-[10px] bg-indigo-50 text-indigo-600 px-2 py-1 rounded-full font-bold flex items-center gap-1">
            <CalIcon size={10} /> This Week
          </span>
        </div>
        <div className="h-48 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={completionData}>
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 700, fill: '#9CA3AF' }} />
              <Tooltip cursor={{ fill: '#F9FAFB' }} contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }} />
              <Bar dataKey="tasks" fill="#6366F1" radius={[8, 8, 8, 8]} barSize={24} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>

      <section>
        <h3 className="font-bold text-gray-900 mb-4">Milestones</h3>
        <div className="space-y-3">
          {[
            { label: 'Early Bird', desc: '5 tasks completed before 9 AM', progress: 80, color: 'bg-orange-400' },
            { label: 'Focus Master', desc: '10 Pomodoro sessions finished', progress: 40, color: 'bg-indigo-500' },
            { label: 'Subject Specialist', desc: 'Study one subject for 5 hours', progress: 100, color: 'bg-green-500' },
          ].map((m, i) => (
            <div key={i} className="bg-white p-4 rounded-2xl border border-gray-50 flex items-center gap-4">
              <div className={`w-12 h-12 rounded-full shrink-0 flex items-center justify-center text-white font-bold text-lg ${m.progress === 100 ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-400'}`}>
                {m.progress === 100 ? '✓' : `${m.progress}%`}
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-sm text-gray-800">{m.label}</h4>
                <p className="text-[10px] text-gray-400">{m.desc}</p>
                <div className="mt-2 w-full h-1 bg-gray-50 rounded-full overflow-hidden">
                  <div className={`h-full ${m.color} transition-all duration-1000`} style={{ width: `${m.progress}%` }}></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Analytics;
