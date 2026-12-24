/* @layer renderer-app @kind types */
import type { MoveMethod, WalkStop } from './hand-play.type';
import type { GroundDrop } from './live-drops.type';

interface CollectedDrop extends GroundDrop {
  picked: boolean;
  method: MoveMethod;
  stop: WalkStop;
}

export type { CollectedDrop };
