import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Svg, { Rect, Text as SvgText, Line } from 'react-native-svg';
import { OrnateHeader } from '../../src/components/OrnateHeader';
import { ParchmentCard } from '../../src/components/ParchmentCard';
import { useApp } from '../../src/context/AppContext';
import { formatDuration, formatDate, getLastNDays } from '../../src/utils/formatTime';
import { colors, spacing } from '../../src/constants/theme';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const CHART_WIDTH = SCREEN_WIDTH - spacing.lg * 4;
const CHART_HEIGHT = 150;
const BAR_WIDTH = 30;

export default function StatsScreen() {
  const { stats } = useApp();

  // Get last 7 days of data
  const last7Days = getLastNDays(7).reverse();
  const weekData = last7Days.map(date => {
    const dayStats = stats.dailyStats.find(d => d.date === date);
    return {
      date,
      sessions: dayStats?.sessionsCompleted || 0,
      focusTime: dayStats?.totalFocusTime || 0,
    };
  });

  const maxSessions = Math.max(...weekData.map(d => d.sessions), 1);

  // Calculate weekly totals
  const weeklyTotalSessions = weekData.reduce((sum, d) => sum + d.sessions, 0);
  const weeklyTotalTime = weekData.reduce((sum, d) => sum + d.focusTime, 0);

  return (
    <LinearGradient
      colors={[colors.background.primary, colors.background.secondary, colors.background.primary]}
      style={styles.container}
    >
      <SafeAreaView style={styles.safeArea}>
        <OrnateHeader title="Journal" subtitle="Your chronicle of focus" />

        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Summary Stats */}
          <View style={styles.summaryRow}>
            <ParchmentCard style={styles.summaryCard}>
              <Text style={styles.summaryLabel}>Total Quests</Text>
              <Text style={styles.summaryValue}>{stats.totalSessions}</Text>
            </ParchmentCard>

            <ParchmentCard style={styles.summaryCard}>
              <Text style={styles.summaryLabel}>Total Focus</Text>
              <Text style={styles.summaryValueSmall}>
                {formatDuration(stats.totalFocusTime)}
              </Text>
            </ParchmentCard>
          </View>

          {/* Streak Cards */}
          <View style={styles.streakRow}>
            <ParchmentCard style={styles.streakCard}>
              <View style={styles.streakContent}>
                <Text style={styles.streakEmoji}>🔥</Text>
                <View>
                  <Text style={styles.streakValue}>{stats.currentStreak}</Text>
                  <Text style={styles.streakLabel}>Current Streak</Text>
                </View>
              </View>
            </ParchmentCard>

            <ParchmentCard style={styles.streakCard}>
              <View style={styles.streakContent}>
                <Text style={styles.streakEmoji}>⚔️</Text>
                <View>
                  <Text style={styles.streakValue}>{stats.longestStreak}</Text>
                  <Text style={styles.streakLabel}>Best Streak</Text>
                </View>
              </View>
            </ParchmentCard>
          </View>

          {/* Weekly Chart */}
          <ParchmentCard style={styles.chartSection}>
            <Text style={styles.sectionTitle}>This Week's Quests</Text>

            <View style={styles.chartContainer}>
              <Svg width={CHART_WIDTH} height={CHART_HEIGHT + 40}>
                {/* Grid lines */}
                {[0, 1, 2, 3, 4].map(i => (
                  <Line
                    key={i}
                    x1={0}
                    y1={CHART_HEIGHT - (i / 4) * CHART_HEIGHT}
                    x2={CHART_WIDTH}
                    y2={CHART_HEIGHT - (i / 4) * CHART_HEIGHT}
                    stroke={colors.ui.border}
                    strokeWidth={1}
                    strokeDasharray="4,4"
                    opacity={0.5}
                  />
                ))}

                {/* Bars */}
                {weekData.map((day, i) => {
                  const barHeight = (day.sessions / maxSessions) * (CHART_HEIGHT - 20);
                  const x = (i / 7) * CHART_WIDTH + (CHART_WIDTH / 7 - BAR_WIDTH) / 2;
                  const y = CHART_HEIGHT - barHeight;

                  return (
                    <React.Fragment key={day.date}>
                      {/* Bar background */}
                      <Rect
                        x={x}
                        y={20}
                        width={BAR_WIDTH}
                        height={CHART_HEIGHT - 20}
                        fill={colors.ui.border}
                        opacity={0.3}
                        rx={4}
                      />

                      {/* Bar fill */}
                      {day.sessions > 0 && (
                        <Rect
                          x={x}
                          y={y}
                          width={BAR_WIDTH}
                          height={barHeight}
                          fill={colors.accent.gold}
                          rx={4}
                        />
                      )}

                      {/* Session count */}
                      <SvgText
                        x={x + BAR_WIDTH / 2}
                        y={y - 5}
                        fill={colors.text.gold}
                        fontSize={10}
                        fontWeight="bold"
                        textAnchor="middle"
                      >
                        {day.sessions > 0 ? day.sessions : ''}
                      </SvgText>

                      {/* Day label */}
                      <SvgText
                        x={x + BAR_WIDTH / 2}
                        y={CHART_HEIGHT + 20}
                        fill={colors.text.secondary}
                        fontSize={10}
                        textAnchor="middle"
                      >
                        {new Date(day.date).toLocaleDateString('en-US', { weekday: 'short' }).slice(0, 2)}
                      </SvgText>
                    </React.Fragment>
                  );
                })}
              </Svg>
            </View>

            {/* Weekly summary */}
            <View style={styles.weeklySummary}>
              <View style={styles.weeklyStat}>
                <Text style={styles.weeklyStatLabel}>Sessions</Text>
                <Text style={styles.weeklyStatValue}>{weeklyTotalSessions}</Text>
              </View>
              <View style={styles.weeklyDivider} />
              <View style={styles.weeklyStat}>
                <Text style={styles.weeklyStatLabel}>Focus Time</Text>
                <Text style={styles.weeklyStatValue}>
                  {formatDuration(weeklyTotalTime)}
                </Text>
              </View>
            </View>
          </ParchmentCard>

          {/* Recent Activity */}
          <ParchmentCard style={styles.activitySection}>
            <Text style={styles.sectionTitle}>Recent Chronicles</Text>

            {stats.dailyStats.length === 0 ? (
              <Text style={styles.emptyText}>
                No quests completed yet. Begin your journey!
              </Text>
            ) : (
              [...stats.dailyStats]
                .sort((a, b) => b.date.localeCompare(a.date))
                .slice(0, 10)
                .map((day, i) => (
                  <View key={day.date}>
                    {i > 0 && <View style={styles.activityDivider} />}
                    <View style={styles.activityRow}>
                      <View>
                        <Text style={styles.activityDate}>{formatDate(day.date)}</Text>
                        <Text style={styles.activityDetail}>
                          {formatDuration(day.totalFocusTime)} of focus
                        </Text>
                      </View>
                      <View style={styles.activityStats}>
                        <Text style={styles.activitySessions}>
                          {day.sessionsCompleted}
                        </Text>
                        <Text style={styles.activityLabel}>quests</Text>
                      </View>
                    </View>
                  </View>
                ))
            )}
          </ParchmentCard>

          <View style={styles.bottomPadding} />
        </ScrollView>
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
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: spacing.lg,
  },
  summaryRow: {
    flexDirection: 'row',
    gap: spacing.md,
    marginBottom: spacing.md,
  },
  summaryCard: {
    flex: 1,
    alignItems: 'center',
  },
  summaryLabel: {
    fontFamily: 'Cinzel',
    fontSize: 11,
    color: colors.text.secondary,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: spacing.xs,
  },
  summaryValue: {
    fontFamily: 'Cinzel',
    fontSize: 36,
    fontWeight: '700',
    color: colors.text.gold,
  },
  summaryValueSmall: {
    fontFamily: 'Cinzel',
    fontSize: 20,
    fontWeight: '700',
    color: colors.text.gold,
  },
  streakRow: {
    flexDirection: 'row',
    gap: spacing.md,
    marginBottom: spacing.lg,
  },
  streakCard: {
    flex: 1,
  },
  streakContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  streakEmoji: {
    fontSize: 28,
  },
  streakValue: {
    fontFamily: 'Cinzel',
    fontSize: 24,
    fontWeight: '700',
    color: colors.text.gold,
  },
  streakLabel: {
    fontFamily: 'Cinzel',
    fontSize: 10,
    color: colors.text.dim,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  chartSection: {
    marginBottom: spacing.lg,
  },
  sectionTitle: {
    fontFamily: 'Cinzel',
    fontSize: 16,
    fontWeight: '700',
    color: colors.text.gold,
    marginBottom: spacing.md,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  chartContainer: {
    alignItems: 'center',
    marginVertical: spacing.sm,
  },
  weeklySummary: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: spacing.md,
    paddingTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.ui.divider,
  },
  weeklyStat: {
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
  },
  weeklyStatLabel: {
    fontFamily: 'Cinzel',
    fontSize: 10,
    color: colors.text.dim,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  weeklyStatValue: {
    fontFamily: 'Cinzel',
    fontSize: 18,
    fontWeight: '700',
    color: colors.text.primary,
    marginTop: spacing.xs,
  },
  weeklyDivider: {
    width: 1,
    height: 40,
    backgroundColor: colors.ui.border,
  },
  activitySection: {
    marginBottom: spacing.lg,
  },
  emptyText: {
    fontFamily: 'Cinzel',
    fontSize: 14,
    color: colors.text.dim,
    fontStyle: 'italic',
    textAlign: 'center',
    paddingVertical: spacing.lg,
  },
  activityRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.sm,
  },
  activityDate: {
    fontFamily: 'Cinzel',
    fontSize: 14,
    color: colors.text.primary,
    fontWeight: '600',
  },
  activityDetail: {
    fontFamily: 'Cinzel',
    fontSize: 12,
    color: colors.text.dim,
    marginTop: 2,
  },
  activityStats: {
    alignItems: 'center',
  },
  activitySessions: {
    fontFamily: 'Cinzel',
    fontSize: 20,
    fontWeight: '700',
    color: colors.text.gold,
  },
  activityLabel: {
    fontFamily: 'Cinzel',
    fontSize: 10,
    color: colors.text.dim,
    textTransform: 'uppercase',
  },
  activityDivider: {
    height: 1,
    backgroundColor: colors.ui.divider,
  },
  bottomPadding: {
    height: 40,
  },
});
