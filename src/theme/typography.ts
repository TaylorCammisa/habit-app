import type { TextStyle } from "react-native";

export type TypographyStyle = {
  fontSize: number;
  lineHeight: number;
  fontWeight: TextStyle["fontWeight"];
  maxFontSizeMultiplier?: number;
};

export const typography = {
  largeTitle: {
    fontSize: 32,
    lineHeight: 40,
    fontWeight: 700,
    maxFontSizeMultiplier: 1.3,
  },
  title: {
    fontSize: 24,
    lineHeight: 32,
    fontWeight: 700,
    maxFontSizeMultiplier: 1.5,
  },
  heading: {
    fontSize: 20,
    lineHeight: 28,
    fontWeight: 600,
    maxFontSizeMultiplier: 1.5,
  },
  body: { fontSize: 16, lineHeight: 24, fontWeight: 400 },
  bodyStrong: { fontSize: 16, lineHeight: 24, fontWeight: 600 },
  caption: { fontSize: 14, lineHeight: 20, fontWeight: 400 },
} satisfies Record<string, TypographyStyle>;

export type TextVariant = keyof typeof typography;
