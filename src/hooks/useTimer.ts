import { useEffect, useRef, useCallback } from 'react';
import { AppState, AppStateStatus } from 'react-native';
import * as Haptics from 'expo-haptics';
import { Audio } from 'expo-av';
import * as Notifications from 'expo-notifications';
import { useApp } from '../context/AppContext';

// Configure notifications
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export function useTimer() {
  const {
    settings,
    timerMode,
    setTimerMode,
    timerState,
    setTimerState,
    timeRemaining,
    setTimeRemaining,
    sessionCount,
    setSessionCount,
    incrementSession,
    addFocusTime,
  } = useApp();

  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const soundRef = useRef<Audio.Sound | null>(null);
  const appStateRef = useRef<AppStateStatus>(AppState.currentState);
  const backgroundTimeRef = useRef<number | null>(null);
  const focusTimeAccumulated = useRef<number>(0);

  // Get the duration for the current mode
  const getCurrentDuration = useCallback(() => {
    switch (timerMode) {
      case 'focus':
        return settings.focusDuration;
      case 'break':
        return settings.breakDuration;
      case 'longBreak':
        return settings.longBreakDuration;
      default:
        return settings.focusDuration;
    }
  }, [timerMode, settings]);

  // Load sound
  useEffect(() => {
    async function loadSound() {
      try {
        const { sound } = await Audio.Sound.createAsync(
          require('../../assets/sounds/timer-complete.wav')
        );
        soundRef.current = sound;
      } catch (error) {
        // Sound file might not exist yet, that's okay
        console.log('Sound not loaded:', error);
      }
    }
    loadSound();

    return () => {
      if (soundRef.current) {
        soundRef.current.unloadAsync();
      }
    };
  }, []);

  // Handle app state changes (background/foreground)
  useEffect(() => {
    const subscription = AppState.addEventListener('change', (nextAppState) => {
      if (
        appStateRef.current.match(/active/) &&
        nextAppState.match(/inactive|background/)
      ) {
        // App is going to background
        if (timerState === 'running') {
          backgroundTimeRef.current = Date.now();
          // Schedule notification for when timer ends
          if (settings.notificationsEnabled) {
            scheduleTimerNotification(timeRemaining);
          }
        }
      } else if (
        appStateRef.current.match(/inactive|background/) &&
        nextAppState === 'active'
      ) {
        // App is coming to foreground
        if (backgroundTimeRef.current && timerState === 'running') {
          const elapsed = Math.floor((Date.now() - backgroundTimeRef.current) / 1000);
          const newTime = Math.max(0, timeRemaining - elapsed);
          setTimeRemaining(newTime);

          if (timerMode === 'focus') {
            focusTimeAccumulated.current += elapsed;
          }

          if (newTime === 0) {
            handleTimerComplete();
          }

          // Cancel scheduled notification
          Notifications.cancelAllScheduledNotificationsAsync();
        }
        backgroundTimeRef.current = null;
      }
      appStateRef.current = nextAppState;
    });

    return () => {
      subscription.remove();
    };
  }, [timerState, timeRemaining, timerMode, settings.notificationsEnabled]);

  const scheduleTimerNotification = async (seconds: number) => {
    try {
      await Notifications.scheduleNotificationAsync({
        content: {
          title: timerMode === 'focus' ? 'Quest Complete!' : 'Break Over!',
          body: timerMode === 'focus'
            ? 'Your focus session has ended. Time for a rest.'
            : 'Break time is over. Ready for another quest?',
          sound: 'timer-complete.wav',
        },
        trigger: {
          type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
          seconds,
        },
      });
    } catch (error) {
      console.log('Failed to schedule notification:', error);
    }
  };

  // Main timer interval
  useEffect(() => {
    if (timerState === 'running') {
      intervalRef.current = setInterval(() => {
        setTimeRemaining((prev: number) => {
          if (prev <= 1) {
            handleTimerComplete();
            return 0;
          }
          if (timerMode === 'focus') {
            focusTimeAccumulated.current += 1;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [timerState, timerMode]);

  const handleTimerComplete = useCallback(async () => {
    setTimerState('idle');

    // Play sound
    if (settings.soundEnabled && soundRef.current) {
      try {
        await soundRef.current.replayAsync();
      } catch (error) {
        console.log('Failed to play sound:', error);
      }
    }

    // Vibrate
    if (settings.vibrationEnabled) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    }

    if (timerMode === 'focus') {
      // Save accumulated focus time
      if (focusTimeAccumulated.current > 0) {
        await addFocusTime(focusTimeAccumulated.current);
        focusTimeAccumulated.current = 0;
      }

      // Increment session count
      await incrementSession();
      const newSessionCount = sessionCount + 1;
      setSessionCount(newSessionCount);

      // Determine next break type
      if (newSessionCount % settings.sessionsBeforeLongBreak === 0) {
        setTimerMode('longBreak');
        setTimeRemaining(settings.longBreakDuration);
      } else {
        setTimerMode('break');
        setTimeRemaining(settings.breakDuration);
      }
    } else {
      // Break ended, back to focus
      setTimerMode('focus');
      setTimeRemaining(settings.focusDuration);
    }
  }, [
    timerMode,
    sessionCount,
    settings,
    incrementSession,
    addFocusTime,
  ]);

  const start = useCallback(() => {
    setTimerState('running');
  }, []);

  const pause = useCallback(() => {
    setTimerState('paused');
    // Save focus time accumulated so far
    if (timerMode === 'focus' && focusTimeAccumulated.current > 0) {
      addFocusTime(focusTimeAccumulated.current);
      focusTimeAccumulated.current = 0;
    }
  }, [timerMode, addFocusTime]);

  const reset = useCallback(() => {
    setTimerState('idle');
    setTimeRemaining(getCurrentDuration());
    focusTimeAccumulated.current = 0;
  }, [getCurrentDuration]);

  const skipToBreak = useCallback(() => {
    setTimerState('idle');
    setTimerMode('break');
    setTimeRemaining(settings.breakDuration);
    focusTimeAccumulated.current = 0;
  }, [settings.breakDuration]);

  const skipToFocus = useCallback(() => {
    setTimerState('idle');
    setTimerMode('focus');
    setTimeRemaining(settings.focusDuration);
    focusTimeAccumulated.current = 0;
  }, [settings.focusDuration]);

  // Calculate progress (0 to 1)
  const progress = 1 - timeRemaining / getCurrentDuration();

  return {
    timerMode,
    timerState,
    timeRemaining,
    sessionCount,
    progress,
    start,
    pause,
    reset,
    skipToBreak,
    skipToFocus,
  };
}
