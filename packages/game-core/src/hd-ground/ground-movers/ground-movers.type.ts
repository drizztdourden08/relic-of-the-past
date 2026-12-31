/* @layer bridge-wasm @kind types */
import type { CoreCast } from '../../shadow-casting/core-frame';

interface Mover {
  key: string;
  x: number;
  y: number;
  height: number;
  across: number;
  down: number;
  halfWidth: number;
}

interface PastMover extends Mover {
  seen: number;
}

interface MoverFrame {
  casts: readonly CoreCast[];
  left: number;
  top: number;
  time: number;
}

type FollowMovers = (frame: MoverFrame) => Mover[];

export type { FollowMovers, Mover, MoverFrame, PastMover };
