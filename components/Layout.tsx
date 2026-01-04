
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, List, PieChart, Bell, Settings, Calendar, Timer } from 'lucide-react';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const activePath = location.pathname;

  const navItems = [
    { icon: <Home size={20} />, label: 'Today', path: '/dashboard' },
    { icon: <List size={20} />, label: 'Tasks', path: '/tasks' },
    { icon: <Calendar size={20} />, label: 'Weekly', path: '/weekly' },
    { icon: <Timer size={20} />, label: 'Focus', path: '/timer' },
    { icon: <PieChart size={20} />, label: 'Stats', path: '/analytics' },
    { icon: <Settings size={20} />, label: 'Settings', path: '/settings' },
  ];

  // Don't show nav on splash/welcome/login/onboarding
  const hideNav = ['/', '/welcome', '/login', '/onboarding'].includes(activePath);

  if (hideNav) return <>{children}</>;

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 max-w-md mx-auto relative shadow-xl overflow-hidden">
      <main className="flex-1 pb-20 overflow-y-auto hide-scrollbar">
        {children}
      </main>
      
      <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white border-t border-gray-100 flex justify-around items-center py-3 px-1 z-50">
        {navItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`flex flex-col items-center gap-1 transition-colors flex-1 ${
              activePath === item.path ? 'text-indigo-600' : 'text-gray-400'
            }`}
          >
            {item.icon}
            <span className="text-[9px] font-medium">{item.label}</span>
          </Link>
        ))}
      </nav>
    </div>
  );
};
