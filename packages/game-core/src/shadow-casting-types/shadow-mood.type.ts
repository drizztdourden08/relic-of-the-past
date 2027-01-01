/* @layer shared-types @kind types */
interface MoodSun {
  direction: number;
  rayDirection?: number;
  elevation: number;
  strength: number;
  color: string;
  softness: number;
}

interface MoodColors {
  shade: string;
  shadeStrength: number;
  saturation: number;
  contrast: number;
  exposure: number;
  vignette: number;
  drain: number;
}

interface MoodAir {
  shafts: number;
  clouds: number;
  dust: number;
  bloom: number;
  depth: number;
  sparkle: number;
}

interface ShadowMood {
  id: string;
  name: string;
  sun: MoodSun;
  colors: MoodColors;
  air: MoodAir;
  lamps: number;
}

interface MoodRule {
  mood: string;
  stages: number[];
  isRaining: boolean | null;
  hasPendant: boolean | null;
  keepsLight: boolean;
}

export type { MoodRule, ShadowMood };
