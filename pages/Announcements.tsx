
import React from 'react';
import { useApp } from '../App';
import { Card } from '../components/UI';
import { Star, AlertTriangle, Gift, Info } from 'lucide-react';

const Announcements: React.FC = () => {
  const { config } = useApp();

  const getIcon = (type: string) => {
    switch (type) {
      case 'Tip': return <Star className="text-yellow-500" />;
      case 'Exam': return <AlertTriangle className="text-orange-500" />;
      case 'Holiday': return <Gift className="text-pink-500" />;
      default: return <Info className="text-indigo-500" />;
    }
  };

  const getBg = (type: string) => {
    switch (type) {
      case 'Tip': return 'bg-yellow-50';
      case 'Exam': return 'bg-orange-50';
      case 'Holiday': return 'bg-pink-50';
      default: return 'bg-indigo-50';
    }
  };

  return (
    <div className="p-6 pb-24">
      <h1 className="text-2xl font-bold text-gray-900 mb-8">Announcements</h1>
      
      <div className="space-y-4">
        {config.announcements.length === 0 ? (
          <div className="text-center py-20 opacity-30">
            <Info size={48} className="mx-auto mb-4" />
            <p>No new announcements.</p>
          </div>
        ) : (
          config.announcements.map((ann) => (
            <Card key={ann.id} className={`flex gap-4 border-none shadow-none ${getBg(ann.type)}`}>
              <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm shrink-0">
                {getIcon(ann.type)}
              </div>
              <div>
                <div className="flex justify-between items-center mb-1">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">{ann.type}</span>
                  <span className="text-[10px] font-medium text-gray-400">{ann.date}</span>
                </div>
                <p className="text-sm font-semibold text-gray-800 leading-relaxed">{ann.content}</p>
              </div>
            </Card>
          ))
        )}
      </div>

      <div className="mt-12 p-6 bg-indigo-600 rounded-3xl text-white relative overflow-hidden">
        <div className="absolute right-[-20px] top-[-20px] w-32 h-32 bg-indigo-500 rounded-full blur-3xl opacity-50"></div>
        <h3 className="text-xl font-bold mb-2">Did you know?</h3>
        <p className="text-indigo-100 text-sm leading-relaxed">
          The brain retains 50% more information if you study in a different location each day.
        </p>
      </div>
    </div>
  );
};

export default Announcements;
