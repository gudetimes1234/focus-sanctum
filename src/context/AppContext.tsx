import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  Settings,
  Stats,
  DailyStats,
  DEFAULT_SETTINGS,
  DEFAULT_STATS,
  STORAGE_KEYS,
} from '../constants/defaults';

type TimerMode = 'focus' | 'break' | 'longBreak';
type TimerState = 'idle' | 'running' | 'paused';

interface AppContextType {
  // Settings
  settings: Settings;
  updateSettings: (newSettings: Partial<Settings>) => Promise<void>;

  // Stats
  stats: Stats;
  incrementSession: () => Promise<void>;
  addFocusTime: (seconds: number) => Promise<void>;

  // Timer state
  timerMode: TimerMode;
  setTimerMode: (mode: TimerMode) => void;
  timerState: TimerState;
  setTimerState: (state: TimerState) => void;
  timeRemaining: number;
  setTimeRemaining: (time: number) => void;
  sessionCount: number;
  setSessionCount: (count: number) => void;

  // Loading state
  isLoading: boolean;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<Settings>(DEFAULT_SETTINGS);
  const [stats, setStats] = useState<Stats>(DEFAULT_STATS);
  const [timerMode, setTimerMode] = useState<TimerMode>('focus');
  const [timerState, setTimerState] = useState<TimerState>('idle');
  const [timeRemaining, setTimeRemaining] = useState<number>(DEFAULT_SETTINGS.focusDuration);
  const [sessionCount, setSessionCount] = useState<number>(0);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Load data from AsyncStorage on mount
  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [settingsData, statsData] = await Promise.all([
        AsyncStorage.getItem(STORAGE_KEYS.SETTINGS),
        AsyncStorage.getItem(STORAGE_KEYS.STATS),
      ]);

      if (settingsData) {
        const parsedSettings = JSON.parse(settingsData) as Settings;
        setSettings(parsedSettings);
        setTimeRemaining(parsedSettings.focusDuration);
      }

      if (statsData) {
        const parsedStats = JSON.parse(statsData) as Stats;
        // Check and update streak
        const updatedStats = checkAndUpdateStreak(parsedStats);
        setStats(updatedStats);
        if (JSON.stringify(updatedStats) !== statsData) {
          await AsyncStorage.setItem(STORAGE_KEYS.STATS, JSON.stringify(updatedStats));
        }
      }
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const checkAndUpdateStreak = (currentStats: Stats): Stats => {
    const today = new Date().toISOString().split('T')[0];
    const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];

    if (!currentStats.lastActiveDate) {
      return currentStats;
    }

    // If last active was before yesterday, reset streak
    if (currentStats.lastActiveDate < yesterday) {
      return {
        ...currentStats,
        currentStreak: 0,
      };
    }

    return currentStats;
  };

  const updateSettings = useCallback(async (newSettings: Partial<Settings>) => {
    const updated = { ...settings, ...newSettings };
    setSettings(updated);
    await AsyncStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(updated));
  }, [settings]);

  const getTodayStats = (currentStats: Stats): DailyStats | undefined => {
    const today = new Date().toISOString().split('T')[0];
    return currentStats.dailyStats.find(d => d.date === today);
  };

  const incrementSession = useCallback(async () => {
    const today = new Date().toISOString().split('T')[0];
    const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];

    setStats(prevStats => {
      const todayStats = getTodayStats(prevStats);
      let newDailyStats: DailyStats[];

      if (todayStats) {
        newDailyStats = prevStats.dailyStats.map(d =>
          d.date === today
            ? { ...d, sessionsCompleted: d.sessionsCompleted + 1 }
            : d
        );
      } else {
        newDailyStats = [
          ...prevStats.dailyStats,
          { date: today, sessionsCompleted: 1, totalFocusTime: 0 },
        ];
      }

      // Update streak
      let newStreak = prevStats.currentStreak;
      if (prevStats.lastActiveDate === null || prevStats.lastActiveDate === yesterday) {
        newStreak = prevStats.currentStreak + 1;
      } else if (prevStats.lastActiveDate !== today) {
        newStreak = 1;
      }

      const updatedStats: Stats = {
        ...prevStats,
        totalSessions: prevStats.totalSessions + 1,
        dailyStats: newDailyStats,
        currentStreak: newStreak,
        longestStreak: Math.max(prevStats.longestStreak, newStreak),
        lastActiveDate: today,
      };

      // Save to AsyncStorage
      AsyncStorage.setItem(STORAGE_KEYS.STATS, JSON.stringify(updatedStats));

      return updatedStats;
    });
  }, []);

  const addFocusTime = useCallback(async (seconds: number) => {
    const today = new Date().toISOString().split('T')[0];

    setStats(prevStats => {
      const todayStats = getTodayStats(prevStats);
      let newDailyStats: DailyStats[];

      if (todayStats) {
        newDailyStats = prevStats.dailyStats.map(d =>
          d.date === today
            ? { ...d, totalFocusTime: d.totalFocusTime + seconds }
            : d
        );
      } else {
        newDailyStats = [
          ...prevStats.dailyStats,
          { date: today, sessionsCompleted: 0, totalFocusTime: seconds },
        ];
      }

      const updatedStats: Stats = {
        ...prevStats,
        totalFocusTime: prevStats.totalFocusTime + seconds,
        dailyStats: newDailyStats,
      };

      AsyncStorage.setItem(STORAGE_KEYS.STATS, JSON.stringify(updatedStats));

      return updatedStats;
    });
  }, []);

  const value: AppContextType = {
    settings,
    updateSettings,
    stats,
    incrementSession,
    addFocusTime,
    timerMode,
    setTimerMode,
    timerState,
    setTimerState,
    timeRemaining,
    setTimeRemaining,
    sessionCount,
    setSessionCount,
    isLoading,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
