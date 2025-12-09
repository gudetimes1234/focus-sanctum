import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Path, Circle } from 'react-native-svg';
import { colors, spacing } from '../constants/theme';

interface OrnateHeaderProps {
  title: string;
  subtitle?: string;
}

export function OrnateHeader({ title, subtitle }: OrnateHeaderProps) {
  return (
    <View style={styles.container}>
      {/* Left ornament */}
      <View style={styles.ornament}>
        <Svg width={40} height={20} viewBox="0 0 40 20">
          <Path
            d="M0 10 Q10 0 20 10 Q30 20 40 10"
            stroke={colors.accent.goldDark}
            strokeWidth={1.5}
            fill="none"
          />
          <Circle cx={20} cy={10} r={3} fill={colors.accent.gold} />
        </Svg>
      </View>

      {/* Title */}
      <View style={styles.titleContainer}>
        <Text style={styles.title}>{title}</Text>
        {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
      </View>

      {/* Right ornament */}
      <View style={[styles.ornament, styles.ornamentRight]}>
        <Svg width={40} height={20} viewBox="0 0 40 20">
          <Path
            d="M0 10 Q10 0 20 10 Q30 20 40 10"
            stroke={colors.accent.goldDark}
            strokeWidth={1.5}
            fill="none"
          />
          <Circle cx={20} cy={10} r={3} fill={colors.accent.gold} />
        </Svg>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.md,
  },
  ornament: {
    opacity: 0.8,
  },
  ornamentRight: {
    transform: [{ scaleX: -1 }],
  },
  titleContainer: {
    alignItems: 'center',
    marginHorizontal: spacing.md,
  },
  title: {
    fontFamily: 'Cinzel',
    fontSize: 24,
    fontWeight: '700',
    color: colors.text.gold,
    textTransform: 'uppercase',
    letterSpacing: 2,
  },
  subtitle: {
    fontFamily: 'Cinzel',
    fontSize: 12,
    color: colors.text.secondary,
    marginTop: spacing.xs,
    letterSpacing: 1,
  },
});
