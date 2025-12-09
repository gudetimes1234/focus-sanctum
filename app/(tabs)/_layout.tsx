import { Tabs } from 'expo-router';
import { View, StyleSheet } from 'react-native';
import Svg, { Path, Circle, G } from 'react-native-svg';
import { colors } from '../../src/constants/theme';

// Custom tab icons with Oblivion style
function TimerIcon({ focused }: { focused: boolean }) {
  const color = focused ? colors.accent.gold : colors.text.dim;
  return (
    <Svg width={28} height={28} viewBox="0 0 24 24">
      <Circle cx={12} cy={12} r={10} stroke={color} strokeWidth={2} fill="none" />
      <Circle cx={12} cy={12} r={7} stroke={color} strokeWidth={1} fill="none" opacity={0.5} />
      <Path d="M12 6 L12 12 L16 14" stroke={color} strokeWidth={2} strokeLinecap="round" />
      <Circle cx={12} cy={12} r={2} fill={color} />
    </Svg>
  );
}

function SettingsIcon({ focused }: { focused: boolean }) {
  const color = focused ? colors.accent.gold : colors.text.dim;
  return (
    <Svg width={28} height={28} viewBox="0 0 24 24">
      <G stroke={color} strokeWidth={2} fill="none">
        <Circle cx={12} cy={12} r={3} />
        <Path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83" />
      </G>
    </Svg>
  );
}

function StatsIcon({ focused }: { focused: boolean }) {
  const color = focused ? colors.accent.gold : colors.text.dim;
  return (
    <Svg width={28} height={28} viewBox="0 0 24 24">
      <G stroke={color} strokeWidth={2} fill="none">
        <Path d="M4 19h16M4 19V5M4 15l4-4 4 2 4-6 4 4" strokeLinecap="round" strokeLinejoin="round" />
      </G>
      <Circle cx={8} cy={11} r={2} fill={color} opacity={0.5} />
      <Circle cx={12} cy={13} r={2} fill={color} opacity={0.5} />
      <Circle cx={16} cy={7} r={2} fill={color} opacity={0.5} />
      <Circle cx={20} cy={11} r={2} fill={color} opacity={0.5} />
    </Svg>
  );
}

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: styles.tabBar,
        tabBarActiveTintColor: colors.accent.gold,
        tabBarInactiveTintColor: colors.text.dim,
        tabBarLabelStyle: styles.tabBarLabel,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Timer',
          tabBarIcon: ({ focused }) => <TimerIcon focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="stats"
        options={{
          title: 'Journal',
          tabBarIcon: ({ focused }) => <StatsIcon focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: 'Settings',
          tabBarIcon: ({ focused }) => <SettingsIcon focused={focused} />,
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: colors.background.secondary,
    borderTopColor: colors.ui.border,
    borderTopWidth: 1,
    height: 85,
    paddingTop: 8,
    paddingBottom: 25,
  },
  tabBarLabel: {
    fontFamily: 'Cinzel',
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
});
