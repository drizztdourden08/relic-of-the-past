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

type WaterBodies = readonly (readonly number[])[];

interface WaterGround {
  water: Uint8Array;
  depth: Uint8Array;
  size: number;
}

interface WaterEffectInput {
  gl: WebGL2RenderingContext;
  picture: WaterPicture;
  frame: { sight: { x: number; y: number; tall: number }; time: number };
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
  Landing, WaterBodies, WaterEffect, WaterEffectInput, WaterEffectOptions, WaterField, WaterGround, WaterLayer, WaterMotion,
  WaterPicture, WaterTone, WaterTones,
};
