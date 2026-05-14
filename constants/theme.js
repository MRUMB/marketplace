/**
 * UniMarket Design System
 * Premium dark theme with vibrant accent colors
 */

export const COLORS = {
  // Core backgrounds
  background: "#0A0E1A",
  surface: "#111827",
  surfaceLight: "#1A2035",
  surfaceElevated: "#1E2A3F",
  card: "#151D2E",
  cardHover: "#1A2540",

  // Accent palette
  primary: "#6C5CE7",
  primaryLight: "#A29BFE",
  primaryDark: "#5A4BD1",
  secondary: "#00CEC9",
  secondaryLight: "#55EFC4",
  accent: "#FD79A8",
  accentLight: "#FDCB6E",
  
  // Gradient pairs
  gradientPrimary: ["#6C5CE7", "#A29BFE"],
  gradientSecondary: ["#00CEC9", "#55EFC4"],
  gradientAccent: ["#FD79A8", "#E17055"],
  gradientGold: ["#FDCB6E", "#F39C12"],
  gradientDark: ["#0A0E1A", "#111827"],
  gradientCard: ["#151D2E", "#1A2540"],
  gradientSurface: ["rgba(108, 92, 231, 0.08)", "rgba(0, 206, 201, 0.04)"],

  // Text
  textPrimary: "#F8F9FA",
  textSecondary: "#94A3B8",
  textMuted: "#64748B",
  textInverse: "#0A0E1A",

  // Borders
  border: "rgba(148, 163, 184, 0.12)",
  borderLight: "rgba(148, 163, 184, 0.06)",
  borderAccent: "rgba(108, 92, 231, 0.3)",

  // Status
  success: "#00B894",
  warning: "#FDCB6E",
  error: "#FF6B6B",
  info: "#74B9FF",

  // Overlay
  overlay: "rgba(10, 14, 26, 0.7)",
  overlayLight: "rgba(10, 14, 26, 0.4)",

  // Tab bar
  tabBarBg: "rgba(17, 24, 39, 0.95)",
  tabBarBorder: "rgba(148, 163, 184, 0.08)",
  tabActive: "#6C5CE7",
  tabInactive: "#64748B",

  // Badge
  badge: "#FF6B6B",
  badgeText: "#FFFFFF",

  // Shimmer
  shimmerBase: "#1A2035",
  shimmerHighlight: "#243050",
};

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
  huge: 48,
};

export const FONT_SIZES = {
  caption: 11,
  small: 12,
  body: 14,
  bodyLarge: 16,
  subtitle: 17,
  title: 20,
  heading: 24,
  hero: 32,
  display: 40,
};

export const FONT_WEIGHTS = {
  regular: "400",
  medium: "500",
  semibold: "600",
  bold: "700",
  heavy: "800",
};

export const BORDER_RADIUS = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  pill: 50,
  circle: 9999,
};

export const SHADOWS = {
  small: {
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
  medium: {
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 6,
  },
  large: {
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 16,
    elevation: 10,
  },
  glow: (color = "#6C5CE7") => ({
    shadowColor: color,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.35,
    shadowRadius: 12,
    elevation: 8,
  }),
};

export const ANIMATION = {
  fast: 150,
  normal: 250,
  slow: 400,
  spring: {
    damping: 15,
    stiffness: 150,
    mass: 0.5,
  },
  springBouncy: {
    damping: 12,
    stiffness: 180,
    mass: 0.4,
  },
};

// Category icons mapping
export const CATEGORY_ICONS = {
  Electronics: { icon: "laptop-outline", color: "#6C5CE7" },
  Books: { icon: "book-outline", color: "#00CEC9" },
  Furniture: { icon: "bed-outline", color: "#FD79A8" },
  Clothing: { icon: "shirt-outline", color: "#FDCB6E" },
  Sports: { icon: "football-outline", color: "#FF6B6B" },
  Services: { icon: "construct-outline", color: "#74B9FF" },
  "Study Materials": { icon: "school-outline", color: "#55EFC4" },
  Transport: { icon: "bicycle-outline", color: "#E17055" },
  All: { icon: "grid-outline", color: "#A29BFE" },
};
