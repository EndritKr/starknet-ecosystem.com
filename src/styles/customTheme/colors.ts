
/** Quantum dark theme: near-black base, rare orange accent, violet for interactions */
const semanticTokens = {
  colors: {
    bg: {
      primary: "#0B0B0E",
      secondary: "#141418",
      elevated: "#27272A",
      subtle: "rgba(255, 255, 255, 0.03)",
    },
    text: {
      primary: "#FAFAFA",
      secondary: "#A1A1AA",
      muted: "#71717A",
    },
    border: {
      default: "rgba(255, 255, 255, 0.06)",
      hover: "rgba(255, 255, 255, 0.12)",
      focus: "#8C52E0",
    },
    status: {
      live: "#22C55E",
      liveBg: "rgba(34, 197, 94, 0.15)",
      testnet: "#FAC882",
      testnetBg: "rgba(250, 200, 130, 0.15)",
    },
  },
};

const colorScales: Record<string, any> = {
    // Orange accent: kept rare (main CTA, key word, key numbers, NEW)
    accent: {
      50: "rgba(240, 90, 40, 0.08)",
      100: "rgba(240, 90, 40, 0.15)",
      200: "rgba(240, 90, 40, 0.25)",
      300: "#F9B08C",
      400: "#F47A4E",
      500: "#F05A28",
      600: "#D94A1A",
      700: "#B83C14",
      800: "#8F2F10",
      900: "#66220B",
    },
    // Violet: interactions (hover, focus, selection, active states)
    violet: {
      50: "rgba(140, 82, 224, 0.08)",
      100: "rgba(140, 82, 224, 0.15)",
      200: "rgba(140, 82, 224, 0.3)",
      300: "#B793F0",
      400: "#A172EA",
      500: "#8C52E0",
      600: "#7540C4",
      700: "#5C329B",
      800: "#462878",
      900: "#2A1A48",
    },
    // Cream: core of the nebula glow, testnet status
    cream: {
      500: "#FAC882",
    },
    // Near-black base used everywhere bg="black" is set
    black: "#0B0B0E",
    // Category colors
    category: {
      100: "#3B82F6",
      200: "#8B5CF6",
      300: "#EC4899",
      400: "#06B6D4",
      500: "#10B981",
      600: "#F59E0B",
      700: "#6366F1",
      800: "#EF4444",
      900: "#14B8A6",
    },
    // Flat colors for avatars
    flat: {
      100: "#F05A28",
      200: "#3B82F6",
      300: "#8B5CF6",
      400: "#10B981",
      500: "#EC4899",
      600: "#06B6D4",
      700: "#F59E0B",
      800: "#6366F1",
      900: "#EF4444",
    },
    // Primary scale
    primary: {
      50: "rgba(240, 90, 40, 0.08)",
      100: "rgba(240, 90, 40, 0.15)",
      200: "rgba(240, 90, 40, 0.25)",
      300: "#F9B08C",
      400: "#F47A4E",
      500: "#F05A28",
      600: "#D94A1A",
      700: "#141418",
      800: "#26262C",
      900: "#0B0B0E",
    },
    brand: {
      100: "rgba(240, 90, 40, 0.15)",
      200: "rgba(240, 90, 40, 0.25)",
      300: "#F9B08C",
      400: "#F05A28",
      500: "#D94A1A",
      600: "#EA580C",
      700: "#C2410C",
      800: "#9A3412",
      900: "#EA580C",
    },
    warning: {
      50: "rgba(245, 158, 11, 0.1)",
      100: "rgba(245, 158, 11, 0.2)",
      200: "#FDE68A",
      300: "#FCD34D",
      400: "#FBBF24",
      500: "#F59E0B",
      600: "#D97706",
      700: "#B45309",
      800: "#A16207",
      900: "#854D0E",
    },
    error: {
      50: "rgba(239, 68, 68, 0.1)",
      100: "rgba(239, 68, 68, 0.2)",
      200: "#FECACA",
      300: "#FCA5A5",
      400: "#F87171",
      500: "#EF4444",
      600: "#DC2626",
      700: "#B91C1C",
      800: "#991B1B",
      900: "#7F1D1D",
    },
    success: {
      50: "rgba(34, 197, 94, 0.1)",
      100: "rgba(34, 197, 94, 0.2)",
      200: "#BBF7D0",
      300: "#86EFAC",
      400: "#4ADE80",
      500: "#22C55E",
      600: "#16A34A",
      700: "#15803D",
      800: "#166534",
      900: "#14532D",
    },
    // Gray scale for dark mode
    gray: {
      50: "#FAFAFA",
      100: "#F4F4F5",
      200: "#E4E4E7",
      300: "#D4D4D8",
      400: "#A1A1AA",
      500: "#71717A",
      600: "#52525B",
      700: "#3F3F46",
      800: "#26262C",
      900: "#141418",
      950: "#0B0B0E",
    },
  };

const colors = {
  ...colorScales,
};

export default colors;
export { semanticTokens };
