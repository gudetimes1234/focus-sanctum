// Default timer settings

export const DEFAULT_FOCUS_DURATION = 25 * 60; // 25 minutes in seconds
export const DEFAULT_BREAK_DURATION = 5 * 60; // 5 minutes in seconds
export const DEFAULT_LONG_BREAK_DURATION = 15 * 60; // 15 minutes in seconds
export const SESSIONS_BEFORE_LONG_BREAK = 4;

export const MIN_DURATION = 1 * 60; // 1 minute
export const MAX_DURATION = 120 * 60; // 120 minutes

export const STORAGE_KEYS = {
  SETTINGS: '@focussanctum_settings',
  STATS: '@focussanctum_stats',
  STREAK: '@focussanctum_streak',
};

export interface Settings {
  focusDuration: number;
  breakDuration: number;
  longBreakDuration: number;
  sessionsBeforeLongBreak: number;
  soundEnabled: boolean;
  vibrationEnabled: boolean;
  notificationsEnabled: boolean;
}

export interface DailyStats {
  date: string; // YYYY-MM-DD
  sessionsCompleted: number;
  totalFocusTime: number; // in seconds
}

export interface Stats {
  totalSessions: number;
  totalFocusTime: number;
  dailyStats: DailyStats[];
  currentStreak: number;
  longestStreak: number;
  lastActiveDate: string | null;
}

export const DEFAULT_SETTINGS: Settings = {
  focusDuration: DEFAULT_FOCUS_DURATION,
  breakDuration: DEFAULT_BREAK_DURATION,
  longBreakDuration: DEFAULT_LONG_BREAK_DURATION,
  sessionsBeforeLongBreak: SESSIONS_BEFORE_LONG_BREAK,
  soundEnabled: true,
  vibrationEnabled: true,
  notificationsEnabled: true,
};

export const DEFAULT_STATS: Stats = {
  totalSessions: 0,
  totalFocusTime: 0,
  dailyStats: [],
  currentStreak: 0,
  longestStreak: 0,
  lastActiveDate: null,
};
