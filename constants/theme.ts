// Pink Aesthetic Theme Constants
export const Colors = {
  // Primary Pink Palette
  primary: '#FF69B4',        // Hot Pink
  primaryLight: '#FFB6C1',   // Light Pink
  primaryDark: '#FF1493',    // Deep Pink
  accent: '#FFD700',         // Gold
  
  // Background Colors
  background: '#FFF0F5',     // Lavender Blush
  cardBackground: '#FFFFFF',   // White
  surface: '#FFE4E1',        // Misty Rose
  
  // Text Colors
  textPrimary: '#4A0E4E',    // Deep Purple
  textSecondary: '#8B008B',  // Dark Magenta
  textLight: '#DDA0DD',      // Plum
  
  // Status Colors
  success: '#32CD32',        // Lime Green
  warning: '#FF8C00',        // Dark Orange
  error: '#DC143C',         // Crimson
  
  // Neutral Colors
  white: '#FFFFFF',
  lightGray: '#F5F5F5',
  gray: '#D3D3D3',
  darkGray: '#696969',
  
  // Gradient Colors
  gradientStart: '#FF69B4',
  gradientEnd: '#FFB6C1',
  gradientGold: ['#FFD700', '#FFA500'],
  gradientPink: ['#FF69B4', '#FF1493'],
};

export const Typography = {
  sizes: {
    xs: 12,
    sm: 14,
    md: 16,
    lg: 18,
    xl: 20,
    xxl: 24,
    xxxl: 32,
  },
  weights: {
    light: '300',
    regular: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
  },
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const BorderRadius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  round: 50,
};

export const Shadows = {
  small: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  medium: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
  },
  large: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 8,
  },
};
