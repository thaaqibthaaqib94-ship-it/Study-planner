
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../App';
import { Button, Input } from '../components/UI';
import { ChevronLeft, GraduationCap, Target } from 'lucide-react';

const Login: React.FC = () => {
  const { config, updateUser } = useApp();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [step, setStep] = useState<'auth' | 'questions'>('auth');
  
  // Onboarding questions state
  const [field, setField] = useState('');
  const [goal, setGoal] = useState('');

  const handleAuth = () => {
    // Admin check
    const isAdmin = email === 'businesssuccess1034@gmail.com' && password === '123qwe';
    updateUser({ isAdmin });
    setStep('questions');
  };

  const handleComplete = () => {
    updateUser({ 
      isLoggedIn: true, 
      profile: { fieldOfStudy: field, studyGoal: goal } 
    });
    navigate('/onboarding');
  };

  if (step === 'questions') {
    return (
      <div className="min-h-screen bg-white p-8 flex flex-col animate-in fade-in slide-in-from-bottom-4 duration-700">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Tell us about you</h2>
        <p className="text-gray-500 mb-10">Help us personalize your study flow.</p>
        
        <div className="space-y-6">
          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
              <GraduationCap size={16} /> What are you studying?
            </label>
            <Input 
              placeholder="e.g. Computer Science, Medicine..." 
              value={field}
              onChange={(e) => setField(e.target.value)}
            />
          </div>
          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
              <Target size={16} /> What is your main study goal?
            </label>
            <Input 
              placeholder="e.g. Top 1% of class, passing Finals..." 
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
            />
          </div>
          <Button onClick={handleComplete} className="w-full mt-4" disabled={!field || !goal}>
            Enter Workspace
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white p-8 flex flex-col animate-in fade-in duration-500">
      <button onClick={() => navigate(-1)} className="mb-8 text-gray-400">
        <ChevronLeft size={28} />
      </button>

      <div className="flex-1">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Welcome Back</h2>
        <p className="text-gray-500 mb-10">Sign in to sync your study progress.</p>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
            <Input 
              type="email" 
              placeholder="name@university.edu" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
            <Input 
              type="password" 
              placeholder="••••••••" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <Button onClick={handleAuth} className="w-full" disabled={!email || !password}>
            Continue
          </Button>
        </div>

        <div className="mt-8 relative">
          <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-gray-100"></div></div>
          <div className="relative flex justify-center text-sm"><span className="px-2 bg-white text-gray-400">or</span></div>
        </div>

        <div className="mt-8 space-y-4">
          <Button variant="outline" onClick={() => { updateUser({isLoggedIn: true, isAdmin: false}); navigate('/onboarding'); }} className="w-full">
            Try as Guest
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Login;
