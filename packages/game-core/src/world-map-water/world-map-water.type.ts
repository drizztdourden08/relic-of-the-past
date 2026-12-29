/* @layer bridge-wasm @kind types */
/** The map the effect moves the water of: one colour per pixel, and 1 on every water pixel. */
interface WaterPicture {
  size: number;
  colours: Uint8ClampedArray;
  water: Uint8Array;
}

/** The two colours the water has in the picture, red green blue from 0 to 255. Every step lies between them. */
interface WaterTones {
  deep: readonly [number, number, number];
  light: readonly [number, number, number];
}

/**
 * How the water of one picture moves, made once from the mask.
 * A level is a step between the two tones: 1 is the deep one, 255 the light one, 0 leaves the pixel as it is.
 */
interface WaterMotion {
  size: number;
  tones: WaterTones;
  /** The levels of one step in time, one per pixel of the map. The same array each time. */
  levelsAt: (tick: number) => Uint8Array<ArrayBuffer>;
}

/** Everything the movement needs per pixel. A pixel at the edge of the water has no kind: it never moves. */
interface WaterField {
  size: number;
  kind: Uint8Array;
  /** Rivers: the way to the lake in pixels. Falls: the top of the tile. */
  course: Uint16Array;
  /** Rivers: which stream of the river the pixel lies in. */
  lane: Uint8Array;
  isLight: Uint8Array;
}

interface WaterSight { x: number; y: number; tall: number }

/** What the map painter hands over for each picture, after the still map is drawn. */
interface WaterEffectInput {
  gl: WebGL2RenderingContext;
  picture: WaterPicture;
  frame: { sight: WaterSight; time: number };
  width: number;
  height: number;
}

interface WaterEffectOptions {
  /** 0 to 1. */
  strength: number;
  /** True leaves the map still. Asked for each picture, so a switch works at once. */
  isStill: () => boolean;
}

interface WaterEffect {
  (input: WaterEffectInput): void;
  dispose: () => void;
}

export type {
  WaterEffect, WaterEffectInput, WaterEffectOptions, WaterField, WaterMotion, WaterPicture, WaterSight, WaterTones,
};
