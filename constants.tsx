
import React from 'react';
import { AppConfig, Priority, Subject } from './types';

export const INITIAL_CONFIG: AppConfig = {
  primaryColor: '#6366F1', // Indigo 500
  secondaryColor: '#A855F7', // Purple 500
  enabledPages: [
    'splash', 'welcome', 'login', 'onboarding', 'dashboard',
    'tasks', 'add-task', 'subjects', 'timer', 'weekly',
    'analytics', 'reflection', 'announcements', 'settings'
  ],
  texts: {
    tagline: 'Study without stress.',
    welcomeMessage: 'Take back control of your learning journey with a calm, psychology-backed planner.',
    getStartedButton: 'Begin Your Journey',
    splashLogo: '🧠 MindfulStudy'
  },
  onboarding: [
    { title: 'Plan your studies', description: 'Break down large goals into manageable bite-sized tasks.', icon: '📚' },
    { title: 'Focus better', description: 'Our distraction-free timer helps you enter the flow state.', icon: '⏱️' },
    { title: 'Track progress', description: 'Visual growth without the pressure of streaks or guilt.', icon: '📈' }
  ],
  timerPresets: [25, 45, 60],
  reflectionQuestions: [
    'What went well today?',
    'What was difficult?',
    'What will I try differently tomorrow?'
  ],
  announcements: [
    { id: '1', type: 'Tip', content: 'Try active recall: testing yourself is better than rereading.', date: '2024-05-20' },
    { id: '2', type: 'Motivation', content: 'Progress is progress, no matter how small.', date: '2024-05-21' }
  ],
  showCharts: true,
  allowGuest: true,
  allowGoogle: true,
  // Admin Defaults
  defaultStudyDuration: 25,
  defaultBreakDuration: 5,
  maxNotificationReminders: 3,
  availableThemes: ['Soft Blue', 'Lavender', 'Mint Green', 'Peach']
};

export const DEFAULT_SUBJECTS: Subject[] = [
  { id: 'math', name: 'Mathematics', color: '#6366F1' },
  { id: 'sci', name: 'Science', color: '#10B981' },
  { id: 'eng', name: 'English', color: '#F59E0B' },
  { id: 'his', name: 'History', color: '#EC4899' }
];

export const PRIORITY_COLORS = {
  [Priority.Low]: 'bg-blue-100 text-blue-700',
  [Priority.Medium]: 'bg-indigo-100 text-indigo-700',
  [Priority.High]: 'bg-purple-100 text-purple-700',
};
