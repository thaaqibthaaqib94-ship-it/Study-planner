
import React, { useState } from 'react';
import { useApp } from '../App';
import { Card, Input } from '../components/UI';
import { Search, Filter, CheckCircle2, Circle, MoreVertical, CalendarDays } from 'lucide-react';
import { PRIORITY_COLORS } from '../constants.tsx';
import { Frequency } from '../types';

const Tasks: React.FC = () => {
  const { user, toggleTask } = useApp();
  const [search, setSearch] = useState('');
  const [activeTab, setActiveTab] = useState<'Active' | 'Completed'>('Active');
  const [activeFreq, setActiveFreq] = useState<Frequency | 'All'>('All');

  const filteredTasks = user.tasks.filter(t => {
    const matchesSearch = t.name.toLowerCase().includes(search.toLowerCase());
    const matchesTab = activeTab === 'Active' ? !t.completed : t.completed;
    const matchesFreq = activeFreq === 'All' ? true : t.frequency === activeFreq;
    return matchesSearch && matchesTab && matchesFreq;
  });

  return (
    <div className="p-6 pb-24 animate-in fade-in duration-500">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Task Library</h1>
        <div className="flex gap-2">
          {['All', Frequency.Daily, Frequency.Weekly, Frequency.Monthly].map(f => (
            <button
              key={f}
              onClick={() => setActiveFreq(f as any)}
              className={`px-3 py-1.5 rounded-full text-[10px] font-bold uppercase transition-all ${
                activeFreq === f ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-400'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="relative mb-6">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
        <Input 
          placeholder="Search targets..." 
          className="pl-12 bg-white shadow-sm"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="flex bg-gray-100 p-1 rounded-2xl mb-6">
        {['Active', 'Completed'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab as any)}
            className={`flex-1 py-2.5 rounded-xl text-sm font-semibold transition-all ${
              activeTab === tab ? 'bg-white text-indigo-600 shadow-sm' : 'text-gray-500'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {filteredTasks.length === 0 ? (
          <div className="text-center py-20 animate-in zoom-in-95 duration-700">
            <div className="text-6xl mb-4 opacity-10">📚</div>
            <p className="text-gray-400 font-medium">No {activeFreq !== 'All' ? activeFreq : ''} tasks found.</p>
          </div>
        ) : (
          filteredTasks.map(task => (
            <Card key={task.id} className="p-4 flex items-center gap-4 group hover:shadow-md transition-shadow">
              <button onClick={() => toggleTask(task.id)} className="transition-transform active:scale-90">
                {task.completed ? <CheckCircle2 className="text-indigo-500" /> : <Circle className="text-gray-300" />}
              </button>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <h4 className={`font-semibold ${task.completed ? 'line-through text-gray-400' : 'text-gray-800'}`}>
                    {task.name}
                  </h4>
                  <span className="text-[8px] bg-gray-100 text-gray-500 px-1.5 py-0.5 rounded-full font-bold uppercase">
                    {task.frequency}
                  </span>
                </div>
                <div className="flex items-center gap-3 mt-1">
                   <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                     {user.subjects.find(s => s.id === task.subjectId)?.name}
                   </span>
                   <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${PRIORITY_COLORS[task.priority]}`}>
                      {task.priority}
                    </span>
                </div>
              </div>
              <button className="text-gray-200 hover:text-gray-400 transition-colors">
                <MoreVertical size={18} />
              </button>
            </Card>
          ))
        )}
      </div>
    </div>
  );
};

export default Tasks;
