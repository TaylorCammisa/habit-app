import type { BoxShadowValue } from "react-native";

export const shadows = {
  none: { offsetX: 0, offsetY: 0, blurRadius: 0 },
  raised: { offsetX: 0, offsetY: 2, blurRadius: 8 },
  overlay: { offsetX: 0, offsetY: 8, blurRadius: 24 },
} as const satisfies Record<string, BoxShadowValue>;

export type ShadowToken = keyof typeof shadows;
