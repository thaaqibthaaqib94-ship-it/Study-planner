
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../App';
import { Button } from '../components/UI';

const Welcome: React.FC = () => {
  const { config } = useApp();
  const navigate = useNavigate();

  return (
    <div className="h-screen flex flex-col p-8 bg-white">
      <div className="flex-1 flex flex-col justify-center items-center text-center">
        <div className="w-64 h-64 bg-indigo-50 rounded-full flex items-center justify-center mb-12 animate-pulse">
           <img src="https://picsum.photos/seed/study/400/400" className="rounded-full opacity-70 mix-blend-multiply" alt="Study" />
        </div>
        <h1 className="text-3xl font-bold text-gray-900 mb-4 leading-tight">
          Study without stress.
        </h1>
        <p className="text-gray-500 text-lg font-light leading-relaxed px-4">
          {config.texts.welcomeMessage}
        </p>
      </div>
      
      <div className="pb-8">
        <Button 
          onClick={() => navigate('/login')} 
          className="w-full"
        >
          {config.texts.getStartedButton}
        </Button>
      </div>
    </div>
  );
};

export default Welcome;
