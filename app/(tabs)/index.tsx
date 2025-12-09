import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  SafeAreaView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MagicSeal } from '../../src/components/MagicSeal';
import { StoneButton } from '../../src/components/StoneButton';
import { OrnateHeader } from '../../src/components/OrnateHeader';
import { ParchmentCard } from '../../src/components/ParchmentCard';
import { useTimer } from '../../src/hooks/useTimer';
import { useApp } from '../../src/context/AppContext';
import { formatTime } from '../../src/utils/formatTime';
import { colors, spacing } from '../../src/constants/theme';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const SEAL_SIZE = Math.min(SCREEN_WIDTH * 0.75, 320);

export default function TimerScreen() {
  const {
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
  } = useTimer();

  const { stats } = useApp();

  const getModeTitle = () => {
    switch (timerMode) {
      case 'focus':
        return 'Focus Quest';
      case 'break':
        return 'Short Rest';
      case 'longBreak':
        return 'Long Rest';
    }
  };

  const getModeSubtitle = () => {
    switch (timerMode) {
      case 'focus':
        return 'Channel your concentration';
      case 'break':
        return 'Restore your energy';
      case 'longBreak':
        return 'A well-deserved respite';
    }
  };

  const isRunning = timerState === 'running';
  const isPaused = timerState === 'paused';
  const isIdle = timerState === 'idle';

  // Get today's sessions
  const today = new Date().toISOString().split('T')[0];
  const todayStats = stats.dailyStats.find(d => d.date === today);
  const todaySessions = todayStats?.sessionsCompleted || 0;

  return (
    <LinearGradient
      colors={[colors.background.primary, colors.background.secondary, colors.background.primary]}
      style={styles.container}
    >
      <SafeAreaView style={styles.safeArea}>
        {/* Header */}
        <OrnateHeader title={getModeTitle()} subtitle={getModeSubtitle()} />

        {/* Timer Display */}
        <View style={styles.timerContainer}>
          <MagicSeal
            size={SEAL_SIZE}
            progress={progress}
            isActive={!isIdle}
            mode={timerMode}
          />

          {/* Time display overlay */}
          <View style={styles.timeOverlay}>
            <Text style={styles.timeText}>{formatTime(timeRemaining)}</Text>
            <Text style={styles.modeText}>
              {timerMode === 'focus' ? 'FOCUS' : 'REST'}
            </Text>
          </View>
        </View>

        {/* Controls */}
        <View style={styles.controls}>
          {isIdle && (
            <StoneButton
              title="Begin Quest"
              onPress={start}
              variant="primary"
              size="large"
            />
          )}

          {isRunning && (
            <View style={styles.buttonRow}>
              <StoneButton
                title="Pause"
                onPress={pause}
                variant="secondary"
                size="medium"
                style={styles.controlButton}
              />
              <StoneButton
                title="Abandon"
                onPress={reset}
                variant="danger"
                size="medium"
                style={styles.controlButton}
              />
            </View>
          )}

          {isPaused && (
            <View style={styles.buttonRow}>
              <StoneButton
                title="Resume"
                onPress={start}
                variant="primary"
                size="medium"
                style={styles.controlButton}
              />
              <StoneButton
                title="Reset"
                onPress={reset}
                variant="secondary"
                size="medium"
                style={styles.controlButton}
              />
            </View>
          )}

          {/* Skip button */}
          {isIdle && (
            <View style={styles.skipContainer}>
              {timerMode === 'focus' ? (
                <StoneButton
                  title="Skip to Rest"
                  onPress={skipToBreak}
                  variant="secondary"
                  size="small"
                />
              ) : (
                <StoneButton
                  title="Skip to Focus"
                  onPress={skipToFocus}
                  variant="secondary"
                  size="small"
                />
              )}
            </View>
          )}
        </View>

        {/* Stats Cards */}
        <View style={styles.statsContainer}>
          <ParchmentCard style={styles.statCard}>
            <Text style={styles.statLabel}>Quests Today</Text>
            <Text style={styles.statValue}>{todaySessions}</Text>
          </ParchmentCard>

          <ParchmentCard style={styles.statCard}>
            <Text style={styles.statLabel}>Days of Discipline</Text>
            <Text style={styles.statValue}>{stats.currentStreak}</Text>
          </ParchmentCard>
        </View>

        {/* Session indicator */}
        <View style={styles.sessionIndicator}>
          <Text style={styles.sessionText}>
            Session {(sessionCount % 4) + 1} of 4
          </Text>
          <View style={styles.sessionDots}>
            {[0, 1, 2, 3].map(i => (
              <View
                key={i}
                style={[
                  styles.sessionDot,
                  i <= sessionCount % 4 && styles.sessionDotActive,
                ]}
              />
            ))}
          </View>
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
    alignItems: 'center',
  },
  timerContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: spacing.lg,
  },
  timeOverlay: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
  },
  timeText: {
    fontFamily: 'Cinzel',
    fontSize: 48,
    fontWeight: '700',
    color: colors.text.primary,
    letterSpacing: 2,
  },
  modeText: {
    fontFamily: 'Cinzel',
    fontSize: 14,
    color: colors.text.secondary,
    letterSpacing: 4,
    marginTop: spacing.xs,
  },
  controls: {
    alignItems: 'center',
    marginVertical: spacing.lg,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  controlButton: {
    minWidth: 130,
  },
  skipContainer: {
    marginTop: spacing.lg,
    opacity: 0.8,
  },
  statsContainer: {
    flexDirection: 'row',
    paddingHorizontal: spacing.lg,
    gap: spacing.md,
    marginTop: spacing.md,
  },
  statCard: {
    flex: 1,
    alignItems: 'center',
  },
  statLabel: {
    fontFamily: 'Cinzel',
    fontSize: 11,
    color: colors.text.secondary,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: spacing.xs,
  },
  statValue: {
    fontFamily: 'Cinzel',
    fontSize: 32,
    fontWeight: '700',
    color: colors.text.gold,
  },
  sessionIndicator: {
    alignItems: 'center',
    marginTop: spacing.xl,
  },
  sessionText: {
    fontFamily: 'Cinzel',
    fontSize: 12,
    color: colors.text.dim,
    marginBottom: spacing.sm,
  },
  sessionDots: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  sessionDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: colors.ui.border,
    borderWidth: 1,
    borderColor: colors.ui.borderLight,
  },
  sessionDotActive: {
    backgroundColor: colors.accent.gold,
    borderColor: colors.accent.goldLight,
  },
});
