export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
  xxxl: 48,
} as const satisfies Record<string, number>;

export const radius = {
  sm: 8,
  md: 12,
  lg: 16,
  full: 999,
} as const satisfies Record<string, number>;

export const minTouchTarget = 48;

export type SpacingToken = keyof typeof spacing;
export type RadiusToken = keyof typeof radius;
