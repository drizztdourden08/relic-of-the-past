/* @layer bridge-wasm @kind types */
import type { CoreCast } from '../../shadow-casting/core-frame';
import type { Body } from '../snow-field';

interface Standing {
  x: number;
  y: number;
  idle: number;
  sunk: number;
  way: number;
  landed: number;
  seen: number;
}

interface SinkFrame {
  casts: readonly CoreCast[];
  bodies: readonly Body[];
  top: number;
  depthAt: (x: number, y: number) => number;
}

export type { SinkFrame, Standing };
