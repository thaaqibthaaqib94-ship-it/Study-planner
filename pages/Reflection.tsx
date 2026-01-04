
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../App';
import { Button, Card } from '../components/UI';
import { Heart } from 'lucide-react';

const Reflection: React.FC = () => {
  // Added user to destructuring
  const { config, user, updateUser } = useApp();
  const navigate = useNavigate();
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    updateUser({
      reflectionHistory: [
        { date: new Date().toISOString(), answers },
        ...(user?.reflectionHistory || [])
      ]
    });
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="h-screen flex flex-col items-center justify-center p-8 text-center bg-white">
        <div className="w-24 h-24 bg-green-50 text-green-500 rounded-full flex items-center justify-center mb-6 animate-bounce">
          <Heart size={48} fill="currentColor" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Great Self-Awareness!</h2>
        <p className="text-gray-500 mb-8">Reflecting on your day is the best way to improve your mental clarity and study habits.</p>
        <Button onClick={() => navigate('/dashboard')} className="w-full">Back to Dashboard</Button>
      </div>
    );
  }

  return (
    <div className="p-6 pb-24 space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Daily Reflection</h1>
        <p className="text-gray-400">Take 2 minutes to pause and process.</p>
      </div>

      <div className="space-y-6">
        {config.reflectionQuestions.map((q, idx) => (
          <div key={idx}>
            <label className="block text-sm font-bold text-gray-700 mb-3">{q}</label>
            <textarea
              rows={3}
              className="w-full bg-gray-50 border-none rounded-2xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none transition-all resize-none"
              placeholder="Write your thoughts..."
              onChange={(e) => setAnswers({ ...answers, [q]: e.target.value })}
            ></textarea>
          </div>
        ))}
      </div>

      <Button onClick={handleSubmit} className="w-full shadow-indigo-100">
        Complete Reflection
      </Button>

      <p className="text-center text-xs text-gray-300">Your reflections are private and stored only on this device.</p>
    </div>
  );
};

export default Reflection;
