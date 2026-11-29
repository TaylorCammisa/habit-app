import { lightColors, darkColors } from "./colors";
import { typography } from "./typography";
import { spacing, radius, minTouchTarget } from "./spacing";
import { shadows as shadowTokens } from "./shadows";

export type ThemeMode = "light" | "dark";

export function buildTheme(mode: ThemeMode) {
  const colors = mode === "dark" ? darkColors : lightColors;
  return {
    mode,
    colors,
    typography,
    spacing,
    radius,
    minTouchTarget,
    shadows: {
      none: [{ ...shadowTokens.none, color: colors.shadow }],
      raised: [{ ...shadowTokens.raised, color: colors.shadow }],
      overlay: [{ ...shadowTokens.overlay, color: colors.shadow }],
    },
  };
}

export type Theme = ReturnType<typeof buildTheme>;
