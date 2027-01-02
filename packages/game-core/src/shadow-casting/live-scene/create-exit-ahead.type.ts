/* @layer bridge-wasm @kind types */
import type { LandBeside, LandOrder } from '../../land-builder';

interface ExitOrder {
  order: LandOrder;
  room: number;
  stage: number;
  isJoined: boolean;
  center: readonly [number, number] | null;
  home: readonly [number, number];
  neighbors: readonly number[];
  beside: LandBeside[];
  next: number;
  ready: boolean;
}

export type { ExitOrder };
