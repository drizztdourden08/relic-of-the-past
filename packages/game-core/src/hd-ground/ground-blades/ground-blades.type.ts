/* @layer bridge-wasm @kind types */
import type { AreaTiles } from '../../shadow-casting/area-tiles';
import type { CoreLightFrame } from '../../shadow-casting/core-frame';
import type { SpikeLamp } from '../ground-spikes';

type Point = readonly [x: number, y: number];

interface Trap {
  number: number;
  slot: number;
  size: number;
  at: Point;
  step: number;
}

interface KnownTrap {
  at: Point;
  way: Point;
  time: number;
  turn: number;
  run: number;
  seen: number;
}

interface HubShape {
  straight: number;
  slanted: number;
  body: number;
  rim: number;
  bolt: number;
  root: number;
  wide: number;
  tip: number;
  least: number;
}

interface HubWanted {
  turn: number;
  shape: HubShape;
}

interface HubPoint {
  part: number;
  angle: number;
}

interface TrapHit {
  slot: number;
  at: Point;
  way: Point;
  size: number;
  time: number;
  isStuck: boolean;
}

interface SparkDot {
  x: number;
  y: number;
  ink: number;
}

interface TrapLook {
  core: Pick<CoreLightFrame, 'casts' | 'mask'>;
  tiles: AreaTiles;
  view: Point;
  time: number;
  isFrozen: boolean;
}

interface SparkBurst {
  from: Point;
  dots: readonly SparkDot[];
}

interface FoundTraps {
  traps: readonly Trap[];
  bursts: readonly SparkBurst[];
}

interface BladeScene extends FoundTraps {
  view: Point;
  lamps: readonly SpikeLamp[];
}

export type { BladeScene, FoundTraps, HubPoint, HubShape, HubWanted, KnownTrap, Point, SparkBurst, SparkDot, Trap, TrapHit, TrapLook };
