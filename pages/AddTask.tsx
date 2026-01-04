
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../App';
import { Button, Input, Card } from '../components/UI';
import { ChevronLeft, Calendar, Clock, Bookmark, Layers } from 'lucide-react';
import { Priority, Frequency } from '../types';

const AddTask: React.FC = () => {
  const { user, addTask } = useApp();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [subjectId, setSubjectId] = useState(user.subjects[0]?.id || '');
  const [priority, setPriority] = useState<Priority>(Priority.Medium);
  const [frequency, setFrequency] = useState<Frequency>(Frequency.Daily);
  const [deadline, setDeadline] = useState(new Date().toISOString().split('T')[0]);
  const [time, setTime] = useState('30');

  const handleSubmit = () => {
    if (!name) return;
    addTask({
      name,
      subjectId,
      priority,
      frequency,
      deadline,
      estimatedTime: parseInt(time)
    });
    navigate('/dashboard');
  };

  return (
    <div className="p-6 pb-32 animate-in fade-in slide-in-from-right-4 duration-500">
      <header className="flex items-center gap-4 mb-8">
        <button onClick={() => navigate(-1)} className="p-2 bg-gray-100 rounded-xl text-gray-500">
          <ChevronLeft size={24} />
        </button>
        <h1 className="text-2xl font-bold text-gray-900">Create Target</h1>
      </header>

      <div className="space-y-6">
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-2">Task Name</label>
          <Input 
            placeholder="e.g. Finish Calculus Homework" 
            value={name}
            onChange={e => setName(e.target.value)}
          />
        </div>

        <div>
          <label className="block text-sm font-bold text-gray-700 mb-3">Target Frequency</label>
          <div className="grid grid-cols-3 gap-3">
            {[Frequency.Daily, Frequency.Weekly, Frequency.Monthly].map(f => (
              <button
                key={f}
                onClick={() => setFrequency(f)}
                className={`py-3 rounded-2xl text-xs font-bold transition-all border-2 ${
                  frequency === f 
                  ? 'border-indigo-600 bg-indigo-50 text-indigo-700' 
                  : 'border-gray-50 bg-gray-50 text-gray-400'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-bold text-gray-700 mb-3">Priority Level</label>
          <div className="grid grid-cols-3 gap-3">
            {[Priority.Low, Priority.Medium, Priority.High].map(p => (
              <button
                key={p}
                onClick={() => setPriority(p)}
                className={`py-3 rounded-2xl text-xs font-bold transition-all border-2 ${
                  priority === p 
                  ? 'border-purple-600 bg-purple-50 text-purple-700' 
                  : 'border-gray-50 bg-gray-50 text-gray-400'
                }`}
              >
                {p}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2 flex items-center gap-1">
              <Calendar size={14} /> Deadline
            </label>
            <Input 
              type="date" 
              value={deadline}
              onChange={e => setDeadline(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2 flex items-center gap-1">
              <Clock size={14} /> Duration (m)
            </label>
            <Input 
              type="number" 
              value={time}
              onChange={e => setTime(e.target.value)}
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-bold text-gray-700 mb-2 flex items-center gap-1">
            <Bookmark size={14} /> Subject
          </label>
          <div className="grid grid-cols-2 gap-3">
            {user.subjects.map(s => (
              <button
                key={s.id}
                onClick={() => setSubjectId(s.id)}
                className={`p-3 rounded-2xl text-left transition-all border-2 flex items-center gap-2 ${
                  subjectId === s.id 
                  ? 'border-indigo-600 bg-white shadow-md' 
                  : 'border-transparent bg-gray-50'
                }`}
              >
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: s.color }}></div>
                <span className={`text-xs font-bold ${subjectId === s.id ? 'text-indigo-900' : 'text-gray-500'}`}>
                  {s.name}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="fixed bottom-8 left-6 right-6 max-w-md mx-auto z-50">
        <Button onClick={handleSubmit} className="w-full h-14 shadow-indigo-200">
          Confirm Target
        </Button>
      </div>
    </div>
  );
};

export default AddTask;
