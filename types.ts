
export enum Priority {
  Low = 'Low',
  Medium = 'Medium',
  High = 'High'
}

export enum Frequency {
  Daily = 'Daily',
  Weekly = 'Weekly',
  Monthly = 'Monthly'
}

export interface Task {
  id: string;
  name: string;
  subjectId: string;
  priority: Priority;
  frequency: Frequency;
  deadline: string;
  estimatedTime: number; // in minutes
  completed: boolean;
  completedAt?: string;
}

export interface Subject {
  id: string;
  name: string;
  color: string;
}

export interface OnboardingSlide {
  title: string;
  description: string;
  icon: string;
}

export interface Announcement {
  id: string;
  type: 'Tip' | 'Exam' | 'Motivation' | 'Holiday';
  content: string;
  date: string;
}

export interface AppConfig {
  primaryColor: string;
  secondaryColor: string;
  enabledPages: string[];
  texts: {
    tagline: string;
    welcomeMessage: string;
    getStartedButton: string;
    splashLogo: string;
  };
  onboarding: OnboardingSlide[];
  timerPresets: number[];
  reflectionQuestions: string[];
  announcements: Announcement[];
  showCharts: boolean;
  allowGuest: boolean;
  allowGoogle: boolean;
  // Admin Defaults
  defaultStudyDuration: number;
  defaultBreakDuration: number;
  maxNotificationReminders: number;
  availableThemes: string[];
}

export interface UserState {
  tasks: Task[];
  subjects: Subject[];
  onboarded: boolean;
  isLoggedIn: boolean;
  isAdmin: boolean;
  nickname?: string;
  profile?: {
    fieldOfStudy: string;
    studyGoal: string;
  };
  settings: {
    studyDuration: number;
    breakDuration: number;
    dailyGoalMinutes: number;
    notificationsEnabled: boolean;
    focusModeEnabled: boolean;
    hideTasksInFocus: boolean;
    theme: 'light' | 'dark' | 'system';
    fontSize: 'small' | 'medium' | 'large';
  };
  reflectionHistory: { date: string; answers: Record<string, string> }[];
}
