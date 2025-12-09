import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  Switch,
  TouchableOpacity,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Slider from '@react-native-community/slider';
import { OrnateHeader } from '../../src/components/OrnateHeader';
import { ParchmentCard } from '../../src/components/ParchmentCard';
import { useApp } from '../../src/context/AppContext';
import { formatDuration } from '../../src/utils/formatTime';
import { colors, spacing } from '../../src/constants/theme';
import { MIN_DURATION, MAX_DURATION } from '../../src/constants/defaults';

export default function SettingsScreen() {
  const { settings, updateSettings } = useApp();

  const handleFocusDurationChange = (value: number) => {
    updateSettings({ focusDuration: Math.round(value) * 60 });
  };

  const handleBreakDurationChange = (value: number) => {
    updateSettings({ breakDuration: Math.round(value) * 60 });
  };

  const handleLongBreakDurationChange = (value: number) => {
    updateSettings({ longBreakDuration: Math.round(value) * 60 });
  };

  return (
    <LinearGradient
      colors={[colors.background.primary, colors.background.secondary, colors.background.primary]}
      style={styles.container}
    >
      <SafeAreaView style={styles.safeArea}>
        <OrnateHeader title="Settings" subtitle="Configure your sanctum" />

        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Timer Durations */}
          <ParchmentCard style={styles.section}>
            <Text style={styles.sectionTitle}>Timer Durations</Text>

            <View style={styles.settingRow}>
              <View style={styles.settingHeader}>
                <Text style={styles.settingLabel}>Focus Duration</Text>
                <Text style={styles.settingValue}>
                  {formatDuration(settings.focusDuration)}
                </Text>
              </View>
              <Slider
                style={styles.slider}
                minimumValue={1}
                maximumValue={120}
                value={settings.focusDuration / 60}
                onSlidingComplete={handleFocusDurationChange}
                minimumTrackTintColor={colors.accent.gold}
                maximumTrackTintColor={colors.ui.border}
                thumbTintColor={colors.accent.goldLight}
              />
            </View>

            <View style={styles.divider} />

            <View style={styles.settingRow}>
              <View style={styles.settingHeader}>
                <Text style={styles.settingLabel}>Break Duration</Text>
                <Text style={styles.settingValue}>
                  {formatDuration(settings.breakDuration)}
                </Text>
              </View>
              <Slider
                style={styles.slider}
                minimumValue={1}
                maximumValue={30}
                value={settings.breakDuration / 60}
                onSlidingComplete={handleBreakDurationChange}
                minimumTrackTintColor={colors.accent.gold}
                maximumTrackTintColor={colors.ui.border}
                thumbTintColor={colors.accent.goldLight}
              />
            </View>

            <View style={styles.divider} />

            <View style={styles.settingRow}>
              <View style={styles.settingHeader}>
                <Text style={styles.settingLabel}>Long Break Duration</Text>
                <Text style={styles.settingValue}>
                  {formatDuration(settings.longBreakDuration)}
                </Text>
              </View>
              <Slider
                style={styles.slider}
                minimumValue={5}
                maximumValue={60}
                value={settings.longBreakDuration / 60}
                onSlidingComplete={handleLongBreakDurationChange}
                minimumTrackTintColor={colors.accent.gold}
                maximumTrackTintColor={colors.ui.border}
                thumbTintColor={colors.accent.goldLight}
              />
            </View>
          </ParchmentCard>

          {/* Notifications & Sounds */}
          <ParchmentCard style={styles.section}>
            <Text style={styles.sectionTitle}>Alerts</Text>

            <View style={styles.toggleRow}>
              <View>
                <Text style={styles.settingLabel}>Sound</Text>
                <Text style={styles.settingDescription}>
                  Play a chime when timer ends
                </Text>
              </View>
              <Switch
                value={settings.soundEnabled}
                onValueChange={(value) => updateSettings({ soundEnabled: value })}
                trackColor={{ false: colors.ui.border, true: colors.accent.goldDark }}
                thumbColor={settings.soundEnabled ? colors.accent.gold : colors.text.dim}
              />
            </View>

            <View style={styles.divider} />

            <View style={styles.toggleRow}>
              <View>
                <Text style={styles.settingLabel}>Vibration</Text>
                <Text style={styles.settingDescription}>
                  Vibrate when timer ends
                </Text>
              </View>
              <Switch
                value={settings.vibrationEnabled}
                onValueChange={(value) => updateSettings({ vibrationEnabled: value })}
                trackColor={{ false: colors.ui.border, true: colors.accent.goldDark }}
                thumbColor={settings.vibrationEnabled ? colors.accent.gold : colors.text.dim}
              />
            </View>

            <View style={styles.divider} />

            <View style={styles.toggleRow}>
              <View>
                <Text style={styles.settingLabel}>Notifications</Text>
                <Text style={styles.settingDescription}>
                  Alert even when app is in background
                </Text>
              </View>
              <Switch
                value={settings.notificationsEnabled}
                onValueChange={(value) => updateSettings({ notificationsEnabled: value })}
                trackColor={{ false: colors.ui.border, true: colors.accent.goldDark }}
                thumbColor={settings.notificationsEnabled ? colors.accent.gold : colors.text.dim}
              />
            </View>
          </ParchmentCard>

          {/* About */}
          <ParchmentCard style={styles.section}>
            <Text style={styles.sectionTitle}>About</Text>
            <View style={styles.aboutRow}>
              <Text style={styles.aboutLabel}>Focus Sanctum</Text>
              <Text style={styles.aboutValue}>Version 1.0.0</Text>
            </View>
            <Text style={styles.aboutDescription}>
              A focus timer inspired by the ancient arts of concentration.
              May your quests be many and your distractions few.
            </Text>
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
  section: {
    marginBottom: spacing.lg,
  },
  sectionTitle: {
    fontFamily: 'Cinzel',
    fontSize: 18,
    fontWeight: '700',
    color: colors.text.gold,
    marginBottom: spacing.md,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  settingRow: {
    marginVertical: spacing.sm,
  },
  settingHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  settingLabel: {
    fontFamily: 'Cinzel',
    fontSize: 14,
    color: colors.text.primary,
  },
  settingValue: {
    fontFamily: 'Cinzel',
    fontSize: 14,
    color: colors.text.gold,
    fontWeight: '600',
  },
  settingDescription: {
    fontFamily: 'Cinzel',
    fontSize: 12,
    color: colors.text.dim,
    marginTop: 2,
  },
  slider: {
    width: '100%',
    height: 40,
  },
  toggleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.sm,
  },
  divider: {
    height: 1,
    backgroundColor: colors.ui.divider,
    marginVertical: spacing.sm,
  },
  aboutRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  aboutLabel: {
    fontFamily: 'Cinzel',
    fontSize: 14,
    color: colors.text.primary,
    fontWeight: '600',
  },
  aboutValue: {
    fontFamily: 'Cinzel',
    fontSize: 12,
    color: colors.text.dim,
  },
  aboutDescription: {
    fontFamily: 'Cinzel',
    fontSize: 12,
    color: colors.text.secondary,
    lineHeight: 20,
    fontStyle: 'italic',
  },
  bottomPadding: {
    height: 40,
  },
});
