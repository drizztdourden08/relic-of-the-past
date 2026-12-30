/* @layer bridge-wasm @kind types */
import type { WindowGlow } from '@rotp/game-data';

type WindowHabit = 'house' | 'steady';

interface WindowHours {
  habit: WindowHabit;
  seed: number;
}

interface WindowPatch extends WindowHours {
  x: number;
  y: number;
  width: number;
  height: number;
  row: number;
}

interface SceneWindows {
  width: number;
  height: number;
  data: Uint8Array;
  patches: readonly WindowPatch[];
}

interface LitPixels {
  glow: WindowGlow;
  cells: { x: number; y: number }[];
}

interface PatchSize {
  width: number;
  height: number;
}

interface LightSheet extends PatchSize {
  values: Float32Array;
}

interface SheetLine {
  start: number;
  step: number;
  count: number;
}

interface GlowRing {
  reach: number;
  share: number;
}

interface SheetSpot {
  sheet: LightSheet;
  left: number;
  top: number;
  hot: number;
}

interface PixelBox {
  x: number;
  y: number;
  width: number;
  height: number;
}

interface OpenHole {
  left: number;
  top: number;
  right: number;
  bottom: number;
  pixels: { x: number; y: number }[];
}

interface SpotLamp {
  x: number;
  y: number;
  height: number;
  radius: number;
  strength: number;
  color: string;
}

interface LightSpot extends WindowHours {
  key: string;
  x: number;
  y: number;
  sheet: LightSheet;
  hot: number;
  core: readonly GlowRing[];
  halo: readonly GlowRing[];
  lamp: SpotLamp | null;
}

type Rgb = readonly [red: number, green: number, blue: number];

export type { GlowRing, LightSheet, LightSpot, LitPixels, OpenHole, PatchSize, PixelBox, Rgb, SceneWindows, SheetLine, SheetSpot, WindowHabit, WindowHours, WindowPatch };
