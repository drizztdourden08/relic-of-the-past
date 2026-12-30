/* @layer bridge-wasm @kind types */
import type { OutdoorWindow, WindowGlow } from '@rotp/game-data';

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

interface PlacedWindow extends WindowHours {
  window: OutdoorWindow;
  key: string;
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

type Rgb = readonly [red: number, green: number, blue: number];

export type { GlowRing, LightSheet, LitPixels, PatchSize, PlacedWindow, Rgb, SceneWindows, SheetLine, SheetSpot, WindowHabit, WindowHours, WindowPatch };
