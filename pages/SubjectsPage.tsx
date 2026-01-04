
import React from 'react';
import { useApp } from '../App';
import { Card, Button } from '../components/UI';
import { Plus, BookOpen } from 'lucide-react';

const SubjectsPage: React.FC = () => {
  const { user } = useApp();

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Your Subjects</h1>
        <Button variant="outline" className="px-4 py-2 text-xs">Manage</Button>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {user.subjects.map(subject => {
          const taskCount = user.tasks.filter(t => t.subjectId === subject.id && !t.completed).length;
          return (
            <Card key={subject.id} className="flex items-center gap-4 relative overflow-hidden group">
              <div 
                className="absolute left-0 top-0 bottom-0 w-1.5"
                style={{ backgroundColor: subject.color }}
              ></div>
              <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-white" style={{ backgroundColor: subject.color + '20' }}>
                <BookOpen size={24} style={{ color: subject.color }} />
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-gray-800">{subject.name}</h3>
                <p className="text-sm text-gray-400 font-medium">{taskCount} tasks pending</p>
              </div>
              <button className="p-2 rounded-xl hover:bg-gray-50 text-gray-300">
                <Plus size={20} />
              </button>
            </Card>
          );
        })}
        
        <button className="border-2 border-dashed border-gray-200 rounded-3xl p-8 flex flex-col items-center justify-center gap-2 text-gray-400 hover:bg-gray-50 transition-all">
          <Plus size={32} />
          <span className="font-semibold">Add New Subject</span>
        </button>
      </div>
    </div>
  );
};

export default SubjectsPage;
