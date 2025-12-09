// Elder Scrolls IV: Oblivion inspired theme
// Dark parchment, aged paper, ornate gold/bronze, candlelit amber

export const colors = {
  // Primary backgrounds - aged parchment and dark stone
  background: {
    primary: '#1a1410', // Deep dark brown/black (like dungeon stone)
    secondary: '#2a2218', // Slightly lighter brown
    parchment: '#3d3428', // Dark parchment color
    parchmentLight: '#4a4035', // Lighter parchment for cards
  },

  // Accent colors - gold, bronze, amber (candlelit)
  accent: {
    gold: '#c9a227', // Rich gold
    goldLight: '#e6c84a', // Bright gold highlight
    goldDark: '#8b7019', // Dark gold/bronze
    amber: '#d4903a', // Candlelit amber
    amberGlow: '#f4a442', // Bright amber glow
    bronze: '#a67c52', // Bronze metallic
  },

  // Text colors
  text: {
    primary: '#e8dcc4', // Light parchment text
    secondary: '#b8a88a', // Muted parchment text
    gold: '#c9a227', // Gold accent text
    dim: '#6b5c4a', // Very dim text
  },

  // UI elements
  ui: {
    border: '#5a4a3a', // Dark border
    borderLight: '#7a6a5a', // Lighter border
    divider: '#3a2a1a', // Divider line
    success: '#4a8a4a', // Muted green
    error: '#8a4a4a', // Muted red
  },

  // Magic seal colors (for timer)
  magic: {
    outer: '#c9a227', // Gold outer ring
    inner: '#d4903a', // Amber inner ring
    glow: 'rgba(201, 162, 39, 0.3)', // Gold glow
    runes: '#e6c84a', // Bright gold for runes
    inactive: '#4a4035', // Inactive/empty portion
  },
};

export const fonts = {
  heading: 'Cinzel', // Medieval fantasy heading font
  body: 'Cinzel', // Body text
  accent: 'MedievalSharp', // Accent/decorative text
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const borderRadius = {
  sm: 4,
  md: 8,
  lg: 16,
  xl: 24,
  round: 9999,
};

export const shadows = {
  small: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 3,
  },
  medium: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 6,
  },
  glow: {
    shadowColor: colors.accent.gold,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 12,
    elevation: 8,
  },
};

export default {
  colors,
  fonts,
  spacing,
  borderRadius,
  shadows,
};
