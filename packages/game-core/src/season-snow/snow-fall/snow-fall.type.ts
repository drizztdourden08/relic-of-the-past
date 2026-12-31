/* @layer bridge-wasm @kind types */
import type { DrawnBox } from '../../hd-water/live-water/live-water.type';
import type { FrameMask } from '../../shadow-casting/renderer';
import type { Speck } from '../ash-field';
import type { Powder } from '../snow-drifts';
import type { CoverKind, SnowLand } from '../snow-land';

type Shade = readonly [red: number, green: number, blue: number];

interface SnowFallScene {
  around?: readonly SnowLand[] | null;
  land: SnowLand;
  mask: FrameMask;
  feet: readonly number[];
  left: number;
  top: number;
  time: number;
  hour: number;
  cover: CoverKind;
  brightness: number;
  amount: number;
  powder: readonly Powder[];
  specks: readonly Speck[];
}

interface Flake {
  x: number;
  y: number;
  z: number;
  shape: number;
  fall: number;
  sway: number;
  turn: number;
  tone: number;
  isHot: boolean;
}

interface Ember {
  x: number;
  y: number;
  left: number;
  full: number;
  isSmoking: boolean;
}

interface Glow {
  x: number;
  y: number;
  rings: readonly (readonly [reach: number, share: number])[];
  strength: number;
}

interface Dot {
  x: number;
  y: number;
  shape: number;
  style: string;
}

interface FallFrame {
  pen: CanvasRenderingContext2D;
  zoom: number;
  scene: SnowFallScene;
  left: number;
  top: number;
  width: number;
  height: number;
  seconds: number;
  night: number;
  steps: number;
  wind: { x: number; y: number };
}

interface SnowFall {
  draw: (scene: SnowFallScene | null, zoom: number, part: DrawnBox | null) => boolean;
}

interface CloudCells {
  thick: Float32Array;
  rows: Float32Array;
  shades: Float32Array;
}

interface FlakeSky {
  flakes: Flake[];
  embers: Ember[];
  dice: () => number;
}

type FlakePlace = 'out' | 'landed' | 'hidden' | 'seen';

export type { CloudCells, Dot, Ember, FallFrame, Flake, FlakePlace, FlakeSky, Glow, Shade, SnowFall, SnowFallScene };
