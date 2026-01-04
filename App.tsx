
import React, { useState, useEffect, createContext, useContext } from 'react';
import { HashRouter as Router, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import { AppConfig, UserState, Task, Subject, Priority } from './types';
import { INITIAL_CONFIG, DEFAULT_SUBJECTS } from './constants';
import { Layout } from './components/Layout';

// Pages
import Splash from './pages/Splash';
import Welcome from './pages/Welcome';
import Login from './pages/Login';
import Onboarding from './pages/Onboarding';
import Dashboard from './pages/Dashboard';
import Tasks from './pages/Tasks';
import AddTask from './pages/AddTask';
import SubjectsPage from './pages/SubjectsPage';
import StudyTimer from './pages/StudyTimer';
import WeeklyPlanner from './pages/WeeklyPlanner';
import Analytics from './pages/Analytics';
import Reflection from './pages/Reflection';
import Announcements from './pages/Announcements';
import Settings from './pages/Settings';
import AdminPanel from './pages/AdminPanel';

interface AppContextType {
  config: AppConfig;
  user: UserState;
  updateConfig: (newConfig: Partial<AppConfig>) => void;
  updateUser: (newUser: Partial<UserState>) => void;
  addTask: (task: Omit<Task, 'id' | 'completed'>) => void;
  toggleTask: (id: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within an AppProvider');
  return context;
};

export default function App() {
  const [config, setConfig] = useState<AppConfig>(() => {
    const saved = localStorage.getItem('mindful_study_config');
    return saved ? JSON.parse(saved) : INITIAL_CONFIG;
  });

  const [user, setUser] = useState<UserState>(() => {
    const saved = localStorage.getItem('mindful_study_user');
    return saved ? JSON.parse(saved) : {
      tasks: [],
      subjects: DEFAULT_SUBJECTS,
      onboarded: false,
      isLoggedIn: false,
      isAdmin: false,
      settings: {
        studyDuration: 25,
        breakDuration: 5,
        dailyGoalMinutes: 120,
        notificationsEnabled: true,
        focusModeEnabled: false,
        hideTasksInFocus: false,
        theme: 'light',
        fontSize: 'medium'
      },
      reflectionHistory: []
    };
  });

  useEffect(() => {
    localStorage.setItem('mindful_study_config', JSON.stringify(config));
  }, [config]);

  useEffect(() => {
    localStorage.setItem('mindful_study_user', JSON.stringify(user));
  }, [user]);

  const updateConfig = (newConfig: Partial<AppConfig>) => setConfig(prev => ({ ...prev, ...newConfig }));
  const updateUser = (newUser: Partial<UserState>) => setUser(prev => ({ ...prev, ...newUser }));

  const addTask = (taskData: Omit<Task, 'id' | 'completed'>) => {
    const newTask: Task = {
      ...taskData,
      id: Math.random().toString(36).substr(2, 9),
      completed: false
    };
    setUser(prev => ({ ...prev, tasks: [...prev.tasks, newTask] }));
  };

  const toggleTask = (id: string) => {
    setUser(prev => ({
      ...prev,
      tasks: prev.tasks.map(t => 
        t.id === id ? { ...t, completed: !t.completed, completedAt: !t.completed ? new Date().toISOString() : undefined } : t
      )
    }));
  };

  return (
    <AppContext.Provider value={{ config, user, updateConfig, updateUser, addTask, toggleTask }}>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Splash />} />
            <Route path="/welcome" element={<Welcome />} />
            <Route path="/login" element={<Login />} />
            <Route path="/onboarding" element={<Onboarding />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/tasks" element={<Tasks />} />
            <Route path="/add-task" element={<AddTask />} />
            <Route path="/subjects" element={<SubjectsPage />} />
            <Route path="/timer" element={<StudyTimer />} />
            <Route path="/weekly" element={<WeeklyPlanner />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/reflection" element={<Reflection />} />
            <Route path="/announcements" element={<Announcements />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/admin" element={<AdminPanel />} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </Layout>
      </Router>
    </AppContext.Provider>
  );
}
