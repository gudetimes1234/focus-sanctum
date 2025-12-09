import React from 'react';
import { View, StyleSheet } from 'react-native';
import Svg, {
  Circle,
  Defs,
  LinearGradient,
  Stop,
  G,
  Path,
  Text as SvgText,
} from 'react-native-svg';
import { colors } from '../constants/theme';

interface MagicSealProps {
  size: number;
  progress: number; // 0 to 1
  isActive: boolean;
  mode: 'focus' | 'break' | 'longBreak';
}

// Oblivion-style rune symbols
const RUNES = ['ᚠ', 'ᚢ', 'ᚦ', 'ᚨ', 'ᚱ', 'ᚲ', 'ᚷ', 'ᚹ', 'ᚺ', 'ᚾ', 'ᛁ', 'ᛃ'];

export function MagicSeal({ size, progress, isActive, mode }: MagicSealProps) {
  const strokeWidth = size * 0.04;
  const radius = (size - strokeWidth * 2) / 2;
  const center = size / 2;
  const circumference = 2 * Math.PI * radius;
  const progressOffset = circumference * (1 - progress);

  // Inner ring
  const innerRadius = radius * 0.75;
  const innerCircumference = 2 * Math.PI * innerRadius;
  const innerProgressOffset = innerCircumference * (1 - progress);

  // Rune ring
  const runeRadius = radius * 0.58;

  // Mode-specific colors
  const getColors = () => {
    if (!isActive) {
      return {
        outer: colors.ui.border,
        inner: colors.ui.border,
        glow: 'transparent',
      };
    }
    switch (mode) {
      case 'break':
      case 'longBreak':
        return {
          outer: '#4a9a6a', // Green for break
          inner: '#5ab87a',
          glow: 'rgba(74, 154, 106, 0.4)',
        };
      default:
        return {
          outer: colors.magic.outer,
          inner: colors.magic.inner,
          glow: colors.magic.glow,
        };
    }
  };

  const sealColors = getColors();

  return (
    <View style={[styles.container, { width: size, height: size }]}>
      {/* Glow effect */}
      {isActive && (
        <View
          style={[
            styles.glow,
            {
              width: size * 1.1,
              height: size * 1.1,
              borderRadius: size * 0.55,
              backgroundColor: sealColors.glow,
            },
          ]}
        />
      )}

      <Svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <Defs>
          <LinearGradient id="outerGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <Stop offset="0%" stopColor={sealColors.outer} stopOpacity="1" />
            <Stop offset="100%" stopColor={colors.accent.goldDark} stopOpacity="1" />
          </LinearGradient>
          <LinearGradient id="innerGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <Stop offset="0%" stopColor={sealColors.inner} stopOpacity="1" />
            <Stop offset="100%" stopColor={colors.accent.amber} stopOpacity="1" />
          </LinearGradient>
        </Defs>

        {/* Background circles (track) */}
        <Circle
          cx={center}
          cy={center}
          r={radius}
          stroke={colors.magic.inactive}
          strokeWidth={strokeWidth}
          fill="none"
        />
        <Circle
          cx={center}
          cy={center}
          r={innerRadius}
          stroke={colors.magic.inactive}
          strokeWidth={strokeWidth * 0.6}
          fill="none"
        />

        {/* Outer decorative ring */}
        <Circle
          cx={center}
          cy={center}
          r={radius + strokeWidth * 1.2}
          stroke={colors.ui.border}
          strokeWidth={strokeWidth * 0.3}
          fill="none"
          strokeDasharray={`${strokeWidth * 0.5} ${strokeWidth * 1.5}`}
        />

        {/* Progress circles */}
        <Circle
          cx={center}
          cy={center}
          r={radius}
          stroke={isActive ? 'url(#outerGradient)' : colors.ui.border}
          strokeWidth={strokeWidth}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={progressOffset}
          transform={`rotate(-90 ${center} ${center})`}
        />
        <Circle
          cx={center}
          cy={center}
          r={innerRadius}
          stroke={isActive ? 'url(#innerGradient)' : colors.ui.border}
          strokeWidth={strokeWidth * 0.6}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={innerCircumference}
          strokeDashoffset={innerProgressOffset}
          transform={`rotate(-90 ${center} ${center})`}
        />

        {/* Runes around the circle */}
        <G>
          {RUNES.map((rune, i) => {
            const angle = (i / RUNES.length) * 2 * Math.PI - Math.PI / 2;
            const x = center + runeRadius * Math.cos(angle);
            const y = center + runeRadius * Math.sin(angle);
            const runeProgress = i / RUNES.length;
            const isLit = progress > runeProgress && isActive;

            return (
              <SvgText
                key={i}
                x={x}
                y={y}
                fill={isLit ? colors.magic.runes : colors.ui.border}
                fontSize={size * 0.06}
                fontWeight="bold"
                textAnchor="middle"
                alignmentBaseline="middle"
              >
                {rune}
              </SvgText>
            );
          })}
        </G>

        {/* Center decorative element */}
        <Circle
          cx={center}
          cy={center}
          r={innerRadius * 0.15}
          fill={isActive ? sealColors.outer : colors.ui.border}
        />

        {/* Inner cross pattern */}
        <G opacity={0.3}>
          <Path
            d={`M ${center} ${center - innerRadius * 0.4} L ${center} ${center + innerRadius * 0.4}`}
            stroke={isActive ? sealColors.outer : colors.ui.border}
            strokeWidth={strokeWidth * 0.3}
          />
          <Path
            d={`M ${center - innerRadius * 0.4} ${center} L ${center + innerRadius * 0.4} ${center}`}
            stroke={isActive ? sealColors.outer : colors.ui.border}
            strokeWidth={strokeWidth * 0.3}
          />
        </G>
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  glow: {
    position: 'absolute',
    opacity: 0.5,
  },
});
