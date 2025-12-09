import React, { ReactNode } from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, spacing, borderRadius, shadows } from '../constants/theme';

interface ParchmentCardProps {
  children: ReactNode;
  style?: ViewStyle;
  variant?: 'default' | 'elevated' | 'inset';
}

export function ParchmentCard({
  children,
  style,
  variant = 'default',
}: ParchmentCardProps) {
  const getGradientColors = (): readonly [string, string] => {
    switch (variant) {
      case 'elevated':
        return [colors.background.parchmentLight, colors.background.parchment] as const;
      case 'inset':
        return [colors.background.secondary, colors.background.primary] as const;
      default:
        return [colors.background.parchment, colors.background.secondary] as const;
    }
  };

  return (
    <View style={[styles.wrapper, variant === 'elevated' && shadows.medium, style]}>
      <LinearGradient
        colors={getGradientColors()}
        style={styles.card}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
      >
        {/* Top worn edge */}
        <View style={styles.topEdge} />

        {/* Content */}
        <View style={styles.content}>{children}</View>

        {/* Bottom worn edge */}
        <View style={styles.bottomEdge} />
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
  },
  card: {
    borderWidth: 1,
    borderColor: colors.ui.border,
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
  },
  topEdge: {
    height: 3,
    backgroundColor: colors.ui.border,
    opacity: 0.3,
  },
  bottomEdge: {
    height: 2,
    backgroundColor: colors.background.primary,
    opacity: 0.5,
  },
  content: {
    padding: spacing.md,
  },
});
