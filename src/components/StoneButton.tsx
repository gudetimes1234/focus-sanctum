import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, spacing, borderRadius } from '../constants/theme';

interface StoneButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'danger';
  size?: 'small' | 'medium' | 'large';
  disabled?: boolean;
  style?: ViewStyle;
  textStyle?: TextStyle;
}

export function StoneButton({
  title,
  onPress,
  variant = 'primary',
  size = 'medium',
  disabled = false,
  style,
  textStyle,
}: StoneButtonProps) {
  const getGradientColors = (): readonly [string, string, string] => {
    if (disabled) {
      return ['#3a3028', '#2a2018', '#1a1008'] as const;
    }
    switch (variant) {
      case 'secondary':
        return ['#4a4038', '#3a3028', '#2a2018'] as const;
      case 'danger':
        return ['#5a3028', '#4a2018', '#3a1008'] as const;
      default:
        return ['#5a4a38', '#4a3a28', '#3a2a18'] as const;
    }
  };

  const getBorderColor = () => {
    if (disabled) return colors.ui.border;
    switch (variant) {
      case 'secondary':
        return colors.ui.borderLight;
      case 'danger':
        return '#8a5a4a';
      default:
        return colors.accent.goldDark;
    }
  };

  const getTextColor = () => {
    if (disabled) return colors.text.dim;
    switch (variant) {
      case 'secondary':
        return colors.text.secondary;
      case 'danger':
        return '#d08a7a';
      default:
        return colors.text.gold;
    }
  };

  const getSizeStyles = () => {
    switch (size) {
      case 'small':
        return {
          button: { paddingVertical: spacing.sm, paddingHorizontal: spacing.md },
          text: { fontSize: 14 },
        };
      case 'large':
        return {
          button: { paddingVertical: spacing.lg, paddingHorizontal: spacing.xl },
          text: { fontSize: 20 },
        };
      default:
        return {
          button: { paddingVertical: spacing.md, paddingHorizontal: spacing.lg },
          text: { fontSize: 16 },
        };
    }
  };

  const sizeStyles = getSizeStyles();

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.7}
      style={[styles.wrapper, style]}
    >
      <LinearGradient
        colors={getGradientColors()}
        style={[
          styles.button,
          sizeStyles.button,
          { borderColor: getBorderColor() },
        ]}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
      >
        <Text
          style={[
            styles.text,
            sizeStyles.text,
            { color: getTextColor() },
            textStyle,
          ]}
        >
          {title}
        </Text>
      </LinearGradient>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    overflow: 'hidden',
    borderRadius: borderRadius.md,
  },
  button: {
    borderWidth: 2,
    borderRadius: borderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontFamily: 'Cinzel',
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
});
