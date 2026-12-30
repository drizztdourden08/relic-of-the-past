/* @layer bridge-wasm @kind types */
import type { OutdoorWindow, WindowGlow } from '@rotp/game-data';
import type { AreaPixels } from '../area-tiles';
import type { FoundObject } from '../object-finding';

type WindowHabit = 'house' | 'steady';

interface WindowLight {
  habit: WindowHabit;
  seed: number;
  color: string | null;
  strength: number;
}

interface WindowPane {
  light: number;
  x: number;
  foot: number;
  ground: number;
  half: number;
  low: number;
  high: number;
  isRound: boolean;
  color: string;
  strength: number;
}

interface SceneWindows {
  lights: readonly WindowLight[];
  panes: readonly WindowPane[];
}

interface WindowBook {
  lights: WindowLight[];
  numberOf: (key: string, light: Omit<WindowLight, 'seed'>) => number;
}

interface PlacedWindow {
  window: OutdoorWindow;
  key: string;
  habit: WindowHabit;
}

interface LitPixels {
  glow: WindowGlow;
  cells: number[];
}

interface WindowGround {
  area: AreaPixels;
  heights: Float32Array;
  riseAt: (cell: number) => number;
}

interface WindowInputs extends WindowGround {
  screenId: number;
  objects: readonly FoundObject[];
  glow: Uint8Array;
}

export type { LitPixels, PlacedWindow, SceneWindows, WindowBook, WindowGround, WindowHabit, WindowInputs, WindowLight, WindowPane };
