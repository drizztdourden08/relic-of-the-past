/* @layer bridge-wasm @kind types */
import type { CoreCast } from '../../shadow-casting/core-frame/core-frame.type';
import type { WaterPlace } from '../water-ground';
import type { ShownWater } from '../water-parts';

type Depth = 'dry' | 'shallow' | 'deep';

interface StampLayer {
  data: Uint8Array;
  width: number;
  height: number;
}

interface Body {
  number: number;
  key: string;
  cast: CoreCast;
  x: number;
  foot: number;
  halfWidth: number;
  depth: Depth;
  isBlue: boolean;
  isWhirl: boolean;
  isFlat: boolean;
  isSplash: boolean;
  isAtWater: boolean;
  sunk: number;
}

interface BodyPast {
  x: number;
  foot: number;
  height: number;
  isAtWater: boolean;
  speed: number;
  way: readonly [x: number, y: number];
  seen: number;
  halfWidth: number;
  isWhirl: boolean;
  roseAt: number;
}

type Push = readonly [x: number, y: number, radius: number, amount: number];

type SplashKind = 'fall' | 'out' | 'rise';

interface Splash {
  kind: SplashKind;
  x: number;
  foot: number;
  radius: number;
  start: number;
}

interface LifeFrame {
  casts: readonly CoreCast[];
  mask: Uint8Array;
  entries: Uint8Array;
  width: number;
  height: number;
  places: readonly WaterPlace[];
  shown: ShownWater;
  left: number;
  top: number;
  time: number;
}

interface OldWaterOwners {
  whirls: ReadonlySet<number>;
  blue: ReadonlySet<number>;
  swimmers: ReadonlySet<number>;
}

interface WaterLife {
  footDrops: readonly number[];
  stamps: StampLayer;
  bodies: Float32Array;
  outlines: Float32Array;
  whirls: Float32Array;
  pushes: Float32Array;
  wakes: Float32Array;
  ways: Float32Array;
}

interface LifeKeeper {
  follow: (frame: LifeFrame) => WaterLife;
}

interface StampAt {
  layer: StampLayer;
  x: number;
  y: number;
  radius: number;
  phase: number;
  way: readonly [x: number, y: number];
}

export type { Body, BodyPast, Depth, LifeFrame, LifeKeeper, OldWaterOwners, Push, Splash, SplashKind, StampAt, StampLayer, WaterLife };
