/* @layer bridge-wasm @kind types */
import type { FrameMask } from '../../shadow-casting/renderer';
import type { Speck } from '../ash-field';
import type { Powder } from '../snow-drifts';
import type { CoverKind, SnowLand } from '../snow-land';

type Shade = readonly [red: number, green: number, blue: number];

interface SnowFallScene {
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
  draw: (scene: SnowFallScene | null, zoom: number) => boolean;
}

export type { Ember, FallFrame, Flake, Shade, SnowFall, SnowFallScene };
