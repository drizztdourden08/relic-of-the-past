/* @layer bridge-wasm @kind types */
interface WaterPicture {
  size: number;
  colours: Uint8ClampedArray;
  water: Uint8Array;
}

type WaterTone = readonly [number, number, number];

interface WaterTones {
  deep: WaterTone;
  light: WaterTone;
}

interface WaterMotion {
  size: number;
  tones: WaterTones;
  levelsAt: (tick: number) => Uint8Array<ArrayBuffer>;
}

interface WaterField {
  size: number;
  kind: Uint8Array;
  course: Uint16Array;
  lane: Uint8Array;
  isLight: Uint8Array;
}

interface WaterLayer {
  draw: (input: WaterEffectInput, strength: number) => void;
  dispose: () => void;
}

interface Landing {
  at: number;
  from: number;
  gap: number;
}

interface WaterSight { x: number; y: number; tall: number }

interface WaterEffectInput {
  gl: WebGL2RenderingContext;
  picture: WaterPicture;
  frame: { sight: WaterSight; time: number };
  width: number;
  height: number;
}

interface WaterEffectOptions {
  strength: number;
  isStill: () => boolean;
}

interface WaterEffect {
  (input: WaterEffectInput): void;
  dispose: () => void;
}

export type {
  Landing, WaterEffect, WaterEffectInput, WaterEffectOptions, WaterField, WaterLayer, WaterMotion, WaterPicture, WaterSight,
  WaterTone, WaterTones,
};
