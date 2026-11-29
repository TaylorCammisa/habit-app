const palette = {
  black: "#000000",
  blackA40: "#00000066",
  white: "#ffffff",
  neutral50: "#f2f6f0",
  neutral100: "#eef4ef",
  neutral200: "#d9e3d4",
  neutral400: "#a3b5a6",
  neutral700: "#4a5a4c",
  neutral800: "#2d3d31",
  neutral850: "#1b271e",
  neutral900: "#18241a",
  neutral950: "#121a14",
  neutral950A12: "#121a141f",
  green100: "#d5eddc",
  green400: "#7fcb98",
  green700: "#2f7a4d",
  green800: "#24432f",
  green900: "#0f2a19",
  orange100: "#fdebcf",
  orange300: "#f2b45a",
  orange700: "#8a4e05",
  orange800: "#47331a",
  red200: "#f2a097",
  red600: "#b3261e",
  sage300: "#8fc49e",
  sage600: "#4f7d5c",
  teal400: "#5cc9bf",
  teal700: "#16807a",
  sky300: "#7db3e8",
  sky600: "#2f6fa8",
  violet200: "#b3a3f0",
  violet500: "#6b55b5",
  rose200: "#f28db5",
  rose500: "#b23a6b",
  coral300: "#f59a80",
  coral600: "#b4472f",
  amber400: "#edb55a",
  amber700: "#9a6206",
  slate300: "#aab6bf",
  slate600: "#5b6770",
} as const;

export type ThemeColors = {
  background: string;
  primary: string; //Buttons, completed state
  shadow: string;
  surface: string; //Cards, inputs
  border: string;
  text: string;
  textMuted: string; //Secondary, empty checkbox border
  onPrimary: string; //Text/icons on primary
  primarySubtle: string; //Completed card background
  accent: string; //Streaks, "today" highlight
  accentSubtle: string; //Streak badge background
  success: string; //"Saved" messages
  error: string; //Error messages
};

export const lightColors: ThemeColors = {
  background: palette.neutral50,
  primary: palette.green700,
  shadow: palette.neutral950A12,
  surface: palette.white,
  border: palette.neutral200,
  text: palette.neutral900,
  textMuted: palette.neutral700,
  onPrimary: palette.white,
  primarySubtle: palette.green100,
  accent: palette.orange700,
  accentSubtle: palette.orange100,
  success: palette.green700,
  error: palette.red600,
};

export const darkColors: ThemeColors = {
  background: palette.neutral950,
  primary: palette.green400,
  shadow: palette.blackA40,
  surface: palette.neutral850,
  border: palette.neutral800,
  text: palette.neutral100,
  textMuted: palette.neutral400,
  onPrimary: palette.green900,
  primarySubtle: palette.green800,
  accent: palette.orange300,
  accentSubtle: palette.orange800,
  success: palette.green400,
  error: palette.red200,
};

export const habitColors = {
  sage: { light: palette.sage600, dark: palette.sage300 },
  teal: { light: palette.teal700, dark: palette.teal400 },
  sky: { light: palette.sky600, dark: palette.sky300 },
  violet: { light: palette.violet500, dark: palette.violet200 },
  rose: { light: palette.rose500, dark: palette.rose200 },
  coral: { light: palette.coral600, dark: palette.coral300 },
  amber: { light: palette.amber700, dark: palette.amber400 },
  slate: { light: palette.slate600, dark: palette.slate300 },
} as const satisfies Record<string, { light: string; dark: string }>;

export type HabitColorId = keyof typeof habitColors;
