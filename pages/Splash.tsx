
import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../App';

const Splash: React.FC = () => {
  const { config, user } = useApp();
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      if (user.isLoggedIn) {
        navigate('/dashboard');
      } else {
        navigate('/welcome');
      }
    }, 2500);
    return () => clearTimeout(timer);
  }, [navigate, user.isLoggedIn]);

  return (
    <div className="h-screen w-full flex flex-col items-center justify-center bg-gradient-to-br from-indigo-500 to-purple-600 text-white p-6">
      <div className="animate-bounce mb-4 text-6xl">
        {config.texts.splashLogo.split(' ')[0]}
      </div>
      <h1 className="text-3xl font-bold mb-2 tracking-tight">
        {config.texts.splashLogo.split(' ')[1]}
      </h1>
      <p className="text-indigo-100 font-light opacity-80">
        {config.texts.tagline}
      </p>
      
      <div className="absolute bottom-12 flex flex-col items-center gap-2 opacity-40">
        <div className="w-1 h-1 bg-white rounded-full animate-ping"></div>
        <span className="text-[10px] uppercase tracking-widest">Entering Focus Mode</span>
      </div>
    </div>
  );
};

export default Splash;
