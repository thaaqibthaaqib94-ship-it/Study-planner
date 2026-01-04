
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../App';
import { Button } from '../components/UI';

const Onboarding: React.FC = () => {
  const { config, updateUser } = useApp();
  const navigate = useNavigate();
  const [step, setStep] = useState(0);

  const slides = config.onboarding;

  const next = () => {
    if (step < slides.length - 1) {
      setStep(step + 1);
    } else {
      updateUser({ onboarded: true });
      navigate('/dashboard');
    }
  };

  return (
    <div className="h-screen flex flex-col p-8 bg-white">
      <div className="flex justify-end">
        <button onClick={() => navigate('/dashboard')} className="text-gray-400 text-sm font-medium">Skip</button>
      </div>

      <div className="flex-1 flex flex-col justify-center items-center text-center">
        <div className="text-7xl mb-8 animate-bounce">
          {slides[step].icon}
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-4 transition-all duration-500">
          {slides[step].title}
        </h2>
        <p className="text-gray-500 text-lg font-light leading-relaxed max-w-xs transition-all duration-500">
          {slides[step].description}
        </p>
      </div>

      <div className="pb-8 space-y-6">
        <div className="flex justify-center gap-2">
          {slides.map((_, i) => (
            <div 
              key={i} 
              className={`h-1.5 transition-all duration-300 rounded-full ${i === step ? 'w-8 bg-indigo-500' : 'w-2 bg-gray-200'}`}
            ></div>
          ))}
        </div>
        <Button onClick={next} className="w-full">
          {step === slides.length - 1 ? "Let's Start" : 'Continue'}
        </Button>
      </div>
    </div>
  );
};

export default Onboarding;
