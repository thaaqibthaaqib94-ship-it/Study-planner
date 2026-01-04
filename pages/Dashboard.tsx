
import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useApp } from '../App';
import { Card, Button } from '../components/UI';
// Added Timer to imports
import { Plus, CheckCircle2, Circle, ArrowRight, Timer } from 'lucide-react';
import { PRIORITY_COLORS } from '../constants.tsx';

const Dashboard: React.FC = () => {
  const { user, config, toggleTask } = useApp();
  const navigate = useNavigate();

  const today = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
  const todaysTasks = user.tasks.filter(t => !t.completed).slice(0, 5);
  const completedToday = user.tasks.filter(t => t.completed).length;
  const progress = user.tasks.length > 0 ? (completedToday / user.tasks.length) * 100 : 0;

  return (
    <div className="p-6 space-y-6">
      <header className="flex justify-between items-start">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Hi Student!</h1>
          <p className="text-gray-400 font-medium">{today}</p>
        </div>
        <div className="bg-indigo-50 p-2 rounded-xl text-indigo-600">
          <Bell size={24} />
        </div>
      </header>

      <Card className="bg-gradient-to-br from-indigo-500 to-indigo-600 text-white border-none">
        <div className="flex justify-between items-end">
          <div>
            <p className="text-indigo-100 text-sm mb-1">Your Daily Goal</p>
            <h3 className="text-2xl font-bold">{Math.round(progress)}% Focused</h3>
          </div>
          <p className="text-indigo-100 text-sm">{completedToday}/{user.tasks.length} Completed</p>
        </div>
        <div className="mt-4 w-full h-2 bg-indigo-900/30 rounded-full overflow-hidden">
          <div 
            className="h-full bg-white transition-all duration-1000" 
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </Card>

      <section>
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-bold text-gray-900">Today's Focus</h3>
          <Link to="/tasks" className="text-indigo-600 text-sm font-medium flex items-center gap-1">
            See all <ArrowRight size={14} />
          </Link>
        </div>
        
        {todaysTasks.length === 0 ? (
          <div className="bg-white rounded-3xl p-8 border border-dashed border-gray-200 text-center">
            <p className="text-gray-400 mb-4">No tasks for today. Feeling light?</p>
            <Button variant="outline" onClick={() => navigate('/add-task')}>
              Add a Task
            </Button>
          </div>
        ) : (
          <div className="space-y-3">
            {todaysTasks.map(task => (
              <div 
                key={task.id} 
                onClick={() => toggleTask(task.id)}
                className="flex items-center gap-4 bg-white p-4 rounded-2xl shadow-sm border border-gray-50 active:scale-95 transition-all cursor-pointer"
              >
                {task.completed ? <CheckCircle2 className="text-indigo-500" /> : <Circle className="text-gray-300" />}
                <div className="flex-1">
                  <h4 className={`font-semibold ${task.completed ? 'line-through text-gray-400' : 'text-gray-800'}`}>
                    {task.name}
                  </h4>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] uppercase tracking-wider text-gray-400">
                      {user.subjects.find(s => s.id === task.subjectId)?.name}
                    </span>
                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${PRIORITY_COLORS[task.priority]}`}>
                      {task.priority}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      <div className="grid grid-cols-2 gap-4">
        <Card onClick={() => navigate('/timer')} className="text-center flex flex-col items-center justify-center gap-2 cursor-pointer active:scale-95 transition-all border-none bg-indigo-50">
          <Timer className="text-indigo-600" size={32} />
          <p className="font-bold text-indigo-900">Focus Timer</p>
        </Card>
        <Card onClick={() => navigate('/reflection')} className="text-center flex flex-col items-center justify-center gap-2 cursor-pointer active:scale-95 transition-all border-none bg-purple-50">
          <CheckCircle2 className="text-purple-600" size={32} />
          <p className="font-bold text-purple-900">Daily Review</p>
        </Card>
      </div>

      <div className="fixed bottom-24 right-6">
        <button 
          onClick={() => navigate('/add-task')}
          className="w-14 h-14 bg-indigo-600 text-white rounded-2xl shadow-xl shadow-indigo-200 flex items-center justify-center active:rotate-90 transition-all"
        >
          <Plus size={32} />
        </button>
      </div>
    </div>
  );
};

// Simple generic icons replacement for internal demo
const Bell = ({ size }: { size: number }) => <span style={{ fontSize: size }}>🔔</span>;

export default Dashboard;
